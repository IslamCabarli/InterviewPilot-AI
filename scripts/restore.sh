#!/usr/bin/env bash
set -euo pipefail

# Safely restore PostgreSQL database and private CV storage from backup archives.
# Usage: ./scripts/restore.sh [--yes] <postgres.dump> <storage.tar.gz>

FORCE="false"
if [ "${1:-}" = "--yes" ] || [ "${1:-}" = "-y" ]; then
  FORCE="true"
  shift
fi

if [ "$#" -ne 2 ]; then
  echo "Usage: $0 [--yes] <postgres.dump> <storage.tar.gz>" >&2
  exit 1
fi

PG_DUMP_FILE="$1"
STORAGE_ARCHIVE="$2"
COMPOSE_FILE="${COMPOSE_FILE:-docker-compose.prod.yml}"
ENV_FILE="${ENV_FILE:-.env.production}"

if [ ! -f "$ENV_FILE" ]; then
  echo "Error: Env file not found: ${ENV_FILE}" >&2
  exit 1
fi

if [ ! -r "$PG_DUMP_FILE" ]; then
  echo "Error: PostgreSQL dump file not readable: ${PG_DUMP_FILE}" >&2
  exit 1
fi

if [ ! -r "$STORAGE_ARCHIVE" ]; then
  echo "Error: Storage archive not readable: ${STORAGE_ARCHIVE}" >&2
  exit 1
fi

read_env_var() {
  local key="$1"
  local default_val="$2"
  local val
  val="$(awk -F= -v k="$key" '$1 == k { sub(/^[^=]*=/, ""); print; exit }' "$ENV_FILE" | tr -d '\r' | sed -e 's/^"//' -e 's/"$//' -e "s/^'//" -e "s/'$//")"
  echo "${val:-$default_val}"
}

DB_USER="$(read_env_var DB_USERNAME interviewpilot)"
DB_NAME="$(read_env_var DB_DATABASE interviewpilot)"
REDIS_PASS="$(read_env_var REDIS_PASSWORD "")"

dc() {
  docker compose -f "$COMPOSE_FILE" --env-file "$ENV_FILE" "$@"
}

echo "[Pre-flight] Validating backup archives..."
gzip -t "$STORAGE_ARCHIVE"
dc exec -T postgres pg_restore --list < "$PG_DUMP_FILE" > /dev/null

if [ "$FORCE" != "true" ]; then
  echo "WARNING: This will overwrite database '${DB_NAME}' and /var/www/html/storage/app."
  read -r -p "Type 'RESTORE' to continue: " confirm
  if [ "$confirm" != "RESTORE" ]; then
    echo "Restore aborted." >&2
    exit 1
  fi
fi

SERVICES_STOPPED="false"
restart_services() {
  if [ "$SERVICES_STOPPED" = "true" ]; then
    echo "[Cleanup] Starting application services..."
    dc start backend queue scheduler reverb || true
  fi
}
trap restart_services EXIT

echo "[1/4] Stopping application services..."
dc stop backend queue scheduler reverb
SERVICES_STOPPED="true"

echo "[2/4] Terminating active DB connections and restoring PostgreSQL (${DB_NAME})..."
dc exec -T postgres psql -U "$DB_USER" -d postgres -v ON_ERROR_STOP=1 -c \
  "SELECT pg_terminate_backend(pid) FROM pg_stat_activity WHERE datname = '${DB_NAME}' AND pid <> pg_backend_pid();" \
  > /dev/null

dc exec -T postgres pg_restore \
  -U "$DB_USER" \
  -d "$DB_NAME" \
  --single-transaction \
  --exit-on-error \
  --clean \
  --if-exists \
  --no-owner \
  < "$PG_DUMP_FILE"

echo "[3/4] Restoring private storage cleanly from ${STORAGE_ARCHIVE}..."
dc run --rm --no-deps -T --entrypoint sh backend -c \
  'find /var/www/html/storage/app -mindepth 1 -maxdepth 1 -exec rm -rf -- {} + && tar -xzf - --no-same-owner --no-overwrite-dir -C /var/www/html/storage/app' \
  < "$STORAGE_ARCHIVE"

echo "[4/4] Flushing Redis cache and restarting services..."
if [ -n "$REDIS_PASS" ]; then
  dc exec -T -e REDISCLI_AUTH="$REDIS_PASS" redis redis-cli FLUSHDB > /dev/null || true
else
  dc exec -T redis redis-cli FLUSHDB > /dev/null || true
fi

dc start backend queue scheduler reverb
SERVICES_STOPPED="false"

echo "Restore completed successfully."
