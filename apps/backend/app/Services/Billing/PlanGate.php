<?php

namespace App\Services\Billing;

use App\Models\User;

class PlanGate
{
    public function usedThisPeriod(User $user): int
    {
        $since = $user->activeSubscription()?->current_period_start ?? now()->startOfMonth();

        return $user->interviews()->where('created_at', '>=', $since)->count();
    }

    public function limit(User $user): int
    {
        return (int) $user->plan()['interviews_per_month'];
    }

    public function canStartInterview(User $user): bool
    {
        return $this->usedThisPeriod($user) < $this->limit($user);
    }

    public function allows(User $user, string $feature): bool
    {
        return (bool) ($user->plan()[$feature] ?? false);
    }
}
