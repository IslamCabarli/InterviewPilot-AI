<?php

namespace App\Services\Billing;

final readonly class WebhookEvent
{
    public function __construct(
        public string $id,
        public string $type,
        public array $payload,
        public ?SubscriptionSnapshot $subscription = null,
    ) {}
}
