<?php

namespace App\Services\Speech;

use Illuminate\Http\Client\ConnectionException;
use Illuminate\Support\Facades\Http;
use RuntimeException;

class PiperProvider implements TextToSpeechInterface
{
    private string $baseUrl;

    private int $timeout;

    private string $secret;

    public function __construct()
    {
        $this->baseUrl = (string) config('services.piper.url');
        $this->timeout = (int) config('services.piper.timeout', 30);
        $this->secret = (string) config('services.speech.secret', '');
    }

    public function synthesize(string $text, string $language = 'en', string $voice = 'female'): string
    {
        $request = Http::timeout($this->timeout);

        if ($this->secret !== '') {
            $request = $request->withHeaders(['X-Internal-Secret' => $this->secret]);
        }

        try {
            $response = $request->post("{$this->baseUrl}/synthesize", [
                'text' => $text,
                'language' => $language,
                'voice' => $voice,
            ]);
        } catch (ConnectionException $e) {
            throw new RuntimeException('TTS service connection failed.', 503, $e);
        }

        if ($response->failed()) {
            throw new RuntimeException('TTS API error: '.$response->body());
        }

        return $response->body();
    }
}
