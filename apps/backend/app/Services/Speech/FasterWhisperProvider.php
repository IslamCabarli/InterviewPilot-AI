<?php

namespace App\Services\Speech;

use Illuminate\Http\Client\ConnectionException;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Http;

class FasterWhisperProvider implements SpeechToTextInterface
{
    private string $baseUrl;

    private int $timeout;

    private string $secret;

    public function __construct()
    {
        $this->baseUrl = (string) config('services.whisper.url');
        $this->timeout = (int) config('services.whisper.timeout', 60);
        $this->secret = (string) config('services.speech.secret', '');
    }

    public function transcribe(UploadedFile $audio, ?string $language = null): string
    {
        $request = Http::timeout($this->timeout);

        if ($this->secret !== '') {
            $request = $request->withHeaders(['X-Internal-Secret' => $this->secret]);
        }

        $payload = [];
        if ($language !== null && in_array($language, ['az', 'en', 'ru'], true)) {
            $payload['language'] = $language;
        }

        try {
            $response = $request
                ->attach('file', file_get_contents($audio->getRealPath()), $audio->getClientOriginalName())
                ->post("{$this->baseUrl}/transcribe", $payload);
        } catch (ConnectionException) {
            throw new SpeechTranscriptionException(
                'Səs tanıma xidməti müvəqqəti əlçatan deyil. Yenidən cəhd edin.',
                503,
            );
        }

        if ($response->failed()) {
            $status = $response->status();
            $detail = $response->json('detail');

            if (in_array($status, [413, 422, 504], true)) {
                $message = is_string($detail) && $detail !== ''
                    ? $detail
                    : 'Səs faylı emal oluna bilmədi. Zəhmət olmasa bir az daha uzun danışın və yenidən cəhd edin.';

                throw new SpeechTranscriptionException($message, $status);
            }

            throw new SpeechTranscriptionException(
                'Səs tanıma xidməti müvəqqəti əlçatan deyil. Yenidən cəhd edin.',
                503,
            );
        }

        return (string) ($response->json('text') ?? '');
    }
}
