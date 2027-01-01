<?php

namespace App\Services\Ai;

use Illuminate\Contracts\Redis\LimiterTimeoutException;
use Illuminate\Http\Client\Response;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Redis;
use RuntimeException;
use Symfony\Component\HttpKernel\Exception\ServiceUnavailableHttpException;

class GeminiProvider implements AiProviderInterface
{
    private string $apiKey;

    private string $model;

    private string $baseUrl;

    private int $timeout;

    private int $maxTokens;

    private int $maxTokensJson;

    private int $maxConcurrent;

    private int $queueWaitSeconds;

    private int $maxRetries;

    private int $backoffBaseMs;

    /**
     * @var array{prompt_tokens: int, completion_tokens: int, total_tokens: int, model: string, provider: string}|null
     */
    private ?array $lastUsage = null;

    public function __construct()
    {
        $this->apiKey = (string) config('services.gemini.api_key', '');
        $this->model = (string) config('services.gemini.model', 'gemini-3.5-flash-lite');
        $this->baseUrl = rtrim((string) config('services.gemini.base_url', 'https://generativelanguage.googleapis.com/v1beta'), '/');
        $this->timeout = (int) config('services.gemini.timeout', 60);
        $this->maxTokens = (int) config('services.gemini.max_tokens', 1024);
        $this->maxTokensJson = (int) config('services.gemini.max_tokens_json', 4096);
        $this->maxConcurrent = max(1, (int) config('services.ai_guard.max_concurrent', 5));
        $this->queueWaitSeconds = max(1, (int) config('services.ai_guard.queue_wait_seconds', 25));
        $this->maxRetries = max(1, (int) config('services.ai_guard.max_retries', 4));
        $this->backoffBaseMs = max(100, (int) config('services.ai_guard.backoff_base_ms', 600));

        if ($this->apiKey === '') {
            throw new RuntimeException('GEMINI_API_KEY is not configured.');
        }
    }

    /**
     * @return array{prompt_tokens: int, completion_tokens: int, total_tokens: int, model: string, provider: string}|null
     */
    public function getLastUsage(): ?array
    {
        return $this->lastUsage;
    }

    public function chat(string $systemPrompt, array $messages, bool $json = false): string
    {
        $this->lastUsage = null;
        $payload = $this->buildPayload($systemPrompt, $messages, json: $json);

        return $this->withConcurrencySlot(function () use ($payload): string {
            $response = $this->sendWithBackoff(
                "{$this->baseUrl}/models/{$this->model}:generateContent",
                $payload,
                stream: false,
            );

            $decoded = $response->json() ?? [];
            $this->captureUsage($decoded);

            return $this->extractText($decoded);
        });
    }

    public function streamResponse(string $systemPrompt, array $messages, callable $onChunk): void
    {
        $this->lastUsage = null;
        $payload = $this->buildPayload($systemPrompt, $messages, json: false);

        $this->withConcurrencySlot(function () use ($payload, $onChunk): void {
            $response = $this->sendWithBackoff(
                "{$this->baseUrl}/models/{$this->model}:streamGenerateContent?alt=sse",
                $payload,
                stream: true,
            );

            $body = $response->toPsrResponse()->getBody();
            $buffer = '';

            while (! $body->eof()) {
                $buffer .= $body->read(1024);

                while (($newlinePos = strpos($buffer, "\n")) !== false) {
                    $line = trim(substr($buffer, 0, $newlinePos));
                    $buffer = substr($buffer, $newlinePos + 1);
                    $this->processSseLine($line, $onChunk);
                }
            }

            if (trim($buffer) !== '') {
                $this->processSseLine(trim($buffer), $onChunk);
            }
        });
    }

    private function processSseLine(string $line, callable $onChunk): void
    {
        if ($line === '' || ! str_starts_with($line, 'data:')) {
            return;
        }

        $jsonStr = trim(substr($line, 5));
        if ($jsonStr === '' || $jsonStr === '[DONE]') {
            return;
        }

        $decoded = json_decode($jsonStr, true);
        if (! is_array($decoded)) {
            return;
        }

        $this->captureUsage($decoded);

        $chunk = $this->extractText($decoded);
        if ($chunk !== '') {
            $onChunk($chunk);
        }
    }

    /**
     * Redis funnel ilə eyni anda maksimum N Gemini sorğusuna icazə verir,
     * artıq sorğuları növbədə gözlədir (Request Queue + Concurrency Limit).
     *
     * @template T
     *
     * @param  callable(): T  $callback
     * @return T
     */
    private function withConcurrencySlot(callable $callback): mixed
    {
        if (app()->runningUnitTests()) {
            return $callback();
        }

        try {
            $result = null;
            Redis::funnel('gemini:api:concurrency')
                ->limit($this->maxConcurrent)
                ->releaseAfter($this->timeout + 5)
                ->block($this->queueWaitSeconds)
                ->then(
                    function () use ($callback, &$result): void {
                        $result = $callback();
                    },
                    function (): void {
                        Log::warning('Gemini concurrency queue timeout', [
                            'limit' => $this->maxConcurrent,
                            'wait_seconds' => $this->queueWaitSeconds,
                        ]);

                        throw new ServiceUnavailableHttpException(5, 'AI servisi hazırda çox yüklüdür. Bir neçə saniyə sonra yenidən cəhd edin.');
                    },
                );

            return $result;
        } catch (LimiterTimeoutException $e) {
            Log::warning('Gemini concurrency queue timeout', [
                'limit' => $this->maxConcurrent,
                'wait_seconds' => $this->queueWaitSeconds,
            ]);

            throw new ServiceUnavailableHttpException(5, 'AI servisi hazırda çox yüklüdür. Bir neçə saniyə sonra yenidən cəhd edin.', $e);
        }
    }

