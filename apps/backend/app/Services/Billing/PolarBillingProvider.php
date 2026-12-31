<?php

namespace App\Services\Billing;

use App\Models\User;
use Carbon\CarbonImmutable;
use Illuminate\Http\Client\PendingRequest;
use Illuminate\Support\Facades\Http;
use RuntimeException;

class PolarBillingProvider implements BillingProvider
{
    private const TOLERANCE_SECONDS = 300;

    public function __construct(
        private readonly string $accessToken,
        private readonly string $webhookSecret,
        private readonly string $baseUrl,
    ) {}

    public function name(): string
    {
        return 'polar';
    }

    public function createCheckoutUrl(
        User $user,
        string $plan,
        string $interval,
        string $successUrl,
        ?string $customerIp = null,
    ): string {
        $productId = config("plans.plans.{$plan}.products.polar.{$interval}");

        if (! $productId) {
            throw new RuntimeException("Polar məhsul ID-si tapılmadı: {$plan}/{$interval}");
        }

        $response = $this->client()->post('/checkouts/', array_filter([
            'products' => [$productId],
            'external_customer_id' => (string) $user->id,
            'customer_email' => $user->email,
            'customer_name' => $user->name,
            'customer_ip_address' => $customerIp,
            'success_url' => $successUrl,
            'metadata' => ['user_id' => (string) $user->id],
        ]))->throw();

        return $response->json('url');
    }

    public function createPortalUrl(User $user, string $returnUrl): string
    {
        $customerId = $user->subscriptions()
            ->where('provider', $this->name())
            ->whereNotNull('provider_customer_id')
            ->latest()
            ->value('provider_customer_id');

        if (! $customerId) {
            throw new RuntimeException('Bu istifadəçinin Polar müştəri ID-si yoxdur.');
        }

        $response = $this->client()->post('/customer-sessions/', [
            'customer_id' => $customerId,
            'return_url' => $returnUrl,
        ])->throw();

        return $response->json('customer_portal_url');
    }

    public function parseWebhook(string $body, array $headers): WebhookEvent
    {
        if (trim($this->webhookSecret) === '') {
            throw new InvalidWebhookSignature('Webhook gizli açarı konfiqurasiya olunmayıb.');
        }

        $headers = array_map(
            fn ($v) => is_array($v) ? ($v[0] ?? '') : $v,
            array_change_key_case($headers, CASE_LOWER),
        );

        $id = $headers['webhook-id'] ?? '';
        $timestamp = $headers['webhook-timestamp'] ?? '';
        $signature = $headers['webhook-signature'] ?? '';

        if ($id === '' || $timestamp === '' || $signature === '') {
            throw new InvalidWebhookSignature('İmza başlıqları çatışmır.');
        }

        if (abs(time() - (int) $timestamp) > self::TOLERANCE_SECONDS) {
            throw new InvalidWebhookSignature('Webhook timestamp-ı köhnədir.');
        }

        // Polar-ın secret-i xam mətn olaraq HMAC açarıdır (whsec_ prefiksi yoxdur)
        $expected = base64_encode(
            hash_hmac('sha256', "{$id}.{$timestamp}.{$body}", $this->webhookSecret, true)
        );

        $valid = false;
        foreach (explode(' ', $signature) as $candidate) {
            [$version, $value] = array_pad(explode(',', $candidate, 2), 2, '');
            if ($version === 'v1' && hash_equals($expected, $value)) {
                $valid = true;
                break;
            }
        }

        if (! $valid) {
            throw new InvalidWebhookSignature('İmza uyğun gəlmir.');
        }

        $event = json_decode($body, true, flags: JSON_THROW_ON_ERROR);
        $type = (string) ($event['type'] ?? 'unknown');

        return new WebhookEvent(
            id: $id,
            type: $type,
            payload: $event,
            subscription: str_starts_with($type, 'subscription.')
                ? $this->snapshot($event['data'] ?? [], CarbonImmutable::createFromTimestamp((int) $timestamp))
                : null,
        );
    }

    private function snapshot(array $data, ?CarbonImmutable $fallbackTimestamp = null): SubscriptionSnapshot
    {
        [$plan, $interval] = $this->resolveProduct($data['product_id'] ?? ($data['product']['id'] ?? null));
        $userId = $data['customer']['external_id'] ?? ($data['metadata']['user_id'] ?? null);
        $providerUpdatedAt = $this->date($data['modified_at'] ?? ($data['updated_at'] ?? ($data['created_at'] ?? null)))
            ?? $fallbackTimestamp;

        return new SubscriptionSnapshot(
            providerSubscriptionId: (string) $data['id'],
            providerCustomerId: $data['customer_id'] ?? null,
            userId: $userId !== null ? (int) $userId : null,
            plan: $plan,
            interval: $interval,
            status: (string) $data['status'],
            periodStart: $this->date($data['current_period_start'] ?? null),
            periodEnd: $this->date($data['current_period_end'] ?? null),
            cancelAtPeriodEnd: (bool) ($data['cancel_at_period_end'] ?? false),
            endsAt: $this->date($data['ends_at'] ?? null),
            providerUpdatedAt: $providerUpdatedAt,
        );
    }

    /** @return array{0: ?string, 1: ?string} [plan, interval] */
    private function resolveProduct(?string $productId): array
    {
        foreach (config('plans.plans') as $planKey => $plan) {
            foreach ($plan['products']['polar'] ?? [] as $interval => $id) {
                if ($id && $id === $productId) {
                    return [$planKey, $interval];
                }
            }
        }

        return [null, null];
    }

    private function date(?string $value): ?CarbonImmutable
    {
        return $value ? CarbonImmutable::parse($value) : null;
    }

    private function client(): PendingRequest
    {
        return Http::baseUrl($this->baseUrl)
            ->withToken($this->accessToken)
            ->acceptJson()
            ->asJson()
            ->timeout(10);
    }
}
