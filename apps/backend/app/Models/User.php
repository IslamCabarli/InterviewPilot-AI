<?php

namespace App\Models;

use Database\Factories\UserFactory;
use Filament\Models\Contracts\FilamentUser;
use Filament\Panel;
use Illuminate\Contracts\Auth\MustVerifyEmail;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Attributes\Hidden;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;
use Spatie\Permission\Traits\HasRoles;

#[Fillable(['name', 'email', 'google_id', 'password', 'cv_path', 'cv_text', 'cv_uploaded_at'])]
#[Hidden(['password', 'remember_token', 'google_id', 'cv_text', 'cv_path'])]

class User extends Authenticatable implements FilamentUser, MustVerifyEmail
{
    /** @use HasFactory<UserFactory> */
    use HasApiTokens, HasFactory, HasRoles, Notifiable;

    public function canAccessPanel(Panel $panel): bool
    {
        $adminEmail = strtolower(trim((string) config('app.admin_email', 'islamcabarli7@gmail.com')));

        return $adminEmail !== ''
            && strtolower((string) $this->email) === $adminEmail
            && $this->hasRole('admin');
    }

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'password' => 'hashed',
        ];
    }

    public function interviews()
    {
        return $this->hasMany(Interview::class);
    }
    public function subscriptions(): HasMany
    {
        return $this->hasMany(Subscription::class);
    }

    public function aiUsageLogs(): HasMany
    {
        return $this->hasMany(AiUsageLog::class);
    }

    public function activeSubscription(): ?Subscription
    {
        return $this->subscriptions()
            ->whereIn('status', ['active', 'trialing', 'canceled'])
            ->latest('current_period_end')
            ->get()
            ->first(fn (Subscription $s) => $s->grantsAccess());
    }

    public function planKey(): string
    {
        return $this->activeSubscription()?->plan ?? config('plans.default');
    }

    public function plan(): array
    {
        $key = $this->planKey();

        return config("plans.plans.{$key}") ?? config('plans.plans.'.config('plans.default'));
    }
}
