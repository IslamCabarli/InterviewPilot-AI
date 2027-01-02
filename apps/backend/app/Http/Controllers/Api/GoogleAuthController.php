<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Str;
use Throwable;

class GoogleAuthController extends Controller
{
    public function providers(): JsonResponse
    {
        return response()->json([
            'google' => $this->isConfigured(),
        ]);
    }

    public function redirect(Request $request): RedirectResponse
    {
        if (! $this->isConfigured()) {
            return redirect()->away($this->frontendUrl('/login?oauth_error=unavailable'));
        }

        $state = Str::random(40);
        $request->session()->put('google_oauth_state', $state);

        $query = http_build_query([
            'client_id' => $this->clientId(),
            'redirect_uri' => $this->redirectUri(),
            'response_type' => 'code',
            'scope' => 'openid email profile',
            'state' => $state,
            'prompt' => 'select_account',
            'access_type' => 'online',
        ]);

        return redirect()->away("https://accounts.google.com/o/oauth2/v2/auth?{$query}");
    }

    public function callback(Request $request): RedirectResponse
    {
        if (! $this->isConfigured()) {
            return redirect()->away($this->frontendUrl('/login?oauth_error=unavailable'));
        }

        $expectedState = (string) $request->session()->pull('google_oauth_state', '');
        $incomingState = (string) $request->query('state', '');
        $code = (string) $request->query('code', '');

        if ($expectedState === '' || $incomingState === '' || ! hash_equals($expectedState, $incomingState) || $code === '') {
            Log::channel('security')->warning('Google OAuth state/code mismatch', [
                'ip' => $request->ip(),
                'has_code' => $code !== '',
            ]);

            return redirect()->away($this->frontendUrl('/login?oauth_error=google'));
        }

        try {
            $tokenResponse = Http::asForm()
                ->timeout(15)
                ->post('https://oauth2.googleapis.com/token', [
                    'code' => $code,
                    'client_id' => $this->clientId(),
                    'client_secret' => $this->clientSecret(),
                    'redirect_uri' => $this->redirectUri(),
                    'grant_type' => 'authorization_code',
                ]);

            if (! $tokenResponse->successful()) {
                Log::warning('Google OAuth token exchange failed', [
                    'status' => $tokenResponse->status(),
                ]);

                return redirect()->away($this->frontendUrl('/login?oauth_error=google'));
            }

            $accessToken = (string) ($tokenResponse->json('access_token') ?? '');
            if ($accessToken === '') {
                return redirect()->away($this->frontendUrl('/login?oauth_error=google'));
            }

            $profileResponse = Http::withToken($accessToken)
                ->timeout(15)
                ->get('https://openidconnect.googleapis.com/v1/userinfo');

            if (! $profileResponse->successful()) {
                return redirect()->away($this->frontendUrl('/login?oauth_error=google'));
            }

            $googleId = (string) ($profileResponse->json('sub') ?? '');
            $email = strtolower(trim((string) ($profileResponse->json('email') ?? '')));
            $emailVerified = (bool) ($profileResponse->json('email_verified') ?? false);
            $name = trim((string) ($profileResponse->json('name') ?? ''));

            if ($googleId === '' || $email === '' || ! $emailVerified) {
                return redirect()->away($this->frontendUrl('/login?oauth_error=google'));
            }

            if ($name === '') {
                $name = Str::before($email, '@');
            }

            $user = User::where('google_id', $googleId)
                ->orWhere('email', $email)
                ->first();

            if ($user) {
                $dirty = false;
                if (! $user->google_id) {
                    $user->google_id = $googleId;
                    $dirty = true;
                }
                if (! $user->email_verified_at) {
                    $user->email_verified_at = now();
                    $dirty = true;
                }
                if ($dirty) {
                    $user->save();
                }
            } else {
                $user = User::create([
                    'name' => mb_substr($name, 0, 128),
                    'email' => $email,
                    'google_id' => $googleId,
                    'password' => Hash::make(Str::random(32)),
                ]);
                $user->forceFill(['email_verified_at' => now()])->save();
                $user->assignRole('user');

                Log::channel('security')->info('User registered via Google OAuth', [
                    'user_id' => $user->id,
                    'ip' => $request->ip(),
                ]);
            }

            Auth::guard('web')->login($user, remember: true);
            $request->session()->regenerate();

            Log::channel('security')->info('Successful Google OAuth login', [
                'user_id' => $user->id,
                'ip' => $request->ip(),
            ]);

            return redirect()->away($this->frontendUrl('/dashboard'));
        } catch (Throwable $e) {
            Log::warning('Google OAuth callback exception', [
                'error' => $e->getMessage(),
            ]);

            return redirect()->away($this->frontendUrl('/login?oauth_error=google'));
        }
    }

    private function isConfigured(): bool
    {
        return $this->clientId() !== '' && $this->clientSecret() !== '';
    }

    private function clientId(): string
    {
        return trim((string) config('services.google.client_id', ''));
    }

    private function clientSecret(): string
    {
        return trim((string) config('services.google.client_secret', ''));
    }

    private function redirectUri(): string
    {
        $configured = trim((string) config('services.google.redirect', ''));
        if ($configured !== '') {
            return $configured;
        }

        return rtrim((string) config('app.url', 'https://interviewpilotai.tech'), '/').'/api/auth/google/callback';
    }

    private function frontendUrl(string $path): string
    {
        $raw = (string) config('app.frontend_url', config('app.url', 'https://interviewpilotai.tech'));
        $base = rtrim(trim(explode(',', $raw)[0]), '/');

        return $base.$path;
    }
}
