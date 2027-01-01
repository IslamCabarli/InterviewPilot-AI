<?php

namespace Tests\Feature;

use App\Models\Interview;
use App\Models\Subscription;
use App\Models\User;
use App\Services\Billing\PlanGate;
use Carbon\CarbonImmutable;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class PlanGateTest extends TestCase
{
    use RefreshDatabase;

    private function createInterviewAt(User $user, CarbonImmutable $createdAt): Interview
    {
        $interview = Interview::create([
            'user_id' => $user->id,
            'type' => 'backend',
            'difficulty' => 'medium',
            'language' => 'en',
            'status' => 'completed',
        ]);

        $interview->forceFill([
            'created_at' => $createdAt,
            'updated_at' => $createdAt,
        ])->save();

        return $interview;
    }

    public function test_yearly_subscription_resets_interview_quota_every_month(): void
    {
        $gate = app(PlanGate::class);
        $user = User::factory()->create();

        $start = CarbonImmutable::parse('2026-01-15 10:00:00');
        Subscription::create([
            'user_id' => $user->id,
            'provider' => 'manual',
            'provider_subscription_id' => 'sub_yearly_quota_test',
            'plan' => 'pro',
            'interval' => 'yearly',
            'status' => 'active',
            'current_period_start' => $start,
            'current_period_end' => $start->addYear(),
        ]);

        // Month 1: user takes 20 interviews on Jan 20 -> reaches limit
        $this->travelTo(CarbonImmutable::parse('2026-01-20 12:00:00'));
        for ($i = 0; $i < 20; $i++) {
            $this->createInterviewAt($user, CarbonImmutable::parse('2026-01-20 12:00:00')->addMinutes($i));
        }

        $this->assertSame(20, $gate->usedThisPeriod($user));
        $this->assertSame(20, $gate->limit($user));
        $this->assertFalse($gate->canStartInterview($user));
        $this->assertSame('2026-02-15 10:00:00', $gate->nextQuotaResetAt($user)->format('Y-m-d H:i:s'));

        // Still inside month 1 on Feb 14 -> still blocked
        $this->travelTo(CarbonImmutable::parse('2026-02-14 23:59:59'));
        $this->assertSame(20, $gate->usedThisPeriod($user));
        $this->assertFalse($gate->canStartInterview($user));

        // Month 2 begins on Feb 15 10:00:00 -> quota resets to 0/20
        $this->travelTo(CarbonImmutable::parse('2026-02-15 10:00:00'));
        $this->assertSame(0, $gate->usedThisPeriod($user));
        $this->assertTrue($gate->canStartInterview($user));
        $this->assertSame('2026-03-15 10:00:00', $gate->nextQuotaResetAt($user)->format('Y-m-d H:i:s'));

        // User takes 5 interviews in month 2
        for ($i = 0; $i < 5; $i++) {
            $this->createInterviewAt($user, CarbonImmutable::parse('2026-02-20 09:00:00')->addMinutes($i));
        }
        $this->travelTo(CarbonImmutable::parse('2026-02-21 09:00:00'));
        $this->assertSame(5, $gate->usedThisPeriod($user));
        $this->assertTrue($gate->canStartInterview($user));

        // Month 3 begins on Mar 15 -> resets again
        $this->travelTo(CarbonImmutable::parse('2026-03-16 09:00:00'));
        $this->assertSame(0, $gate->usedThisPeriod($user));
        $this->assertTrue($gate->canStartInterview($user));
    }

    public function test_yearly_subscription_handles_month_end_anchor_without_overflow(): void
    {
        $gate = app(PlanGate::class);
        $user = User::factory()->create();

        $start = CarbonImmutable::parse('2026-01-31 14:30:00');
        Subscription::create([
            'user_id' => $user->id,
            'provider' => 'manual',
            'provider_subscription_id' => 'sub_yearly_jan31',
            'plan' => 'pro',
            'interval' => 'yearly',
            'status' => 'active',
            'current_period_start' => $start,
            'current_period_end' => $start->addYear(),
        ]);

        // Just before Feb 28 14:30 -> still cycle 0 (Jan 31)
        $this->travelTo(CarbonImmutable::parse('2026-02-28 14:29:59'));
        $this->assertSame('2026-01-31 14:30:00', $gate->currentPeriodStart($user)->format('Y-m-d H:i:s'));

        // At Feb 28 14:30 -> cycle 1 begins (no overflow into March)
        $this->travelTo(CarbonImmutable::parse('2026-02-28 14:30:00'));
        $this->assertSame('2026-02-28 14:30:00', $gate->currentPeriodStart($user)->format('Y-m-d H:i:s'));

        // On Mar 30 -> still cycle 1 (Feb 28)
        $this->travelTo(CarbonImmutable::parse('2026-03-30 20:00:00'));
        $this->assertSame('2026-02-28 14:30:00', $gate->currentPeriodStart($user)->format('Y-m-d H:i:s'));

        // On Mar 31 14:30 -> cycle 2 begins (Mar 31)
        $this->travelTo(CarbonImmutable::parse('2026-03-31 14:30:00'));
        $this->assertSame('2026-03-31 14:30:00', $gate->currentPeriodStart($user)->format('Y-m-d H:i:s'));
    }

    public function test_yearly_upgrade_mid_month_does_not_count_prior_free_interviews(): void
    {
        $gate = app(PlanGate::class);
        $user = User::factory()->create();

        // User took 2 free interviews on Jan 5
        $this->createInterviewAt($user, CarbonImmutable::parse('2026-01-05 10:00:00'));
        $this->createInterviewAt($user, CarbonImmutable::parse('2026-01-06 10:00:00'));

        // Upgraded to yearly Pro on Jan 15
        $start = CarbonImmutable::parse('2026-01-15 10:00:00');
        Subscription::create([
            'user_id' => $user->id,
            'provider' => 'manual',
            'provider_subscription_id' => 'sub_yearly_upgrade',
            'plan' => 'pro',
            'interval' => 'yearly',
            'status' => 'active',
            'current_period_start' => $start,
            'current_period_end' => $start->addYear(),
        ]);

        $this->travelTo(CarbonImmutable::parse('2026-01-16 10:00:00'));
        $this->assertSame(0, $gate->usedThisPeriod($user));
        $this->assertTrue($gate->canStartInterview($user));
    }

    public function test_monthly_subscription_and_free_plan_quotas_remain_accurate(): void
    {
        $gate = app(PlanGate::class);

        // Free user: 2 per calendar month
        $freeUser = User::factory()->create();
        $this->createInterviewAt($freeUser, CarbonImmutable::parse('2026-01-25 10:00:00'));
        $this->createInterviewAt($freeUser, CarbonImmutable::parse('2026-01-26 10:00:00'));

        $this->travelTo(CarbonImmutable::parse('2026-01-31 23:00:00'));
        $this->assertSame(2, $gate->usedThisPeriod($freeUser));
        $this->assertFalse($gate->canStartInterview($freeUser));

        $this->travelTo(CarbonImmutable::parse('2026-02-01 00:01:00'));
        $this->assertSame(0, $gate->usedThisPeriod($freeUser));
        $this->assertTrue($gate->canStartInterview($freeUser));

        // Monthly Pro user: uses exact current_period_start even across 31-day month
        $monthlyUser = User::factory()->create();
        Subscription::create([
            'user_id' => $monthlyUser->id,
            'provider' => 'manual',
            'provider_subscription_id' => 'sub_monthly_quota',
            'plan' => 'pro',
            'interval' => 'monthly',
            'status' => 'active',
            'current_period_start' => CarbonImmutable::parse('2026-02-28 10:00:00'),
            'current_period_end' => CarbonImmutable::parse('2026-03-31 10:00:00'),
        ]);

        $this->createInterviewAt($monthlyUser, CarbonImmutable::parse('2026-03-01 10:00:00'));
        $this->travelTo(CarbonImmutable::parse('2026-03-29 12:00:00'));
        $this->assertSame(1, $gate->usedThisPeriod($monthlyUser));
    }
}
