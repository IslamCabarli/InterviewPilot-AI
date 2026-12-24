#!/usr/bin/env bash
set -euo pipefail

mkdir -p \
  storage/app/private \
  storage/app/public \
  storage/framework/cache/data \
  storage/framework/sessions \
  storage/framework/views \
  storage/logs

if [ "${APP_ENV:-production}" = "production" ]; then
  php artisan app:check-production-config
  php artisan config:cache
  php artisan route:cache
  php artisan view:cache
fi

exec "$@"
