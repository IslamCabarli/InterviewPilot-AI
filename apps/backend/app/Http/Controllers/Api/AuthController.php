<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Auth\Events\PasswordReset;
use Illuminate\Auth\Events\Registered;
use Illuminate\Auth\Events\Verified;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Password;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Illuminate\Validation\Rules\Password as PasswordRule;
use Illuminate\Validation\ValidationException;
use Laravel\Sanctum\PersonalAccessToken;
use OpenApi\Attributes as OA;

class AuthController extends Controller
{
    private const MAX_ACTIVE_TOKENS = 5;

    #[OA\Post(
        path: '/auth/register',
        summary: 'Register a new user',
        tags: ['Authentication'],
        requestBody: new OA\RequestBody(
            required: true,
            content: new OA\JsonContent(
                required: ['name', 'email', 'password', 'password_confirmation'],
                properties: [
                    new OA\Property(property: 'name', type: 'string', example: 'Islam Cabarli'),
                    new OA\Property(property: 'email', type: 'string', format: 'email', example: 'test@test.com'),
                    new OA\Property(property: 'password', type: 'string', format: 'password', example: 'password123'),
                    new OA\Property(property: 'password_confirmation', type: 'string', format: 'password', example: 'password123'),
                ]
            )
        ),
        responses: [
            new OA\Response(
                response: 201,
                description: 'Registration successful',
                content: new OA\JsonContent(
                    properties: [
                        new OA\Property(property: 'user', type: 'object'),
                        new OA\Property(property: 'token', type: 'string'),
                    ]
                )
            ),
            new OA\Response(response: 422, description: 'Validation error'),
        ]
    )]
    public function register(Request $request)
    {
        if ($request->has('email') && is_string($request->input('email'))) {
            $request->merge([
                'email' => strtolower(trim($request->input('email'))),
            ]);
        }

        $validated = $request->validate([
            'name' => ['required', 'string', 'max:128'],
            'email' => ['required', 'string', 'email', 'max:255', 'unique:users'],
            'password' => ['required', 'string', PasswordRule::min(8)->mixedCase()->numbers()->symbols(), 'confirmed'],
        ]);

        $user = User::create([
            'name' => $validated['name'],
            'email' => $validated['email'],
            'password' => Hash::make($validated['password']),
        ]);

        $user->assignRole('user');
        event(new Registered($user));

        $this->startStatefulSession($request, $user);
        $token = $this->issueToken($user);

        Log::channel('security')->info('User registered', [
            'user_id' => $user->id,
            'ip' => $request->ip(),
        ]);

        return response()->json([
            'user' => $user,
            'token' => $token,
        ], 201);
    }

    #[OA\Post(
        path: '/auth/login',
        summary: 'İstifadəçi girişi',
        tags: ['Authentication'],
        requestBody: new OA\RequestBody(
            required: true,
            content: new OA\JsonContent(
                required: ['email', 'password'],
                properties: [
                    new OA\Property(property: 'email', type: 'string', format: 'email', example: 'test@test.com'),
                    new OA\Property(property: 'password', type: 'string', format: 'password', example: 'password123'),
                ]
            )
        ),
        responses: [
            new OA\Response(
                response: 200,
                description: 'Login successful',
                content: new OA\JsonContent(
                    properties: [
                        new OA\Property(property: 'user', type: 'object'),
                        new OA\Property(property: 'token', type: 'string'),
                    ]
                )
            ),
            new OA\Response(response: 422, description: 'Invalid email or password'),
        ]
    )]
    public function login(Request $request)
    {
        $credentials = $request->validate([
            'email' => ['required', 'email'],
            'password' => ['required'],
        ]);

        $email = strtolower($credentials['email']);
        $user = User::where('email', $email)->first();

        // İstifadəçi mövcud olmadıqda da bcrypt müqayisəsi apararaq timing fərqini azaldırıq
        $passwordValid = $user
            ? Hash::check($credentials['password'], $user->password)
            : Hash::check($credentials['password'], '$2y$12$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi') && false;

        if (! $user || ! $passwordValid) {
            Log::channel('security')->warning('Failed login attempt', [
                'email' => $email,
                'ip' => $request->ip(),
            ]);

            throw ValidationException::withMessages([
                'email' => ['The provided credentials are incorrect.'],
            ]);
        }

        Log::channel('security')->info('Successful login', [
            'user_id' => $user->id,
            'ip' => $request->ip(),
        ]);

        $this->startStatefulSession($request, $user);
        $token = $this->issueToken($user);

        return response()->json([
            'user' => $user,
            'token' => $token,
        ]);
    }

    #[OA\Post(
        path: '/auth/logout',
        summary: 'User logout',
        tags: ['Authentication'],
        security: [['bearerAuth' => []]],
        responses: [
            new OA\Response(response: 200, description: 'Logged out successfully'),
        ]
    )]
    public function logout(Request $request)
    {
        $token = $request->user()?->currentAccessToken();
        if ($token instanceof PersonalAccessToken) {
            $token->delete();
        }

        $this->endStatefulSession($request);

        return response()->json(['message' => 'Logged out successfully']);
    }

    public function logoutAll(Request $request)
    {
        $user = $request->user();
        $user->tokens()->delete();
        $this->purgeUserSessions($user);
        $this->endStatefulSession($request);

        Log::channel('security')->info('User logged out from all devices', [
            'user_id' => $user->id,
            'ip' => $request->ip(),
        ]);

        return response()->json(['message' => 'Bütün cihazlardan çıxış edildi.']);
    }

    #[OA\Get(
        path: '/auth/me',
        summary: 'Get current user information',
        tags: ['Authentication'],
        security: [['bearerAuth' => []]],
        responses: [
            new OA\Response(response: 200, description: 'User information returned successfully'),
        ]
    )]
    public function me(Request $request)
    {
        $user = $request->user();
        $user->load('roles');

        return response()->json($user);
    }

    public function forgotPassword(Request $request)
    {
        $validated = $request->validate([
            'email' => ['required', 'email'],
        ]);

        Password::sendResetLink(['email' => strtolower($validated['email'])]);

        Log::channel('security')->info('Password reset requested', [
            'email' => strtolower($validated['email']),
            'ip' => $request->ip(),
        ]);

        // Email mövcudluğunu sızdırmamaq üçün həmişə eyni cavabı qaytarırıq
        return response()->json([
            'message' => 'Əgər bu email qeydiyyatdadırsa, şifrə bərpa linki göndərildi.',
        ]);
    }

    public function resetPassword(Request $request)
    {
        $validated = $request->validate([
            'token' => ['required', 'string'],
            'email' => ['required', 'email'],
            'password' => ['required', 'string', PasswordRule::min(8)->mixedCase()->numbers()->symbols(), 'confirmed'],
        ]);

        $status = Password::reset(
            [
                'token' => $validated['token'],
                'email' => strtolower($validated['email']),
                'password' => $validated['password'],
                'password_confirmation' => $request->input('password_confirmation'),
            ],
            function (User $user, string $password): void {
                $user->forceFill([
                    'password' => Hash::make($password),
                    'remember_token' => Str::random(60),
                ])->save();

                // Köhnə tokenləri və aktiv web sessiyalarını dərhal ləğv et
                $user->tokens()->delete();
                $this->purgeUserSessions($user);

                event(new PasswordReset($user));
            }
        );

        if ($status !== Password::PASSWORD_RESET) {
            throw ValidationException::withMessages([
                'email' => [__($status)],
            ]);
        }

        Log::channel('security')->info('Password reset completed', [
            'email' => strtolower($validated['email']),
            'ip' => $request->ip(),
        ]);

        return response()->json(['message' => 'Şifrəniz uğurla yeniləndi.']);
    }

    public function resendVerification(Request $request)
    {
        $user = $request->user();

        if ($user->hasVerifiedEmail()) {
            return response()->json(['message' => 'Email artıq təsdiqlənib.']);
        }

        $user->sendEmailVerificationNotification();

        Log::channel('security')->info('Verification email resent', [
            'user_id' => $user->id,
            'ip' => $request->ip(),
        ]);

        return response()->json(['message' => 'Təsdiq linki email ünvanınıza göndərildi.']);
    }

    public function verifyEmail(Request $request, string $id, string $hash)
    {
        $user = User::findOrFail($id);

        if (! hash_equals(sha1($user->getEmailForVerification()), $hash)) {
            abort(403, 'Etibarsız təsdiq linki.');
        }

        if (! $user->hasVerifiedEmail()) {
            $user->markEmailAsVerified();
            event(new Verified($user));

            Log::channel('security')->info('Email verified', [
                'user_id' => $user->id,
                'ip' => $request->ip(),
            ]);
        }

        if ($request->expectsJson()) {
            return response()->json(['message' => 'Email uğurla təsdiqləndi.']);
        }

        $frontendBase = rtrim(trim(explode(',', (string) config('app.frontend_url'))[0]), '/');

        return redirect()->away("{$frontendBase}/settings?verified=1");
    }

    public function destroyAccount(Request $request)
    {
        $request->validate([
            'password' => ['required', 'string'],
        ]);

        $user = $request->user();

        if (! Hash::check($request->input('password'), $user->password)) {
            throw ValidationException::withMessages([
                'password' => ['Şifrə yanlışdır.'],
            ]);
        }

        if ($user->cv_path) {
            Storage::disk(config('filesystems.default', 'local'))->delete($user->cv_path);
        }

        $userId = $user->id;
        $user->tokens()->delete();
        $this->endStatefulSession($request);
        $user->delete();

        Log::channel('security')->info('User account deleted', [
            'user_id' => $userId,
            'ip' => $request->ip(),
        ]);

        return response()->json(['message' => 'Hesabınız və bütün məlumatlarınız silindi.']);
    }

    private function issueToken(User $user): string
    {
        // Köhnə və ya artıq aktiv tokenləri təmizlə (limit: MAX_ACTIVE_TOKENS - 1)
        $user->tokens()
            ->whereNotNull('expires_at')
            ->where('expires_at', '<', now())
            ->delete();

        $excessIds = $user->tokens()
            ->latest('id')
            ->skip(self::MAX_ACTIVE_TOKENS - 1)
            ->take(100)
            ->pluck('id');

        if ($excessIds->isNotEmpty()) {
            $user->tokens()->whereIn('id', $excessIds)->delete();
        }

        $expirationMinutes = (int) config('sanctum.expiration', 60 * 24);
        $expiresAt = $expirationMinutes > 0 ? now()->addMinutes($expirationMinutes) : null;

        return $user->createToken('web', ['*'], $expiresAt)->plainTextToken;
    }

    private function startStatefulSession(Request $request, User $user): void
    {
        if ($request->hasSession()) {
            Auth::guard('web')->login($user);
            $request->session()->regenerate();
        }
    }

    private function endStatefulSession(Request $request): void
    {
        if ($request->hasSession()) {
            Auth::guard('web')->logout();
            $request->session()->invalidate();
            $request->session()->regenerateToken();
        }
    }

    private function purgeUserSessions(User $user): void
    {
        if (config('session.driver') !== 'database') {
            return;
        }

        $table = (string) config('session.table', 'sessions');
        $connection = config('session.connection');

        DB::connection($connection)
            ->table($table)
            ->where('user_id', $user->id)
            ->delete();
    }
}
