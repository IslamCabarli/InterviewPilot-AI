<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Services\Billing\PlanGate;
use App\Services\Speech\SpeechToTextInterface;
use App\Services\Speech\SpeechTranscriptionException;
use App\Services\Speech\TextToSpeechInterface;
use Illuminate\Http\Request;
use OpenApi\Attributes as OA;

class SpeechController extends Controller
{
    public function __construct(
        private readonly SpeechToTextInterface $stt,
        private readonly TextToSpeechInterface $tts,
        private readonly PlanGate $planGate,
    ) {}

    #[OA\Post(
        path: '/speech/transcribe',
        summary: 'Səs faylını mətnə çevir',
        tags: ['Speech'],
        security: [['bearerAuth' => []]],
        responses: [
            new OA\Response(response: 200, description: 'Transkripsiya edilmiş mətn'),
            new OA\Response(response: 403, description: 'Plan feature unavailable'),
        ]
    )]
    public function transcribe(Request $request)
    {
        if (! $this->planGate->allows($request->user(), 'voice')) {
            return response()->json([
                'message' => 'Səsli müsahibə funksiyası Pro plana daxildir.',
                'code' => 'plan_feature_unavailable',
            ], 403);
        }

        $validated = $request->validate([
            'audio' => [
                'required',
                'file',
                'mimetypes:audio/webm,video/webm,video/x-matroska,audio/x-matroska,audio/ogg,application/ogg,audio/opus,audio/wav,audio/x-wav,audio/mpeg,audio/mp4,video/mp4,audio/x-m4a,audio/aac,application/octet-stream',
                'max:20480', // max 20MB
            ],
            'language' => ['sometimes', 'nullable', 'string', 'in:az,en,ru'],
        ]);

        try {
            $text = $this->stt->transcribe(
                $request->file('audio'),
                $validated['language'] ?? null,
            );
        } catch (SpeechTranscriptionException $e) {
            return response()->json([
                'message' => $e->getMessage(),
            ], $e->statusCode);
        }

        return response()->json(['text' => $text]);
    }

    #[OA\Post(
        path: '/speech/synthesize',
        summary: 'Mətni səsə çevir',
        tags: ['Speech'],
        security: [['bearerAuth' => []]],
        requestBody: new OA\RequestBody(
            required: true,
            content: new OA\JsonContent(
                required: ['text'],
                properties: [new OA\Property(property: 'text', type: 'string')]
            )
        ),
        responses: [
            new OA\Response(response: 200, description: 'WAV audio faylı'),
            new OA\Response(response: 403, description: 'Plan feature unavailable'),
        ]
    )]
    public function synthesize(Request $request)
    {
        if (! $this->planGate->allows($request->user(), 'voice')) {
            return response()->json([
                'message' => 'Səsli müsahibə funksiyası Pro plana daxildir.',
                'code' => 'plan_feature_unavailable',
            ], 403);
        }

        $validated = $request->validate([
            'text' => ['required', 'string', 'max:2000'],
            'language' => ['sometimes', 'string', 'in:az,en,ru'],
            'voice' => ['sometimes', 'string', 'in:female,male'],
        ]);

        $audio = $this->tts->synthesize(
            $validated['text'],
            (string) ($validated['language'] ?? 'en'),
            (string) ($validated['voice'] ?? 'female'),
        );

        $contentType = str_starts_with($audio, 'RIFF') ? 'audio/wav' : 'audio/mpeg';

        return response($audio, 200)->header('Content-Type', $contentType);
    }
}
