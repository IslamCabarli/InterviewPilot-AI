# syntax=docker/dockerfile:1.7

FROM composer:2.8 AS composer_bin

# --- Base PHP-FPM image with required extensions ---
FROM php:8.4-fpm-alpine AS base

RUN apk add --no-cache \
    bash \
    curl \
    fcgi \
    freetype \
    icu-libs \
    libjpeg-turbo \
    libpng \
    libpq \
    libzip \
    ttf-dejavu \
    && apk add --no-cache --virtual .build-deps \
    $PHPIZE_DEPS \
    freetype-dev \
    icu-dev \
    libjpeg-turbo-dev \
    libpng-dev \
    libzip-dev \
    postgresql-dev \
    && docker-php-ext-configure gd --with-freetype --with-jpeg \
    && docker-php-ext-install -j"$(nproc)" pdo pdo_pgsql zip intl pcntl opcache gd \
    && apk del .build-deps

WORKDIR /var/www/html

# --- Development stage ---
FROM base AS dev

COPY --from=composer_bin /usr/bin/composer /usr/bin/composer

COPY composer.json composer.lock ./
RUN composer install --no-scripts --no-autoloader --prefer-dist

COPY . .

RUN mkdir -p \
    storage/framework/cache \
    storage/framework/sessions \
    storage/framework/views \
    storage/logs \
    bootstrap/cache \
    && chown -R www-data:www-data storage bootstrap/cache \
    && chmod -R 775 storage bootstrap/cache \
    && composer dump-autoload

USER www-data

EXPOSE 8000

CMD ["php", "artisan", "serve", "--host=0.0.0.0", "--port=8000"]

# --- Production dependency builder ---
FROM base AS prod_builder

COPY --from=composer_bin /usr/bin/composer /usr/bin/composer

COPY composer.json composer.lock ./
RUN composer install --no-dev --no-interaction --no-scripts --no-autoloader --prefer-dist

COPY . .

RUN mkdir -p \
    storage/framework/cache \
    storage/framework/sessions \
    storage/framework/views \
    storage/logs \
    bootstrap/cache \
    && composer dump-autoload --no-dev --optimize --classmap-authoritative

# --- Production runtime (non-root PHP-FPM) ---
FROM base AS production

RUN { \
    echo 'opcache.enable=1'; \
    echo 'opcache.memory_consumption=128'; \
    echo 'opcache.interned_strings_buffer=16'; \
    echo 'opcache.max_accelerated_files=10000'; \
    echo 'opcache.validate_timestamps=0'; \
    echo 'expose_php=0'; \
    echo 'memory_limit=256M'; \
    echo 'upload_max_filesize=25M'; \
    echo 'post_max_size=26M'; \
    } > /usr/local/etc/php/conf.d/99-production.ini \
    && { \
    echo '[www]'; \
    echo 'ping.path = /fpm-ping'; \
    } > /usr/local/etc/php-fpm.d/zz-health.conf

COPY --from=prod_builder --chown=www-data:www-data /var/www/html /var/www/html
COPY --from=prod_builder --chown=www-data:www-data /var/www/html/public /opt/backend-public-seed
COPY --chown=www-data:www-data docker-entrypoint.sh /usr/local/bin/docker-entrypoint.sh

RUN chmod +x /usr/local/bin/docker-entrypoint.sh \
    && mkdir -p \
        storage/app/private \
        storage/app/public \
        storage/framework/cache \
        storage/framework/sessions \
        storage/framework/views \
        storage/logs \
        bootstrap/cache \
    && chown -R www-data:www-data storage bootstrap/cache \
    && chmod -R 775 storage bootstrap/cache

USER www-data

EXPOSE 9000

HEALTHCHECK --interval=30s --timeout=5s --start-period=20s --retries=3 \
    CMD SCRIPT_NAME=/fpm-ping SCRIPT_FILENAME=/fpm-ping REQUEST_METHOD=GET cgi-fcgi -bind -connect 127.0.0.1:9000 || exit 1

ENTRYPOINT ["/usr/local/bin/docker-entrypoint.sh"]
CMD ["php-fpm"]