#!/usr/bin/env bash
set -euo pipefail
umask 077

# Backup PostgreSQL database and private CV storage volume for production Compose stack.
# Usage: ./scripts/backup.sh [backup_dir]

BACKUP_DIR="${1:-./backups}"
TIMESTAMP="$(date -u +%Y%m%dT%H%M%SZ)"
COMPOSE_FILE="${COMPOSE_FILE:-docker-compose.prod.yml}"
ENV_FILE="${ENV_FILE:-.env.production}"

if [ ! -f "$ENV_FILE" ]; then
  echo "Error: Env file not found: ${ENV_FILE}" >&2
  exit 1
fi

mkdir -p "$BACKUP_DIR"
chmod 700 "$BACKUP_DIR"

read_env_var() {
  local key="$1"
  local default_val="$2"
  local val
  val="$(awk -F= -v k="$key" '$1 == k { sub(/^[^=]*=/, ""); print; exit }' "$ENV_FILE" | tr -d '\r' | sed -e 's/^"//' -e 's/"$//' -e "s/^'//" -e "s/'$//")"
  echo "${val:-$default_val}"
}

DB_USER="$(read_env_var DB_USERNAME interviewpilot)"
DB_NAME="$(read_env_var DB_DATABASE interviewpilot)"

PG_FINAL="${BACKUP_DIR}/postgres_${TIMESTAMP}.dump"
STORAGE_FINAL="${BACKUP_DIR}/storage_${TIMESTAMP}.tar.gz"
PG_TMP="${PG_FINAL}.tmp"
STORAGE_TMP="${STORAGE_FINAL}.tmp"

cleanup_tmp() {
  rm -f "$PG_TMP" "$STORAGE_TMP"
}
trap cleanup_tmp EXIT

dc() {
  docker compose -f "$COMPOSE_FILE" --env-file "$ENV_FILE" "$@"
}

echo "[1/3] Backing up PostgreSQL database (${DB_NAME})..."
dc exec -T postgres \
  pg_dump -U "$DB_USER" -d "$DB_NAME" --format=custom --compress=9 \
  > "$PG_TMP"

echo "[2/3] Backing up private storage (CVs)..."
dc exec -T backend \
  tar -czf - -C /var/www/html/storage/app . \
  > "$STORAGE_TMP"

echo "[3/3] Verifying backup integrity..."
dc exec -T postgres pg_restore --list < "$PG_TMP" > /dev/null
gzip -t "$STORAGE_TMP"

chmod 600 "$PG_TMP" "$STORAGE_TMP"
mv -f "$PG_TMP" "$PG_FINAL"
mv -f "$STORAGE_TMP" "$STORAGE_FINAL"

RETENTION_DAYS="${RETENTION_DAYS:-7}"
find "$BACKUP_DIR" -maxdepth 1 -type f \( -name 'postgres_*.dump' -o -name 'storage_*.tar.gz' \) -mtime +"$RETENTION_DAYS" -delete

echo "Backup completed and verified (retention: ${RETENTION_DAYS} days):"
echo "  - ${PG_FINAL}"
echo "  - ${STORAGE_FINAL}"
