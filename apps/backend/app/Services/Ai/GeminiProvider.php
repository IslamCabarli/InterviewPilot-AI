<?php

namespace App\Services\Ai;

use Illuminate\Support\Facades\Http;
use RuntimeException;

class GeminiProvider implements AiProviderInterface
{
    private string $apiKey;

    private string $model;

    private string $baseUrl;

    private int $timeout;

    private int $maxTokens;

    private int $maxTokensJson;

    public function __construct()
    {
        $this->apiKey = (string) config('services.gemini.api_key', '');
        $this->model = (string) config('services.gemini.model', 'gemini-3.5-flash-lite');
        $this->baseUrl = rtrim((string) config('services.gemini.base_url', 'https://generativelanguage.googleapis.com/v1beta'), '/');
        $this->timeout = (int) config('services.gemini.timeout', 60);
        $this->maxTokens = (int) config('services.gemini.max_tokens', 1024);
        $this->maxTokensJson = (int) config('services.gemini.max_tokens_json', 4096);

        if ($this->apiKey === '') {
            throw new RuntimeException('GEMINI_API_KEY is not configured.');
        }
    }

    public function chat(string $systemPrompt, array $messages, bool $json = false): string
    {
        $payload = $this->buildPayload($systemPrompt, $messages, json: $json);

        $response = Http::timeout($this->timeout)
            ->retry(2, 800, fn (\Throwable $e, $request) => true, throw: false)
            ->withHeaders(['x-goog-api-key' => $this->apiKey])
            ->post("{$this->baseUrl}/models/{$this->model}:generateContent", $payload);

        if ($response->failed()) {
            throw new RuntimeException('Gemini API error ('.$response->status().'): '.$response->body());
        }

        return $this->extractText($response->json() ?? []);
    }

    public function streamResponse(string $systemPrompt, array $messages, callable $onChunk): void
    {
        $payload = $this->buildPayload($systemPrompt, $messages, json: false);

        $response = null;
        for ($attempt = 0; $attempt < 3; $attempt++) {
            $response = Http::timeout($this->timeout)
                ->withHeaders(['x-goog-api-key' => $this->apiKey])
                ->withOptions(['stream' => true])
                ->post("{$this->baseUrl}/models/{$this->model}:streamGenerateContent?alt=sse", $payload);

            if (! in_array($response->status(), [429, 503], true)) {
                break;
            }
            usleep(800_000 * ($attempt + 1));
        }

        if (! $response || $response->failed()) {
            $status = $response?->status() ?? 0;
            $body = $response?->body() ?? '';
            throw new RuntimeException("Gemini API error ({$status}): {$body}");
        }

        $body = $response->toPsrResponse()->getBody();
        $buffer = '';

        while (! $body->eof()) {
            $buffer .= $body->read(1024);

            while (($newlinePos = strpos($buffer, "\n")) !== false) {
                $line = trim(substr($buffer, 0, $newlinePos));
                $buffer = substr($buffer, $newlinePos + 1);

                if ($line === '' || ! str_starts_with($line, 'data:')) {
                    continue;
                }

                $jsonStr = trim(substr($line, 5));
                if ($jsonStr === '' || $jsonStr === '[DONE]') {
                    continue;
                }

                $decoded = json_decode($jsonStr, true);
                if (! is_array($decoded)) {
                    continue;
                }

                $chunk = $this->extractText($decoded);
                if ($chunk !== '') {
                    $onChunk($chunk);
                }
            }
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
