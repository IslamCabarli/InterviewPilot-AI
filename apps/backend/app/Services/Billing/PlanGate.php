<?php

namespace App\Services\Billing;

use App\Models\User;
use Carbon\CarbonImmutable;

class PlanGate
{
    public function currentPeriodStart(User $user): CarbonImmutable
    {
        $now = CarbonImmutable::now();
        $subscription = $user->activeSubscription();

        if ($subscription === null || $subscription->current_period_start === null) {
            return $now->startOfMonth();
        }

        $anchor = CarbonImmutable::instance($subscription->current_period_start);

        if ($anchor->greaterThan($now)) {
            return $anchor;
        }

        $isMultiMonth = $subscription->interval === 'yearly'
            || (
                $subscription->interval !== 'monthly'
                && $subscription->current_period_end !== null
                && $anchor->diffInDays($subscription->current_period_end) > 35
            );

        if (! $isMultiMonth) {
            return $anchor;
        }

        $months = max(0, (($now->year - $anchor->year) * 12) + ($now->month - $anchor->month));
        $cycleStart = $anchor->addMonthsNoOverflow($months);

        while ($cycleStart->greaterThan($now) && $months > 0) {
            $months--;
            $cycleStart = $anchor->addMonthsNoOverflow($months);
        }

        while ($anchor->addMonthsNoOverflow($months + 1)->lessThanOrEqualTo($now)) {
            $months++;
            $cycleStart = $anchor->addMonthsNoOverflow($months);
        }

        return $cycleStart;
    }

    public function usedThisPeriod(User $user): int
    {
        $since = $this->currentPeriodStart($user);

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
