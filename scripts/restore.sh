#!/usr/bin/env bash
set -euo pipefail

# Restore PostgreSQL database and private CV storage from backup archives.
# Usage: ./scripts/restore.sh <postgres.dump> <storage.tar.gz>

if [ "$#" -ne 2 ]; then
  echo "Usage: $0 <postgres.dump> <storage.tar.gz>" >&2
  exit 1
fi

PG_DUMP_FILE="$1"
STORAGE_ARCHIVE="$2"
COMPOSE_FILE="${COMPOSE_FILE:-docker-compose.prod.yml}"
ENV_FILE="${ENV_FILE:-.env.production}"

if [ -f "$ENV_FILE" ]; then
  set -a
  # shellcheck disable=SC1090
  source "$ENV_FILE"
  set +a
fi

DB_USER="${DB_USERNAME:-interviewpilot}"
DB_NAME="${DB_DATABASE:-interviewpilot}"

echo "[1/2] Restoring PostgreSQL database (${DB_NAME}) from ${PG_DUMP_FILE}..."
docker compose -f "$COMPOSE_FILE" --env-file "$ENV_FILE" exec -T postgres \
  pg_restore -U "$DB_USER" -d "$DB_NAME" --clean --if-exists --no-owner \
  < "$PG_DUMP_FILE"

echo "[2/2] Restoring private storage from ${STORAGE_ARCHIVE}..."
docker compose -f "$COMPOSE_FILE" --env-file "$ENV_FILE" exec -T backend \
  tar -xzf - -C /var/www/html/storage/app \
  < "$STORAGE_ARCHIVE"

echo "Restore completed successfully."
