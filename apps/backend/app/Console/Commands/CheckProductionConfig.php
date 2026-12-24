<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;

class CheckProductionConfig extends Command
{
    protected $signature = 'app:check-production-config';

    protected $description = 'Fail-fast validation of critical security and infrastructure configuration for production.';

    public function handle(): int
    {
        if (! app()->isProduction()) {
            $this->info('Non-production environment detected; skipping strict production checks.');

            return self::SUCCESS;
        }

        $errors = [];

        if (empty(config('app.key'))) {
            $errors[] = 'APP_KEY must be set.';
        }

        if (config('app.debug') === true) {
            $errors[] = 'APP_DEBUG must be false in production.';
        }

        if (! str_starts_with((string) config('app.url'), 'https://')) {
            $errors[] = 'APP_URL must use https:// in production.';
        }

        $frontendUrls = array_filter(array_map('trim', explode(',', (string) config('app.frontend_url'))));
        if (empty($frontendUrls)) {
            $errors[] = 'FRONTEND_URL must be configured in production.';
        } else {
            foreach ($frontendUrls as $url) {
                if (! str_starts_with($url, 'https://')) {
                    $errors[] = "FRONTEND_URL entry '{$url}' must use https:// in production.";
                }
            }
        }

        $dbConnection = (string) config('database.default');
        if ($dbConnection === 'sqlite') {
            $errors[] = 'DB_CONNECTION cannot be sqlite in production; use pgsql.';
        }

        $dbPassword = (string) config("database.connections.{$dbConnection}.password");
        if ($dbPassword === '' || in_array(strtolower($dbPassword), ['secret', 'password', 'postgres', 'changeme'], true)) {
            $errors[] = 'DB_PASSWORD must be a strong non-default secret in production.';
        }

        $usesRedis = in_array('redis', [
            config('cache.default'),
            config('queue.default'),
            config('session.driver'),
        ], true);

        if ($usesRedis && empty(config('database.redis.default.password'))) {
            $errors[] = 'REDIS_PASSWORD must be set when Redis is used in production.';
        }

        if ((int) config('sanctum.expiration') <= 0) {
            $errors[] = 'SANCTUM_EXPIRATION must be a positive integer (minutes) in production.';
        }

        if (! config('session.secure')) {
            $errors[] = 'SESSION_SECURE_COOKIE must be true in production.';
        }

        $reverbApps = config('reverb.apps.apps', []);
        foreach ($reverbApps as $appConfig) {
            $origins = $appConfig['allowed_origins'] ?? [];
            if (empty($origins) || in_array('*', $origins, true)) {
                $errors[] = 'REVERB_ALLOWED_ORIGINS must explicitly list production origins (wildcard * is forbidden).';
            }
        }

        if (empty(config('services.speech.secret'))) {
            $errors[] = 'SPEECH_SERVICE_SECRET must be set in production.';
        }

        if (! empty($errors)) {
            $this->error('Production configuration validation FAILED:');
            foreach ($errors as $error) {
                $this->line(" - {$error}");
            }

            return self::FAILURE;
        }

        $this->info('Production configuration validation passed.');

        return self::SUCCESS;
    }
}
