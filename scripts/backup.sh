#!/usr/bin/env bash
set -euo pipefail

# Backup PostgreSQL database and private CV storage volume for production Compose stack.
# Usage: ./scripts/backup.sh [backup_dir]

BACKUP_DIR="${1:-./backups}"
TIMESTAMP="$(date -u +%Y%m%dT%H%M%SZ)"
COMPOSE_FILE="${COMPOSE_FILE:-docker-compose.prod.yml}"
ENV_FILE="${ENV_FILE:-.env.production}"

mkdir -p "$BACKUP_DIR"

if [ -f "$ENV_FILE" ]; then
  set -a
  # shellcheck disable=SC1090
  source "$ENV_FILE"
  set +a
fi

DB_USER="${DB_USERNAME:-interviewpilot}"
DB_NAME="${DB_DATABASE:-interviewpilot}"

echo "[1/2] Backing up PostgreSQL database (${DB_NAME})..."
docker compose -f "$COMPOSE_FILE" --env-file "$ENV_FILE" exec -T postgres \
  pg_dump -U "$DB_USER" -d "$DB_NAME" --format=custom --compress=9 \
  > "${BACKUP_DIR}/postgres_${TIMESTAMP}.dump"

echo "[2/2] Backing up private storage (CVs)..."
docker compose -f "$COMPOSE_FILE" --env-file "$ENV_FILE" exec -T backend \
  tar -czf - -C /var/www/html/storage/app . \
  > "${BACKUP_DIR}/storage_${TIMESTAMP}.tar.gz"

chmod 600 "${BACKUP_DIR}/postgres_${TIMESTAMP}.dump" "${BACKUP_DIR}/storage_${TIMESTAMP}.tar.gz"

RETENTION_DAYS="${RETENTION_DAYS:-7}"
find "$BACKUP_DIR" -maxdepth 1 -type f \( -name 'postgres_*.dump' -o -name 'storage_*.tar.gz' \) -mtime +"$RETENTION_DAYS" -delete

echo "Backup completed (retention: ${RETENTION_DAYS} days):"
echo "  - ${BACKUP_DIR}/postgres_${TIMESTAMP}.dump"
echo "  - ${BACKUP_DIR}/storage_${TIMESTAMP}.tar.gz"
