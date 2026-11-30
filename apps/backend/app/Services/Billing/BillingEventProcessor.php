<?php

namespace App\Services\Billing;

use App\Models\BillingEvent;
use App\Models\Subscription;
use App\Models\User;
use RuntimeException;
use Throwable;

class BillingEventProcessor
{
    public function handle(string $provider, WebhookEvent $event): void
    {
        $record = BillingEvent::firstOrCreate(
            ['provider' => $provider, 'event_id' => $event->id],
            ['type' => $event->type, 'payload' => $event->payload],
        );

        // Polar eyni hadisəni təkrar göndərə bilər
        if ($record->processed_at !== null) {
            return;
        }

        try {
            if ($event->subscription !== null) {
                $this->syncSubscription($provider, $event->subscription);
            }

            $record->update(['processed_at' => now(), 'error' => null]);
        } catch (Throwable $e) {
            // Xətanı yazırıq, amma 2xx qaytarırıq: Polar ardıcıl uğursuzluqda endpoint-i söndürür
            report($e);
            $record->update(['error' => $e->getMessage()]);
        }
    }

    private function syncSubscription(string $provider, SubscriptionSnapshot $s): void
    {
        if ($s->plan === null) {
            throw new RuntimeException("Naməlum məhsul, abunə: {$s->providerSubscriptionId}");
        }

        $userId = $s->userId ?? Subscription::query()
            ->where('provider', $provider)
            ->where('provider_subscription_id', $s->providerSubscriptionId)
            ->value('user_id');

        if (! $userId || ! User::whereKey($userId)->exists()) {
            throw new RuntimeException("İstifadəçi tapılmadı, abunə: {$s->providerSubscriptionId}");
        }

        Subscription::updateOrCreate(
            ['provider' => $provider, 'provider_subscription_id' => $s->providerSubscriptionId],
            [
                'user_id' => $userId,
                'provider_customer_id' => $s->providerCustomerId,
                'plan' => $s->plan,
                'interval' => $s->interval,
                'status' => $s->status,
                'current_period_start' => $s->periodStart,
                'current_period_end' => $s->periodEnd,
                'cancel_at_period_end' => $s->cancelAtPeriodEnd,
                'ends_at' => $s->endsAt,
            ],
        );
    }
}
