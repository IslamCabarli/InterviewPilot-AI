<?php

namespace App\Services\Share;

use App\Models\Report;

class ShareOgImageRenderer
{
    private const WIDTH = 1200;

    private const HEIGHT = 630;

    private const TYPE_LABELS = [
        'backend' => 'Backend Engineering',
        'frontend' => 'Frontend Engineering',
        'fullstack' => 'Fullstack Engineering',
        'devops' => 'DevOps & Cloud',
        'system-design' => 'System Design',
        'hr' => 'HR & Behavioral',
    ];

    private const DIFFICULTY_LABELS = [
        'easy' => 'Easy',
        'medium' => 'Medium',
        'hard' => 'Hard',
        'senior' => 'Senior',
    ];

    public function renderPng(Report $report): string
    {
        $interview = $report->interview;
        $candidateName = trim((string) ($interview?->user?->name ?? 'Candidate'));
        if ($candidateName === '') {
            $candidateName = 'Candidate';
        }

        $typeLabel = self::TYPE_LABELS[$interview?->type ?? ''] ?? ucfirst((string) ($interview?->type ?? 'Technical'));
        $difficultyLabel = self::DIFFICULTY_LABELS[$interview?->difficulty ?? ''] ?? ucfirst((string) ($interview?->difficulty ?? 'Medium'));
        $languageLabel = strtoupper((string) ($interview?->language ?? 'AZ'));
        $score = $interview?->overall_score;
        $breakdown = is_array($interview?->score_breakdown) ? $interview->score_breakdown : [];

        $img = imagecreatetruecolor(self::WIDTH, self::HEIGHT);
        imageSaveAlpha($img, true);
        imageAlphaBlending($img, true);

        $bg = imagecolorallocate($img, 14, 15, 18);          // #0e0f12
        $cardBg = imagecolorallocate($img, 22, 24, 29);      // #16181d
        $cardBorder = imagecolorallocate($img, 42, 46, 57);  // #2a2e39
        $accent = imagecolorallocate($img, 37, 84, 246);     // #2554f6
        $accentSoft = imagecolorallocate($img, 25, 42, 96);
        $textPrimary = imagecolorallocate($img, 245, 246, 248);
        $textSecondary = imagecolorallocate($img, 161, 167, 181);
        $barTrack = imagecolorallocate($img, 34, 38, 48);

        $scoreColor = match (true) {
            $score === null => $accent,
            $score >= 70 => imagecolorallocate($img, 16, 185, 129), // #10b981
            $score >= 50 => $accent,
            default => imagecolorallocate($img, 239, 68, 68),       // #ef4444
        };

        imagefilledrectangle($img, 0, 0, self::WIDTH, self::HEIGHT, $bg);

        // Top accent stripe
        imagefilledrectangle($img, 0, 0, self::WIDTH, 8, $accent);

        // Main container card
        imagefilledrectangle($img, 48, 44, self::WIDTH - 48, self::HEIGHT - 44, $cardBg);
        imagerectangle($img, 48, 44, self::WIDTH - 48, self::HEIGHT - 44, $cardBorder);

        $regularFont = $this->resolveFont(bold: false);
        $boldFont = $this->resolveFont(bold: true);

        // Brand pill & domain
        imagefilledrectangle($img, 88, 82, 346, 122, $accentSoft);
        imagerectangle($img, 88, 82, 346, 122, $accent);
        $this->drawText($img, 'INTERVIEWPILOT AI', 106, 109, 14, $textPrimary, $boldFont);
        $this->drawText($img, 'interviewpilotai.tech', 880, 109, 15, $textSecondary, $regularFont);

        // Title & candidate info
        $this->drawText($img, 'AI Texniki Müsahibə Nəticəsi', 88, 182, 22, $textSecondary, $regularFont);
        $this->drawText($img, $this->truncate($candidateName, 28), 88, 240, 38, $textPrimary, $boldFont);
        $this->drawText(
            $img,
            "{$typeLabel}  •  {$difficultyLabel}  •  {$languageLabel}",
            88,
            286,
            18,
            $accent,
            $boldFont,
        );

        // Category breakdown bars on left side
        $categories = [
            'technical' => ['Texniki bilik', 25],
            'problem_solving' => ['Problem həlli', 20],
            'communication' => ['Kommunikasiya', 20],
            'best_practices' => ['Best practices', 20],
        ];

        $barY = 338;
        foreach ($categories as $key => [$label, $max]) {
            $val = isset($breakdown[$key]) ? max(0, min($max, (int) $breakdown[$key])) : 0;
            $ratio = $max > 0 ? $val / $max : 0;

            $this->drawText($img, $label, 88, $barY, 14, $textSecondary, $regularFont);
            $this->drawText($img, "{$val}/{$max}", 590, $barY, 14, $textPrimary, $boldFont);

            $trackTop = $barY + 10;
            $trackBottom = $trackTop + 10;
            imagefilledrectangle($img, 88, $trackTop, 650, $trackBottom, $barTrack);
            $fillWidth = (int) round((650 - 88) * $ratio);
            if ($fillWidth > 0) {
                imagefilledrectangle($img, 88, $trackTop, 88 + $fillWidth, $trackBottom, $scoreColor);
            }

            $barY += 50;
        }

        // Right score box
        imagefilledrectangle($img, 730, 152, 1108, 496, $bg);
        imagerectangle($img, 730, 152, 1108, 496, $cardBorder);

        $verdict = match (true) {
            $score === null => 'COMPLETED',
            $score >= 85 => 'EXCELLENT SCORE',
            $score >= 70 => 'STRONG PERFORMANCE',
            $score >= 50 => 'SOLID FOUNDATION',
            default => 'KEEP PRACTICING',
        };

        $scoreDisplay = $score !== null ? (string) $score : '--';
        $this->drawText($img, 'OVERALL SCORE', 832, 214, 15, $textSecondary, $boldFont);
        $this->drawText($img, $scoreDisplay, $score !== null && $score >= 100 ? 805 : 835, 345, 86, $scoreColor, $boldFont);
        $this->drawText($img, '/ 100', 886, 392, 20, $textSecondary, $regularFont);

        imagefilledrectangle($img, 774, 426, 1064, 468, $cardBg);
        imagerectangle($img, 774, 426, 1064, 468, $scoreColor);
        $this->drawText($img, $verdict, 810, 454, 14, $textPrimary, $boldFont);

        // Footer
        $this->drawText(
            $img,
            'Səsli AI Müsahibəçi • Live Coding • CV Əsaslı Suallar — interviewpilotai.tech',
            88,
            554,
            14,
            $textSecondary,
            $regularFont,
        );

        ob_start();
        imagepng($img, null, 6);
        $png = (string) ob_get_clean();
        imagedestroy($img);

        return $png;
    }

    private function resolveFont(bool $bold): ?string
    {
        $candidates = $bold
            ? [
                '/usr/share/fonts/dejavu/DejaVuSans-Bold.ttf',
                '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',
            ]
            : [
                '/usr/share/fonts/dejavu/DejaVuSans.ttf',
                '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',
            ];

        foreach ($candidates as $path) {
            if (is_file($path)) {
                return $path;
            }
        }

        return null;
    }

    private function drawText($img, string $text, int $x, int $y, int $size, int $color, ?string $font): void
    {
        if ($font !== null && function_exists('imagettftext')) {
            imagettftext($img, $size, 0, $x, $y, $color, $font, $text);

            return;
        }

        $ascii = iconv('UTF-8', 'ASCII//TRANSLIT//IGNORE', $text) ?: $text;
        imagestring($img, 5, $x, max(0, $y - 14), $ascii, $color);
    }

    private function truncate(string $value, int $maxChars): string
    {
        if (mb_strlen($value) <= $maxChars) {
            return $value;
        }

        return mb_substr($value, 0, $maxChars - 1).'…';
    }
}
