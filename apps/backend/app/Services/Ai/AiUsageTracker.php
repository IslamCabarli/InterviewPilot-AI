<?php

namespace App\Services\Ai;

use App\Models\AiUsageLog;
use App\Models\User;
use Illuminate\Support\Facades\Log;

class AiUsageTracker
{
    /**
     * İstifadəçi üçün gündəlik token limitini qaytarır (admin üçün limitsiz = null).
     */
    public function dailyLimitFor(User $user): ?int
    {
        if ($user->hasRole('admin')) {
            return null;
        }

        if ($user->planKey() === 'pro') {
            return (int) config('services.ai_guard.daily_token_limit_pro', 250_000);
        }

        return (int) config('services.ai_guard.daily_token_limit_free', 50_000);
    }

    public function usedToday(User $user): int
    {
        return (int) AiUsageLog::where('user_id', $user->id)
            ->where('created_at', '>=', now()->startOfDay())
            ->sum('total_tokens');
    }

    public function hasExceededDailyLimit(User $user): bool
    {
        $limit = $this->dailyLimitFor($user);
        if ($limit === null || $limit <= 0) {
            return false;
        }

        return $this->usedToday($user) >= $limit;
    }

    /**
     * @param  array{prompt_tokens?: int, completion_tokens?: int, total_tokens?: int, model?: string, provider?: string}|null  $usage
     */
    public function record(
        User $user,
        ?int $interviewId,
        string $operation,
        ?array $usage,
        ?string $fallbackInput = null,
        ?string $fallbackOutput = null,
    ): void {
        try {
            $promptTokens = (int) ($usage['prompt_tokens'] ?? 0);
            $completionTokens = (int) ($usage['completion_tokens'] ?? 0);
            $totalTokens = (int) ($usage['total_tokens'] ?? 0);

            if ($totalTokens === 0 && ($fallbackInput !== null || $fallbackOutput !== null)) {
                $promptTokens = $promptTokens ?: $this->estimateTokens((string) $fallbackInput);
                $completionTokens = $completionTokens ?: $this->estimateTokens((string) $fallbackOutput);
                $totalTokens = $promptTokens + $completionTokens;
            } elseif ($totalTokens === 0) {
                $totalTokens = $promptTokens + $completionTokens;
            }

            if ($totalTokens <= 0) {
                return;
            }

            AiUsageLog::create([
                'user_id' => $user->id,
                'interview_id' => $interviewId,
                'provider' => (string) ($usage['provider'] ?? config('services.ai_provider', 'gemini')),
                'model' => (string) ($usage['model'] ?? config('services.gemini.model', '')),
                'operation' => $operation,
                'prompt_tokens' => $promptTokens,
                'completion_tokens' => $completionTokens,
                'total_tokens' => $totalTokens,
                'created_at' => now(),
            ]);
        } catch (\Throwable $e) {
            Log::warning('AI usage log yazılarkən xəta', [
                'user_id' => $user->id,
                'operation' => $operation,
                'error' => $e->getMessage(),
            ]);
        }
    }

    private function estimateTokens(string $text): int
    {
        $len = mb_strlen(trim($text));
        if ($len === 0) {
            return 0;
        }

        return max(1, (int) ceil($len / 4));
    }
}
