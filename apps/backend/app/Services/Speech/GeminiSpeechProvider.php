<?php

namespace App\Services\Speech;

use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Redis;
use Throwable;

class GeminiSpeechProvider implements SpeechToTextInterface
{
    private string $apiKey;

    private string $model;

    private string $baseUrl;

    private int $timeout;

    /** @var array{prompt_tokens: int, completion_tokens: int, total_tokens: int, model: string, provider: string}|null */
    private ?array $lastUsage = null;

    public function __construct(
        private readonly ?SpeechToTextInterface $fallback = null,
    ) {
        $this->apiKey = (string) config('services.gemini.api_key', '');
        $this->model = (string) (config('services.gemini.stt_model') ?: config('services.gemini.model', 'gemini-3.5-flash-lite'));
        $this->baseUrl = rtrim((string) config('services.gemini.base_url', 'https://generativelanguage.googleapis.com/v1beta'), '/');
        $this->timeout = (int) config('services.gemini.timeout', 60);
    }

    /**
     * @return array{prompt_tokens: int, completion_tokens: int, total_tokens: int, model: string, provider: string}|null
     */
    public function getLastUsage(): ?array
    {
        return $this->lastUsage;
    }

    public function transcribe(UploadedFile $audio, ?string $language = null): string
    {
        $this->lastUsage = null;

        if ($this->apiKey === '') {
            if ($this->fallback !== null) {
                return $this->fallback->transcribe($audio, $language);
            }

            throw new SpeechTranscriptionException('STT service is not configured.', 503);
        }

        $rawBytes = @file_get_contents($audio->getRealPath());
        if ($rawBytes === false || strlen($rawBytes) < 100) {
            throw new SpeechTranscriptionException(
                'Səs yazısı çox qısadır və ya boşdur. Zəhmət olmasa bir az daha uzun danışın.',
                422,
            );
        }

        $mimeType = $this->resolveMimeType($audio);

        try {
            $response = $this->withConcurrencySlot(fn () => Http::timeout($this->timeout)
                ->withHeaders([
                    'x-goog-api-key' => $this->apiKey,
                    'Content-Type' => 'application/json',
                ])
                ->post("{$this->baseUrl}/models/{$this->model}:generateContent", [
                    'contents' => [
                        [
                            'role' => 'user',
                            'parts' => [
                                [
                                    'text' => $this->buildPrompt($language),
                                ],
                                [
                                    'inlineData' => [
                                        'mimeType' => $mimeType,
                                        'data' => base64_encode($rawBytes),
                                    ],
                                ],
                            ],
                        ],
                    ],
                    'generationConfig' => [
                        'temperature' => 0.0,
                        'maxOutputTokens' => 1024,
                    ],
                ]));

            if ($response->successful()) {
                $usageMeta = $response->json('usageMetadata');
                if (is_array($usageMeta)) {
                    $promptTokens = (int) ($usageMeta['promptTokenCount'] ?? 0);
                    $completionTokens = (int) ($usageMeta['candidatesTokenCount'] ?? 0);
                    $totalTokens = (int) ($usageMeta['totalTokenCount'] ?? ($promptTokens + $completionTokens));
                    if ($totalTokens > 0) {
                        $this->lastUsage = [
                            'prompt_tokens' => $promptTokens,
                            'completion_tokens' => $completionTokens,
                            'total_tokens' => $totalTokens,
                            'model' => $this->model,
                            'provider' => 'gemini_stt',
                        ];
                    }
                }

                $parts = $response->json('candidates.0.content.parts', []);
                $text = '';
                if (is_array($parts)) {
                    foreach ($parts as $part) {
                        if (is_array($part) && isset($part['text']) && is_string($part['text'])) {
                            $text .= $part['text'];
                        }
                    }
                }

                $cleaned = trim($text);
                if (in_array(strtolower($cleaned), ['[silence]', '(silence)', 'silence', '""', "''"], true)) {
                    return '';
                }

                return $cleaned;
            }

            Log::warning('Gemini STT failed, falling back to FasterWhisper', [
                'status' => $response->status(),
                'body' => mb_substr($response->body(), 0, 300),
            ]);
        } catch (Throwable $e) {
            Log::warning('Gemini STT exception, falling back to FasterWhisper', [
                'error' => $e->getMessage(),
            ]);
        }

        if ($this->fallback !== null) {
            return $this->fallback->transcribe($audio, $language);
        }

        throw new SpeechTranscriptionException(
            'Səs mətnə çevrilə bilmədi. Zəhmət olmasa yenidən cəhd edin.',
            503,
        );
    }

    /**
     * @template T
     *
     * @param  callable(): T  $callback
     * @return T
     */
    private function withConcurrencySlot(callable $callback): mixed
    {
        $maxConcurrent = (int) config('services.ai_guard.max_concurrent', 5);
        $queueWait = (int) config('services.ai_guard.queue_wait_seconds', 25);

        if ($maxConcurrent <= 0 || config('cache.default') !== 'redis') {
            return $callback();
        }

        return Redis::funnel('ai:gemini:concurrency')
            ->limit($maxConcurrent)
            ->releaseAfter($this->timeout + 15)
            ->block($queueWait)
            ->then($callback);
    }

    private function resolveMimeType(UploadedFile $audio): string
    {
        $mime = strtolower((string) ($audio->getMimeType() ?: $audio->getClientMimeType() ?: 'audio/webm'));
        // Strip codec parameters like "audio/webm;codecs=opus"
        $mime = trim(explode(';', $mime)[0]);

        return match ($mime) {
            'video/webm', 'video/x-matroska', 'audio/x-matroska' => 'audio/webm',
            'application/ogg', 'audio/opus' => 'audio/ogg',
            'audio/x-wav' => 'audio/wav',
            'video/mp4', 'audio/x-m4a' => 'audio/mp4',
            'application/octet-stream' => $this->mimeFromExtension($audio),
            default => $mime,
        };
    }

    private function mimeFromExtension(UploadedFile $audio): string
    {
        return match (strtolower($audio->getClientOriginalExtension())) {
            'mp4', 'm4a' => 'audio/mp4',
            'ogg', 'opus' => 'audio/ogg',
            'wav' => 'audio/wav',
            'mp3' => 'audio/mpeg',
            default => 'audio/webm',
        };
    }

    private function buildPrompt(?string $language): string
    {
        $langInstruction = match ($language) {
            'az' => 'The speaker is speaking Azerbaijani in a software engineering job interview. Transcribe faithfully in proper Azerbaijani (using ə, ö, ü, ğ, ş, ç, ı).',
            'ru' => 'The speaker is speaking Russian in a software engineering job interview. Transcribe faithfully in proper Russian.',
            'en' => 'The speaker is speaking English in a software engineering job interview. Transcribe faithfully in English.',
            default => 'The speaker is answering a software engineering job interview question. Transcribe faithfully in the spoken language.',
        };

        return $langInstruction
            .' Preserve standard English technical terms and acronyms accurately (for example: backend, frontend, REST, API, HTTP, GET, POST, PUT, PATCH, DELETE, cache, rollback, commit, transaction, database, SQL, PostgreSQL, Redis, Docker, Kubernetes, microservice, request, response, middleware, webhook, JWT, async, await, deadlock).'
            .' Output ONLY the verbatim transcript text with natural punctuation. Do not translate, summarize, answer the question, or add any commentary. If there is no intelligible speech, output an empty string.';
    }
}
