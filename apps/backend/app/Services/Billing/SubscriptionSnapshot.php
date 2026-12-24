<?php

namespace App\Services\Billing;

use Carbon\CarbonImmutable;

final readonly class SubscriptionSnapshot
{
    public function __construct(
        public string $providerSubscriptionId,
        public ?string $providerCustomerId,
        public ?int $userId,
        public ?string $plan,
        public ?string $interval,
        public string $status,
        public ?CarbonImmutable $periodStart,
        public ?CarbonImmutable $periodEnd,
        public bool $cancelAtPeriodEnd,
        public ?CarbonImmutable $endsAt,
        public ?CarbonImmutable $providerUpdatedAt = null,
    ) {}
}
