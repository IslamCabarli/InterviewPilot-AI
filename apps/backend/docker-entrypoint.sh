#!/usr/bin/env bash
set -euo pipefail

mkdir -p \
  storage/app/private \
  storage/app/public \
  storage/framework/cache/data \
  storage/framework/sessions \
  storage/framework/views \
  storage/logs

if [ -d /opt/backend-public-seed ] && [ -w /var/www/html/public ]; then
  cp -a /opt/backend-public-seed/. /var/www/html/public/
fi

if [ "${APP_ENV:-production}" = "production" ]; then
  php artisan app:check-production-config
  php artisan config:cache
  php artisan route:cache
  php artisan view:cache
fi

exec "$@"
