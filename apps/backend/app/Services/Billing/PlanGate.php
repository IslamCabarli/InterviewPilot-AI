<?php

namespace App\Services\Billing;

use App\Models\User;
use Carbon\CarbonImmutable;

class PlanGate
{
    /**
     * @return array{0: CarbonImmutable, 1: CarbonImmutable} [cycleStart, nextResetAt]
     */
    private function currentCycleBounds(User $user): array
    {
        $now = CarbonImmutable::now();
        $subscription = $user->activeSubscription();

        if ($subscription === null || $subscription->current_period_start === null) {
            $start = $now->startOfMonth();

            return [$start, $start->addMonth()];
        }

        $anchor = CarbonImmutable::instance($subscription->current_period_start);
        $periodEnd = $subscription->current_period_end !== null
            ? CarbonImmutable::instance($subscription->current_period_end)
            : null;

        if ($anchor->greaterThan($now)) {
            return [$anchor, $anchor->addMonthNoOverflow()];
        }

        $isMultiMonth = $subscription->interval === 'yearly'
            || (
                $subscription->interval !== 'monthly'
                && $periodEnd !== null
                && $anchor->diffInDays($periodEnd) > 35
            );

        if (! $isMultiMonth) {
            return [$anchor, $periodEnd ?? $anchor->addMonthNoOverflow()];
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

        $nextReset = $anchor->addMonthsNoOverflow($months + 1);
        if ($periodEnd !== null && $periodEnd->lessThan($nextReset)) {
            $nextReset = $periodEnd;
        }

        return [$cycleStart, $nextReset];
    }

    public function currentPeriodStart(User $user): CarbonImmutable
    {
        return $this->currentCycleBounds($user)[0];
    }

    public function nextQuotaResetAt(User $user): CarbonImmutable
    {
        return $this->currentCycleBounds($user)[1];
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
