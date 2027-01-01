<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Services\Billing\PlanGate;
use App\Services\Cv\CvParser;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use OpenApi\Attributes as OA;

class CvController extends Controller
{
    private const MAX_CV_TEXT_CHARS = 50_000;

    public function __construct(
        private readonly CvParser $parser,
        private readonly PlanGate $planGate,
    ) {}

    #[OA\Post(
        path: '/cv/upload',
        summary: 'CV yüklə (PDF)',
        tags: ['CV'],
        security: [['bearerAuth' => []]],
        responses: [
            new OA\Response(response: 200, description: 'Cv is uploaded and get text'),
            new OA\Response(response: 403, description: 'Plan feature unavailable'),
        ]
    )]
    public function upload(Request $request)
    {
        $user = $request->user();

        if (! $this->planGate->allows($user, 'cv')) {
            return response()->json([
                'message' => 'CV yükləmə funksiyası Pro plana daxildir.',
                'code' => 'plan_feature_unavailable',
            ], 403);
        }

        $request->validate([
            'cv' => ['required', 'file', 'mimes:pdf', 'max:5120'], // max 5MB
        ]);

        $disk = config('filesystems.default', 'local');
        $oldPath = $user->cv_path;

        $file = $request->file('cv');
        $text = mb_substr($this->parser->extractText($file), 0, self::MAX_CV_TEXT_CHARS);
        $path = $file->store('cvs/'.$user->id, $disk);

        try {
            $user->update([
                'cv_path' => $path,
                'cv_text' => $text,
                'cv_uploaded_at' => now(),
            ]);
        } catch (\Throwable $e) {
            if ($path) {
                Storage::disk($disk)->delete($path);
            }
            throw $e;
        }

        if ($oldPath && $oldPath !== $path) {
            Storage::disk($disk)->delete($oldPath);
        }

        return response()->json([
            'message' => 'CV uğurla yükləndi.',
            'preview' => mb_substr($text, 0, 300).(mb_strlen($text) > 300 ? '...' : ''),
        ]);
    }

    #[OA\Get(
        path: '/cv/status',
        summary: 'CV yüklənib-yüklənmədiyini yoxla',
        tags: ['CV'],
        security: [['bearerAuth' => []]],
        responses: [
            new OA\Response(response: 200, description: 'CV statusu'),
        ]
    )]
    public function status(Request $request)
    {
        $user = $request->user();

        return response()->json([
            'hasCv' => ! is_null($user->cv_path),
            'uploadedAt' => $user->cv_uploaded_at,
        ]);
    }

    #[OA\Delete(
        path: '/cv',
        summary: 'CV-ni sil',
        tags: ['CV'],
        security: [['bearerAuth' => []]],
        responses: [
            new OA\Response(response: 200, description: 'CV silindi'),
        ]
    )]
    public function destroy(Request $request)
    {
        $user = $request->user();
        $disk = config('filesystems.default', 'local');

        if ($user->cv_path) {
            Storage::disk($disk)->delete($user->cv_path);
        }

        $user->update(['cv_path' => null, 'cv_text' => null, 'cv_uploaded_at' => null]);

        return response()->json(['message' => 'CV silindi.']);
    }
}
