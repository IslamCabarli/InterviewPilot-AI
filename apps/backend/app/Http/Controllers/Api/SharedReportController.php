<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Interview;
use App\Models\Report;
use App\Services\Share\ShareOgImageRenderer;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Http\Response;
use Illuminate\Support\Str;

class SharedReportController extends Controller
{
    private const TYPE_LABELS = [
        'backend' => 'Backend',
        'frontend' => 'Frontend',
        'fullstack' => 'Fullstack',
        'devops' => 'DevOps',
        'system-design' => 'System Design',
        'hr' => 'HR',
    ];

    private const DIFFICULTY_LABELS = [
        'easy' => 'Easy',
        'medium' => 'Medium',
        'hard' => 'Hard',
        'senior' => 'Senior',
    ];

    public function enable(Request $request, Interview $interview): JsonResponse
    {
        abort_if($interview->user_id !== $request->user()->id, 403, 'Bu müsahibəyə icazən yoxdur.');

        $interview->load('report');
        if (! $interview->report) {
            abort(404, 'Bu müsahibə üçün hesabat hələ hazır deyil.');
        }

        $report = $interview->report;
        if (! $report->share_token) {
            do {
                $token = Str::random(24);
            } while (Report::where('share_token', $token)->exists());

            $report->share_token = $token;
            $report->shared_at = now();
            $report->save();
        }

        $siteUrl = $this->siteUrl();

        return response()->json([
            'share_token' => $report->share_token,
            'share_url' => "{$siteUrl}/share/{$report->share_token}",
            'og_image_url' => "{$siteUrl}/og/share/{$report->share_token}.png",
            'shared_at' => $report->shared_at,
        ]);
    }

    public function disable(Request $request, Interview $interview): JsonResponse
    {
        abort_if($interview->user_id !== $request->user()->id, 403, 'Bu müsahibəyə icazən yoxdur.');

        $interview->load('report');
        if ($interview->report) {
            $interview->report->update([
                'share_token' => null,
                'shared_at' => null,
            ]);
        }

        return response()->json([
            'shared' => false,
        ]);
    }

    public function show(string $token): JsonResponse
    {
        $report = $this->findSharedReport($token);
        $interview = $report->interview;
        $siteUrl = $this->siteUrl();

        return response()->json([
            'share_token' => $report->share_token,
            'shared_at' => $report->shared_at,
            'share_url' => "{$siteUrl}/share/{$report->share_token}",
            'og_image_url' => "{$siteUrl}/og/share/{$report->share_token}.png",
            'candidate_name' => $interview?->user?->name ?? 'Namizəd',
            'interview' => [
                'type' => $interview?->type,
                'difficulty' => $interview?->difficulty,
                'language' => $interview?->language,
                'overall_score' => $interview?->overall_score,
                'score_breakdown' => $interview?->score_breakdown,
                'completed_at' => $interview?->completed_at,
            ],
            'report' => [
                'summary' => $report->summary,
                'strong_points' => $report->strong_points ?? [],
                'recommended_topics' => $report->recommended_topics ?? [],
            ],
        ]);
    }

    public function ogImage(string $token, ShareOgImageRenderer $renderer): Response
    {
        $report = $this->findSharedReport($token);
        $png = $renderer->renderPng($report);

        return response($png, 200, [
            'Content-Type' => 'image/png',
            'Cache-Control' => 'public, max-age=3600',
        ]);
    }

    public function crawlerPage(string $token): Response
    {
        $report = $this->findSharedReport($token);
        $interview = $report->interview;
        $siteUrl = $this->siteUrl();

        $candidate = e($interview?->user?->name ?? 'Namizəd');
        $type = e(self::TYPE_LABELS[$interview?->type ?? ''] ?? ucfirst((string) ($interview?->type ?? 'Texniki')));
        $difficulty = e(self::DIFFICULTY_LABELS[$interview?->difficulty ?? ''] ?? ucfirst((string) ($interview?->difficulty ?? 'Medium')));
        $score = $interview?->overall_score;
        $scoreText = $score !== null ? "{$score}/100" : 'Tamamlandı';

        $title = "{$candidate} — {$type} ({$difficulty}) AI Müsahibə Nəticəsi: {$scoreText} | InterviewPilot AI";
        $description = e(Str::limit((string) $report->summary, 180));
        $shareUrl = e("{$siteUrl}/share/{$report->share_token}");
        $ogImageUrl = e("{$siteUrl}/og/share/{$report->share_token}.png");
        $safeSiteUrl = e($siteUrl);

        $html = <<<HTML
<!doctype html>
<html lang="az">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>{$title}</title>
  <meta name="description" content="{$description}" />
  <meta name="robots" content="index, follow, max-image-preview:large" />
  <link rel="canonical" href="{$shareUrl}" />
  <meta property="og:type" content="article" />
  <meta property="og:site_name" content="InterviewPilot AI" />
  <meta property="og:url" content="{$shareUrl}" />
  <meta property="og:title" content="{$title}" />
  <meta property="og:description" content="{$description}" />
  <meta property="og:image" content="{$ogImageUrl}" />
  <meta property="og:image:type" content="image/png" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="{$title}" />
  <meta name="twitter:description" content="{$description}" />
  <meta name="twitter:image" content="{$ogImageUrl}" />
</head>
<body>
  <main>
    <h1>{$title}</h1>
    <p>{$description}</p>
    <p><a href="{$safeSiteUrl}/">InterviewPilot AI ilə öz texniki müsahibə bacarığını yoxla</a></p>
  </main>
</body>
</html>
HTML;

        return response($html, 200, [
            'Content-Type' => 'text/html; charset=UTF-8',
            'Cache-Control' => 'public, max-age=600',
            'Content-Security-Policy' => "default-src 'none'; img-src 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'none';",
        ]);
    }

    private function findSharedReport(string $token): Report
    {
        if (! preg_match('/^[A-Za-z0-9]{16,64}$/', $token)) {
            abort(404);
        }

        return Report::where('share_token', $token)
            ->with(['interview.user:id,name'])
            ->firstOrFail();
    }

    private function siteUrl(): string
    {
        $raw = (string) config('app.frontend_url', config('app.url', 'https://interviewpilotai.tech'));
        $first = trim(explode(',', $raw)[0]);
        $configured = rtrim($first, '/');

        return $configured !== '' ? $configured : 'https://interviewpilotai.tech';
    }
}
