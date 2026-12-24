<?php

namespace App\Services\Speech;

use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Http;
use RuntimeException;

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

    public function transcribe(UploadedFile $audio): string
    {
        $request = Http::timeout($this->timeout);

        if ($this->secret !== '') {
            $request = $request->withHeaders(['X-Internal-Secret' => $this->secret]);
        }

        $response = $request
            ->attach('file', file_get_contents($audio->getRealPath()), $audio->getClientOriginalName())
            ->post("{$this->baseUrl}/transcribe");

        if ($response->failed()) {
            throw new RuntimeException('Whisper API error: '.$response->body());
        }

        return $response->json('text') ?? '';
    }
}
