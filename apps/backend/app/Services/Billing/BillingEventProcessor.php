<?php

namespace App\Services\Billing;

use App\Models\BillingEvent;
use App\Models\Subscription;
use App\Models\User;
use Illuminate\Support\Facades\Log;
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

        $record->increment('attempts');

        try {
            if ($event->subscription !== null) {
                $this->syncSubscription($provider, $event->subscription);
            }

            $record->update(['processed_at' => now(), 'error' => null]);
        } catch (Throwable $e) {
            // Xətanı yazırıq, amma 2xx qaytarırıq: Polar ardıcıl uğursuzluqda endpoint-i söndürür
            report($e);
            $record->update(['error' => $e->getMessage()]);

            Log::error('Billing webhook processing failed', [
                'provider' => $provider,
                'event_id' => $event->id,
                'type' => $event->type,
                'attempts' => $record->attempts,
                'error' => $e->getMessage(),
            ]);
        }
    }

    public function syncSubscription(string $provider, SubscriptionSnapshot $s): void
    {
        if ($s->plan === null) {
            throw new RuntimeException("Naməlum məhsul, abunə: {$s->providerSubscriptionId}");
        }

        $existing = Subscription::query()
            ->where('provider', $provider)
            ->where('provider_subscription_id', $s->providerSubscriptionId)
            ->first();

        // Köhnə (sıra xaricində gəlmiş) event-in yeni abunəlik vəziyyətini geri qaytarmasının qarşısını al
        if (
            $existing !== null
            && $existing->provider_updated_at !== null
            && $s->providerUpdatedAt !== null
            && $s->providerUpdatedAt->lt($existing->provider_updated_at)
        ) {
            Log::warning('Ignoring out-of-order billing subscription event', [
                'provider' => $provider,
                'provider_subscription_id' => $s->providerSubscriptionId,
                'incoming_updated_at' => $s->providerUpdatedAt->toIso8601String(),
                'current_updated_at' => $existing->provider_updated_at->toIso8601String(),
            ]);

            return;
        }

        $userId = $s->userId ?? $existing?->user_id;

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
                'provider_updated_at' => $s->providerUpdatedAt ?? now(),
            ],
        );
    }
}
