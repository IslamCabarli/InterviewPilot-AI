<?php

namespace App\Services\Billing;

use App\Models\User;

interface BillingProvider
{
    public function name(): string;

    public function createCheckoutUrl(
        User $user,
        string $plan,
        string $interval,
        string $successUrl,
        ?string $customerIp = null,
    ): string;

    public function createPortalUrl(User $user, string $returnUrl): string;

    /** İmzanı yoxlayır, uğursuzdursa InvalidWebhookSignature atır. */
    public function parseWebhook(string $body, array $headers): WebhookEvent;
}
