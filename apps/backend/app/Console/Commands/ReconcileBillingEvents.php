<?php

namespace App\Console\Commands;

use App\Models\BillingEvent;
use App\Services\Billing\BillingEventProcessor;
use App\Services\Billing\SubscriptionSnapshot;
use Carbon\CarbonImmutable;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\Log;
use Throwable;

class ReconcileBillingEvents extends Command
{
    protected $signature = 'billing:reconcile {--max-attempts=5 : Maximum retry attempts before flagging as dead-letter}';

    protected $description = 'Retry failed or unprocessed billing webhook events and report dead-letter events.';

    public function handle(BillingEventProcessor $processor): int
    {
        $maxAttempts = (int) $this->option('max-attempts');

        $pending = BillingEvent::query()
            ->whereNull('processed_at')
            ->where('attempts', '<', $maxAttempts)
            ->orderBy('id')
            ->get();

        $reprocessed = 0;
        $failed = 0;

        foreach ($pending as $event) {
            $event->increment('attempts');

            try {
                if (str_starts_with($event->type, 'subscription.')) {
                    $snapshot = $this->snapshotFromPayload($event->payload['data'] ?? [], $event->created_at);
                    $processor->syncSubscription($event->provider, $snapshot);
                }

                $event->update(['processed_at' => now(), 'error' => null]);
                $reprocessed++;
            } catch (Throwable $e) {
                $event->update(['error' => $e->getMessage()]);
                $failed++;

                Log::error('Billing reconciliation retry failed', [
                    'billing_event_id' => $event->id,
                    'event_id' => $event->event_id,
                    'attempts' => $event->attempts,
                    'error' => $e->getMessage(),
                ]);
            }
        }

        $deadLetterCount = BillingEvent::query()
            ->whereNull('processed_at')
            ->where('attempts', '>=', $maxAttempts)
            ->count();

        if ($deadLetterCount > 0) {
            Log::critical('Dead-letter billing events require attention', ['count' => $deadLetterCount]);
            $this->warn("Dead-letter events requiring manual review: {$deadLetterCount}");
        }

        $this->info("Reprocessed: {$reprocessed}, Failed: {$failed}, Dead-letter: {$deadLetterCount}");

        return $deadLetterCount > 0 ? self::FAILURE : self::SUCCESS;
    }

    private function snapshotFromPayload(array $data, mixed $fallbackDate): SubscriptionSnapshot
    {
        $productId = $data['product_id'] ?? ($data['product']['id'] ?? null);
        [$plan, $interval] = [null, null];

        foreach (config('plans.plans', []) as $planKey => $planConfig) {
            foreach ($planConfig['products']['polar'] ?? [] as $int => $id) {
                if ($id && $id === $productId) {
                    [$plan, $interval] = [$planKey, $int];
                    break 2;
                }
            }
        }

        $userId = $data['customer']['external_id'] ?? ($data['metadata']['user_id'] ?? null);
        $updatedAt = $data['modified_at'] ?? ($data['updated_at'] ?? ($data['created_at'] ?? null));

        return new SubscriptionSnapshot(
            providerSubscriptionId: (string) ($data['id'] ?? ''),
            providerCustomerId: $data['customer_id'] ?? null,
            userId: $userId !== null ? (int) $userId : null,
            plan: $plan,
            interval: $interval,
            status: (string) ($data['status'] ?? 'incomplete'),
            periodStart: ! empty($data['current_period_start']) ? CarbonImmutable::parse($data['current_period_start']) : null,
            periodEnd: ! empty($data['current_period_end']) ? CarbonImmutable::parse($data['current_period_end']) : null,
            cancelAtPeriodEnd: (bool) ($data['cancel_at_period_end'] ?? false),
            endsAt: ! empty($data['ends_at']) ? CarbonImmutable::parse($data['ends_at']) : null,
            providerUpdatedAt: $updatedAt ? CarbonImmutable::parse($updatedAt) : ($fallbackDate ? CarbonImmutable::parse($fallbackDate) : null),
        );
    }
}
