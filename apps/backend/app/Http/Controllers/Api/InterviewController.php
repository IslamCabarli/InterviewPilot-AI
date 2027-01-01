<?php

namespace App\Http\Controllers\Api;

use App\Events\AiResponseChunk;
use App\Http\Controllers\Controller;
use App\Models\Answer;
use App\Models\Interview;
use App\Models\Question;
use App\Services\Ai\AiProviderInterface;
use App\Services\Ai\AiUsageTracker;
use App\Services\Ai\ConversationBuilder;
use App\Services\Ai\InterviewEvaluator;
use App\Services\Ai\InterviewPromptBuilder;
use App\Services\Billing\PlanGate;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\DB;
use OpenApi\Attributes as OA;

class InterviewController extends Controller
{
    private const BROADCAST_INTERVAL = 0.08;

    public function __construct(
        private readonly AiProviderInterface $aiProvider,
        private readonly InterviewPromptBuilder $promptBuilder,
        private readonly ConversationBuilder $conversationBuilder,
        private readonly InterviewEvaluator $evaluator,
        private readonly AiUsageTracker $usageTracker,
    ) {}

    #[OA\Post(
        path: '/interviews',
        summary: 'Start new interview',
        tags: ['Interviews'],
        security: [['bearerAuth' => []]],
        requestBody: new OA\RequestBody(
            required: true,
            content: new OA\JsonContent(
                required: ['type', 'difficulty'],
                properties: [
                    new OA\Property(property: 'type', type: 'string', example: 'backend'),
                    new OA\Property(property: 'difficulty', type: 'string', example: 'medium'),
                ]
            )
        ),
        responses: [
            new OA\Response(response: 201, description: 'The interview has started; the first question is being relayed.'),
        ]
    )]
    public function start(Request $request)
    {
        $validated = $request->validate([
            'type' => ['required', 'string', 'in:backend,frontend,fullstack,devops,system-design,hr'],
            'difficulty' => ['required', 'string', 'in:easy,medium,hard,senior'],
            'language' => ['sometimes', 'string', 'in:az,en,ru'],
            'use_cv' => ['boolean'],
        ]);

        $user = $request->user();
        $lock = Cache::lock("user:{$user->id}:interview:start", 90);

        if (! $lock->get()) {
            return response()->json([
                'message' => 'Yeni müsahibə artıq başladılır. Zəhmət olmasa bir neçə saniyə gözləyin.',
                'code' => 'interview_start_in_progress',
            ], 409);
        }

        try {
            $gate = app(PlanGate::class);

            if (! $gate->canStartInterview($user)) {
                return response()->json([
                    'message' => 'Bu dövr üçün müsahibə limitinə çatdın. Planını yüksəlt.',
                    'code' => 'plan_limit_reached',
                ], 402);
            }

            if (($validated['use_cv'] ?? false) && ! $gate->allows($user, 'cv')) {
                return response()->json([
                    'message' => 'CV-yə əsaslanan müsahibə Pro plana daxildir.',
                    'code' => 'plan_feature_unavailable',
                ], 403);
            }

            if ($this->usageTracker->hasExceededDailyLimit($user)) {
                return response()->json([
                    'message' => 'Gündəlik AI istifadə limitinə çatdınız. Sabah yenidən davam edə bilərsiniz.',
                    'code' => 'daily_token_limit_reached',
                ], 429);
            }

            $existingActive = $user->interviews()
                ->where('status', 'in_progress')
                ->withCount('questions')
                ->latest('id')
                ->first();

            if ($existingActive) {
                if ($existingActive->questions_count > 0) {
                    return response()->json([
                        'message' => 'Artıq aktiv müsahibəniz var. Əvvəlcə onu tamamlayın.',
                        'code' => 'active_interview_exists',
                        'interview_id' => $existingActive->id,
                    ], 409);
                }

                $existingActive->delete();
            }

            ignore_user_abort(true);

            $useCv = (bool) ($validated['use_cv'] ?? false);
            $language = (string) ($validated['language'] ?? 'en');
            $cvText = $useCv ? $user->cv_text : null;
            $systemPrompt = $this->promptBuilder->build($validated['type'], $validated['difficulty'], $cvText, $language);

            $aiResponse = $this->aiProvider->chat($systemPrompt, [
                ['role' => 'user', 'content' => 'Start the interview.'],
            ]);
            $startUsage = method_exists($this->aiProvider, 'getLastUsage')
                ? $this->aiProvider->getLastUsage()
                : null;

            [$interview, $question] = DB::transaction(function () use ($user, $validated, $useCv, $language, $aiResponse): array {
                $interview = Interview::create([
                    'user_id' => $user->id,
                    'type' => $validated['type'],
                    'difficulty' => $validated['difficulty'],
                    'language' => $language,
                    'use_cv' => $useCv,
                    'status' => 'in_progress',
                    'started_at' => now(),
                ]);

                $question = Question::create([
                    'interview_id' => $interview->id,
                    'content' => $aiResponse,
                    'order' => 1,
                ]);

                return [$interview, $question];
            });

            $this->usageTracker->record(
                $user,
                $interview->id,
                'start',
                $startUsage,
                $systemPrompt,
                $aiResponse,
            );

            return response()->json([
                'interview' => $interview,
                'question' => $question,
            ], 201);
        } finally {
            $lock->release();
        }
    }

    #[OA\Post(
        path: '/interviews/{interview}/answer',
        summary: 'Cavab göndər və növbəti sualı al',
        tags: ['Interviews'],
        security: [['bearerAuth' => []]],
        parameters: [
            new OA\Parameter(name: 'interview', in: 'path', required: true, schema: new OA\Schema(type: 'integer')),
        ],
        requestBody: new OA\RequestBody(
            required: true,
            content: new OA\JsonContent(
                required: ['question_id', 'content'],
                properties: [
                    new OA\Property(property: 'question_id', type: 'integer', example: 1),
                    new OA\Property(property: 'content', type: 'string', example: 'Mənim cavabım budur...'),
                ]
            )
        ),
        responses: [
            new OA\Response(response: 200, description: 'Cavab qeydə alındı, növbəti sual qaytarıldı'),
        ]
    )]
    public function answer(Request $request, Interview $interview)
    {
        $this->authorizeInterview($request, $interview);

        if ($this->usageTracker->hasExceededDailyLimit($request->user())) {
            return response()->json([
                'message' => 'Gündəlik AI istifadə limitinə çatdınız. Sabah yenidən davam edə bilərsiniz.',
                'code' => 'daily_token_limit_reached',
            ], 429);
        }

        $maxAnswerChars = (int) config('services.interview.max_answer_chars', 10_000);
        $maxQuestions = (int) config('services.interview.max_questions', 20);
        $maxTranscriptChars = (int) config('services.interview.max_transcript_chars', 80_000);

        $validated = $request->validate([
            'question_id' => ['required', 'exists:questions,id'],
            'content' => ['required', 'string', "max:{$maxAnswerChars}"],
        ]);

        ignore_user_abort(true);

        return Cache::lock("interview:{$interview->id}:mutate", 120)->block(120, function () use ($interview, $validated, $maxQuestions, $maxTranscriptChars) {
            $interview->refresh();

            if (! $interview->isActive()) {
                return response()->json([
                    'message' => 'Bu müsahibə artıq tamamlanıb.',
                    'code' => 'interview_not_active',
                ], 422);
            }

            $question = Question::where('interview_id', $interview->id)
                ->findOrFail($validated['question_id']);

            if ($question->answer()->exists()) {
                return response()->json([
                    'message' => 'Bu suala artıq cavab verilib.',
                    'code' => 'question_already_answered',
                ], 422);
            }

            $currentQuestionCount = $interview->questionCount();
            if ($currentQuestionCount >= $maxQuestions) {
                return response()->json([
                    'message' => 'Müsahibə üçün maksimum sual limitinə çatıldı. Zəhmət olmasa müsahibəni tamamlayın.',
                    'code' => 'max_questions_reached',
                ], 422);
            }

            $existingTranscriptSize = $interview->questions()
                ->with('answer')
                ->get()
                ->reduce(
                    static fn (int $carry, Question $q): int => $carry + mb_strlen($q->content) + mb_strlen($q->answer?->content ?? ''),
                    0
                );

            if ($existingTranscriptSize + mb_strlen($validated['content']) > $maxTranscriptChars) {
                return response()->json([
                    'message' => 'Müsahibə mətni maksimum ölçü limitinə çatdı. Zəhmət olmasa müsahibəni tamamlayın.',
                    'code' => 'transcript_limit_reached',
                ], 422);
            }

            DB::transaction(static function () use ($question, $validated): void {
                Answer::create([
                    'question_id' => $question->id,
                    'content' => $validated['content'],
                ]);
            });

            $nextQuestion = $this->generateNextQuestionUnlocked($interview, 'answer');

            return response()->json([
                'question' => $nextQuestion,
            ]);
        });
    }

    public function resume(Request $request, Interview $interview)
    {
        $this->authorizeInterview($request, $interview);

        if ($this->usageTracker->hasExceededDailyLimit($request->user())) {
            return response()->json([
                'message' => 'Gündəlik AI istifadə limitinə çatdınız. Sabah yenidən davam edə bilərsiniz.',
                'code' => 'daily_token_limit_reached',
            ], 429);
        }

        ignore_user_abort(true);

        return Cache::lock("interview:{$interview->id}:mutate", 120)->block(120, function () use ($interview) {
            $interview->refresh();

            if (! $interview->isActive()) {
                return response()->json([
                    'message' => 'Bu müsahibə artıq tamamlanıb.',
                    'code' => 'interview_not_active',
                ], 422);
            }

            $nextQuestion = $this->generateNextQuestionUnlocked($interview, 'resume');

            return response()->json([
                'question' => $nextQuestion,
            ]);
        });
    }

    private function generateNextQuestionUnlocked(Interview $interview, string $operation = 'answer'): Question
    {
        $latest = $interview->questions()->with('answer')->orderByDesc('order')->first();

        // Əgər cavablanmamış sual artıq yaranıbsa (məs. paralel sorğu bitibsə), təkrar AI çağırışı etmə
        if ($latest && $latest->answer === null) {
            return $latest;
        }

        $nextOrder = ($latest?->order ?? 0) + 1;
        $cvText = $interview->use_cv ? $interview->user->cv_text : null;
        $systemPrompt = $this->promptBuilder->build($interview->type, $interview->difficulty, $cvText, $interview->language ?? 'en');
        $conversation = $this->conversationBuilder->build($interview);

        $fullResponse = '';
        $buffer = '';
        $lastFlush = 0.0;

        $this->aiProvider->streamResponse($systemPrompt, $conversation, function ($chunk) use (&$fullResponse, &$buffer, &$lastFlush, $interview) {
            $fullResponse .= $chunk;
            $buffer .= $chunk;

            $now = microtime(true);
            if ($now - $lastFlush >= self::BROADCAST_INTERVAL) {
                broadcast(new AiResponseChunk($interview->id, $buffer));
                $buffer = '';
                $lastFlush = $now;
            }
        });

        if ($buffer !== '') {
            broadcast(new AiResponseChunk($interview->id, $buffer));
        }

        $trimmedResponse = trim($fullResponse);
        if ($trimmedResponse === '') {
            abort(503, 'AI cavab yarada bilmədi. Zəhmət olmasa yenidən cəhd edin.');
        }

        $usage = method_exists($this->aiProvider, 'getLastUsage')
            ? $this->aiProvider->getLastUsage()
            : null;
        if ($interview->user) {
            $this->usageTracker->record(
                $interview->user,
                $interview->id,
                $operation,
                $usage,
                $systemPrompt,
                $trimmedResponse,
            );
        }

        $question = Question::create([
            'interview_id' => $interview->id,
            'content' => $trimmedResponse,
            'order' => $nextOrder,
        ]);

        broadcast(new AiResponseChunk($interview->id, '', done: true));

        return $question;
    }

    #[OA\Post(
        path: '/interviews/{interview}/complete',
        summary: 'Müsahibəni tamamla',
        tags: ['Interviews'],
        security: [['bearerAuth' => []]],
        parameters: [
            new OA\Parameter(name: 'interview', in: 'path', required: true, schema: new OA\Schema(type: 'integer')),
        ],
        responses: [
            new OA\Response(response: 200, description: 'Müsahibə tamamlandı'),
        ]
    )]
    public function complete(Request $request, Interview $interview)
    {
        $this->authorizeInterview($request, $interview);

        return Cache::lock("interview:{$interview->id}:mutate", 120)->block(120, function () use ($interview) {
            $interview->refresh();

            // Artıq tamamlanıbsa və hesabat varsa, AI çağırışını təkrarlamadan mövcud hesabatı qaytar
            if ($interview->status === 'completed' && $interview->report()->exists()) {
                return response()->json([
                    'interview' => $interview,
                    'report' => $interview->report,
                ]);
            }

            $interview->update([
                'status' => 'completed',
                'completed_at' => now(),
            ]);
            $report = $this->evaluator->evaluate($interview);

            return response()->json([
                'interview' => $interview->fresh(),
                'report' => $report,
            ]);
        });
    }

    #[OA\Get(
        path: '/interviews/{interview}',
        summary: 'Müsahibə detallarını al (bütün sual-cavablarla)',
        tags: ['Interviews'],
        security: [['bearerAuth' => []]],
        parameters: [
            new OA\Parameter(name: 'interview', in: 'path', required: true, schema: new OA\Schema(type: 'integer')),
        ],
        responses: [
            new OA\Response(response: 200, description: 'Müsahibə detalları'),
        ]
    )]
    public function show(Request $request, Interview $interview)
    {
        $this->authorizeInterview($request, $interview);

        $interview->load('questions.answer');

        return response()->json(['interview' => $interview]);
    }

    private function authorizeInterview(Request $request, Interview $interview): void
    {
        abort_if($interview->user_id !== $request->user()->id, 403, 'Bu müsahibəyə icazən yoxdur.');
    }

    #[OA\Get(
        path: '/interviews/{interview}/report',
        summary: 'Müsahibənin hesabatını al',
        tags: ['Interviews'],
        security: [['bearerAuth' => []]],
        parameters: [
            new OA\Parameter(name: 'interview', in: 'path', required: true, schema: new OA\Schema(type: 'integer')),
        ],
        responses: [
            new OA\Response(response: 200, description: 'Hesabat'),
        ]
    )]
    public function report(Request $request, Interview $interview)
    {
        $this->authorizeInterview($request, $interview);

        $interview->load('report');

        if (! $interview->report) {
            abort(404, 'Bu müsahibə üçün hesabat hələ hazır deyil.');
        }

        return response()->json([
            'interview' => $interview,
            'report' => $interview->report,
        ]);
    }

    #[OA\Get(
        path: '/interviews/active',
        summary: 'Davam edən (bitirilməmiş) müsahibəni tap',
        tags: ['Interviews'],
        security: [['bearerAuth' => []]],
        responses: [
            new OA\Response(response: 200, description: 'Aktiv müsahibə (varsa)'),
        ]
    )]
    public function active(Request $request)
    {
        $interview = Interview::where('user_id', $request->user()->id)
            ->where('status', 'in_progress')
            ->with('questions.answer')
            ->latest()
            ->first();

        return response()->json(['interview' => $interview]);
    }
}