    /**
     * 429 / 503 / 500 cavablarında Exponential Backoff + jitter (+ Retry-After) ilə yenidən cəhd edir.
     *
     * @param  array<string, mixed>  $payload
     */
    private function sendWithBackoff(string $url, array $payload, bool $stream): Response
    {
        $response = null;

        for ($attempt = 0; $attempt < $this->maxRetries; $attempt++) {
            $request = Http::timeout($this->timeout)
                ->withHeaders(['x-goog-api-key' => $this->apiKey]);

            if ($stream) {
                $request = $request->withOptions(['stream' => true]);
            }

            $response = $request->post($url, $payload);
            $status = $response->status();

            if (! in_array($status, [429, 500, 503], true)) {
                break;
            }

            if ($attempt === $this->maxRetries - 1) {
                break;
            }

            $delayMs = $this->computeBackoffMs($attempt, $response);
            Log::warning('Gemini transient error, retrying with exponential backoff', [
                'status' => $status,
                'attempt' => $attempt + 1,
                'delay_ms' => $delayMs,
            ]);

            usleep($delayMs * 1000);
        }

        if (! $response || $response->failed()) {
            $status = $response?->status() ?? 0;
            $body = $response?->body() ?? '';
            throw new RuntimeException("Gemini API error ({$status}): {$body}");
        }

        return $response;
    }

    private function computeBackoffMs(int $attempt, Response $response): int
    {
        $retryAfter = $response->header('Retry-After');
        if (is_numeric($retryAfter)) {
            $seconds = (int) $retryAfter;
            if ($seconds > 0 && $seconds <= 10) {
                return $seconds * 1000;
            }
        }

        $exponential = min(8000, $this->backoffBaseMs * (2 ** $attempt));
        $jitter = random_int(100, 400);

        return $exponential + $jitter;
    }

    /**
     * @param  array<string, mixed>  $decoded
     */
    private function captureUsage(array $decoded): void
    {
        $meta = $decoded['usageMetadata'] ?? null;
        if (! is_array($meta)) {
            return;
        }

        $prompt = (int) ($meta['promptTokenCount'] ?? 0);
        $completion = (int) ($meta['candidatesTokenCount'] ?? 0);
        $total = (int) ($meta['totalTokenCount'] ?? ($prompt + $completion));

        if ($total > 0) {
            $this->lastUsage = [
                'prompt_tokens' => $prompt,
                'completion_tokens' => $completion,
                'total_tokens' => $total,
                'model' => $this->model,
                'provider' => 'gemini',
            ];
        }
    }

    /**
     * @param  array<int, array{role: string, content: string}>  $messages
     * @return array<string, mixed>
     */
    private function buildPayload(string $systemPrompt, array $messages, bool $json): array
    {
        $contents = [];

        foreach ($messages as $message) {
            $role = ($message['role'] ?? 'user') === 'assistant' ? 'model' : 'user';
            $text = (string) ($message['content'] ?? '');
            if ($text === '') {
                continue;
            }

            $lastIndex = count($contents) - 1;
            if ($lastIndex >= 0 && $contents[$lastIndex]['role'] === $role) {
                $contents[$lastIndex]['parts'][] = ['text' => $text];
            } else {
                $contents[] = [
                    'role' => $role,
                    'parts' => [['text' => $text]],
                ];
            }
        }

        if ($contents === []) {
            $contents[] = [
                'role' => 'user',
                'parts' => [['text' => 'Start the interview.']],
            ];
        }

        $generationConfig = [
            'temperature' => $json ? 0.2 : 0.6,
            'maxOutputTokens' => $json ? $this->maxTokensJson : $this->maxTokens,
        ];

        if ($json) {
            $generationConfig['responseMimeType'] = 'application/json';
        } elseif (str_contains($this->model, '2.5')) {
            // Real-time müsahibə cavablarında ilk token gecikməsini minimuma endirir
            $generationConfig['thinkingConfig'] = ['thinkingBudget' => 0];
        }

        return [
            'system_instruction' => [
                'parts' => [['text' => $systemPrompt]],
            ],
            'contents' => $contents,
            'generationConfig' => $generationConfig,
        ];
    }

    /**
     * @param  array<string, mixed>  $decoded
     */
    private function extractText(array $decoded): string
    {
        $parts = $decoded['candidates'][0]['content']['parts'] ?? [];
        if (! is_array($parts)) {
            return '';
        }

        $text = '';
        foreach ($parts as $part) {
            if (is_array($part) && isset($part['text']) && is_string($part['text']) && empty($part['thought'])) {
                $text .= $part['text'];
            }
        }

        return $text;
    }
}
