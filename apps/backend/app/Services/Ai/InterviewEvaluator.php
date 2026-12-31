<?php

namespace App\Services\Ai;

use App\Models\Interview;
use App\Models\Report;
use Illuminate\Support\Facades\Log;

class InterviewEvaluator
{
    public function __construct(
        private readonly AiProviderInterface $aiProvider,
        private readonly EvaluationPromptBuilder $promptBuilder,
        private readonly AiUsageTracker $usageTracker,
    ) {}

    public function evaluate(Interview $interview): Report
    {
        [$systemPrompt, $transcript] = $this->promptBuilder->build($interview);

        $rawResponse = $this->aiProvider->chat($systemPrompt, [
            ['role' => 'user', 'content' => $transcript],
        ], json: true);

        $usage = method_exists($this->aiProvider, 'getLastUsage')
            ? $this->aiProvider->getLastUsage()
            : null;
        if ($interview->user) {
            $this->usageTracker->record(
                $interview->user,
                $interview->id,
                'evaluate',
                $usage,
                $systemPrompt.$transcript,
                $rawResponse,
            );
        }

        $data = $this->parseJson($rawResponse);
        $overallScore = isset($data['overall_score']) && is_numeric($data['overall_score'])
            ? max(0, min(100, (int) round((float) $data['overall_score'])))
            : null;
        $scoreBreakdown = $this->sanitizeScoreBreakdown($data['score_breakdown'] ?? null);

        $interview->update([
            'overall_score' => $overallScore,
            'score_breakdown' => $scoreBreakdown,
        ]);

        return Report::updateOrCreate(
            ['interview_id' => $interview->id],
            [
                'summary' => is_string($data['summary'] ?? null) ? $data['summary'] : 'Qiymətləndirmə tam alınmadı.',
                'weak_points' => is_array($data['weak_points'] ?? null) ? array_values($data['weak_points']) : [],
                'strong_points' => is_array($data['strong_points'] ?? null) ? array_values($data['strong_points']) : [],
                'recommended_topics' => is_array($data['recommended_topics'] ?? null) ? array_values($data['recommended_topics']) : [],
                'question_feedback' => is_array($data['question_feedback'] ?? null) ? $data['question_feedback'] : [],
            ]
        );
    }

    /**
     * @return array<string, int>|null
     */
    private function sanitizeScoreBreakdown(mixed $raw): ?array
    {
        if (! is_array($raw)) {
            return null;
        }

        $limits = [
            'technical' => 25,
            'communication' => 20,
            'confidence' => 15,
            'problem_solving' => 20,
            'best_practices' => 20,
        ];

        $clean = [];
        foreach ($limits as $key => $max) {
            if (isset($raw[$key]) && is_numeric($raw[$key])) {
                $clean[$key] = max(0, min($max, (int) round((float) $raw[$key])));
            }
        }

        return $clean !== [] ? $clean : null;
    }

    /**
     * AI bəzən JSON-un ətrafına markdown code fence və ya izah mətni əlavə edir.
     * Bu, yalnız {...} hissəsini çıxarıb parse etməyə çalışır.
     */
    private function parseJson(string $raw): array
    {
        $cleaned = trim($raw);
        $cleaned = preg_replace('/^```json\s*|\s*```$/m', '', $cleaned);

        $start = strpos($cleaned, '{');
        $end = strrpos($cleaned, '}');

        if ($start === false || $end === false) {
            Log::warning('AI evaluation JSON tapılmadı', ['raw' => $raw]);

            return [];
        }

        $jsonString = substr($cleaned, $start, $end - $start + 1);
        $decoded = json_decode($jsonString, true);

        if (json_last_error() !== JSON_ERROR_NONE) {
            Log::warning('AI evaluation JSON parse xətası', ['raw' => $raw, 'error' => json_last_error_msg()]);

            return [];
        }

        return $decoded;
    }
}
