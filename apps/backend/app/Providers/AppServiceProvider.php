<?php

namespace App\Providers;

use App\Services\Ai\AiProviderInterface;
use App\Services\Ai\GeminiProvider;
use App\Services\Ai\OllamaProvider;
use App\Services\Billing\BillingProvider;
use App\Services\Billing\PolarBillingProvider;
use App\Services\Speech\FasterWhisperProvider;
use App\Services\Speech\GeminiSpeechProvider;
use App\Services\Speech\PiperProvider;
use App\Services\Speech\SpeechToTextInterface;
use App\Services\Speech\TextToSpeechInterface;
use Illuminate\Auth\Notifications\ResetPassword;
use Illuminate\Auth\Notifications\VerifyEmail;
use Illuminate\Cache\RateLimiting\Limit;
use Illuminate\Http\Request;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Support\Facades\URL;
use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    public function register(): void
    {
        // AI Provider
        $this->app->bind(AiProviderInterface::class, function () {
            return match (config('services.ai_provider', 'ollama')) {
                'gemini' => new GeminiProvider,
                'ollama' => new OllamaProvider,
                default => new OllamaProvider,
            };
        });

        // Speech-to-Text Provider
        $this->app->bind(SpeechToTextInterface::class, function () {
            $provider = (string) config('services.stt_provider', 'auto');
            $whisper = new FasterWhisperProvider;

            if ($provider === 'gemini') {
                return new GeminiSpeechProvider($whisper);
            }

            if ($provider === 'auto' && (string) config('services.gemini.api_key', '') !== '') {
                return new GeminiSpeechProvider($whisper);
            }

            return $whisper;
        });

        // Text-to-Speech Provider
        $this->app->bind(TextToSpeechInterface::class, function () {
            return match (config('services.tts_provider', 'piper')) {
                'piper' => new PiperProvider,
                default => new PiperProvider,
            };
        });

        $this->app->singleton(BillingProvider::class, function () {
            $config = config('services.polar');

            return new PolarBillingProvider(
                accessToken: (string) $config['access_token'],
                webhookSecret: (string) $config['webhook_secret'],
                baseUrl: $config['environment'] === 'production'
                    ? 'https://api.polar.sh/v1'
                    : 'https://sandbox-api.polar.sh/v1',
            );
        });
    }

    public function boot(): void
    {
        $this->configureAuthUrls();
        $this->configureRateLimiters();
    }

    private function configureAuthUrls(): void
    {
        ResetPassword::createUrlUsing(function (object $notifiable, string $token): string {
            $base = rtrim(trim(explode(',', (string) config('app.frontend_url'))[0]), '/');

            return "{$base}/reset-password?token=".urlencode($token).'&email='.urlencode($notifiable->getEmailForPasswordReset());
        });

        VerifyEmail::createUrlUsing(function (object $notifiable): string {
            return URL::temporarySignedRoute(
                'verification.verify',
                Carbon::now()->addMinutes((int) config('auth.verification.expire', 60)),
                [
                    'id' => $notifiable->getKey(),
                    'hash' => sha1($notifiable->getEmailForVerification()),
                ]
            );
        });
    }

    private function configureRateLimiters(): void
    {
        RateLimiter::for('auth-login', function (Request $request): array {
            $email = strtolower((string) $request->input('email', ''));

            return [
                Limit::perMinute(5)->by($email.'|'.$request->ip()),
                Limit::perMinute(20)->by($request->ip()),
            ];
        });

        RateLimiter::for('auth-register', function (Request $request): Limit {
            return Limit::perMinute(5)->by($request->ip());
        });

        RateLimiter::for('password-reset', function (Request $request): array {
            $email = strtolower((string) $request->input('email', ''));

            return [
                Limit::perMinute(3)->by($email.'|'.$request->ip()),
                Limit::perHour(10)->by($request->ip()),
            ];
        });

        RateLimiter::for('email-verification', function (Request $request): Limit {
            $key = $request->user()?->id ? 'user:'.$request->user()->id : $request->ip();

            return Limit::perMinute(2)->by($key);
        });

        RateLimiter::for('interview-start', function (Request $request): Limit {
            if ($request->user()?->hasRole('admin')) {
                return Limit::none();
            }

            $userKey = 'user:'.($request->user()?->id ?? $request->ip());

            return Limit::perHour(30)->by($userKey);
        });

        RateLimiter::for('interview-answer', function (Request $request): array|Limit {
            if ($request->user()?->hasRole('admin')) {
                return Limit::none();
            }

            $userKey = 'user:'.($request->user()?->id ?? 'guest');

            return [
                Limit::perMinute(10)->by($userKey),
                Limit::perHour(120)->by($userKey),
                Limit::perMinute(30)->by($request->ip()),
            ];
        });

        RateLimiter::for('interview-complete', function (Request $request): array|Limit {
            if ($request->user()?->hasRole('admin')) {
                return Limit::none();
            }

            $userKey = 'user:'.($request->user()?->id ?? 'guest');

            return [
                Limit::perMinutes(10, 15)->by($userKey),
                Limit::perHour(30)->by($request->ip()),
            ];
        });

        RateLimiter::for('speech', function (Request $request): array|Limit {
            if ($request->user()?->hasRole('admin')) {
                return Limit::none();
            }

            $userKey = 'user:'.($request->user()?->id ?? 'guest');

            return [
                Limit::perMinute(30)->by($userKey),
                Limit::perDay(500)->by($userKey),
                Limit::perMinute(60)->by($request->ip()),
            ];
        });

        RateLimiter::for('cv-upload', function (Request $request): array {
            $userKey = 'user:'.($request->user()?->id ?? 'guest');

            return [
                Limit::perHour(10)->by($userKey),
                Limit::perDay(20)->by($userKey),
                Limit::perHour(20)->by($request->ip()),
            ];
        });
    }
}
