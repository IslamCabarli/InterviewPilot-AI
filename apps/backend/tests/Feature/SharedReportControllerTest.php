<?php

namespace Tests\Feature;

use App\Models\Interview;
use App\Models\Report;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class SharedReportControllerTest extends TestCase
{
    use RefreshDatabase;

    private function createCompletedInterviewWithReport(User $user): array
    {
        $interview = Interview::create([
            'user_id' => $user->id,
            'type' => 'backend',
            'difficulty' => 'senior',
            'language' => 'az',
            'status' => 'completed',
            'overall_score' => 88,
            'score_breakdown' => [
                'technical' => 23,
                'communication' => 18,
                'confidence' => 13,
                'problem_solving' => 18,
                'best_practices' => 16,
            ],
            'started_at' => now()->subMinutes(20),
            'completed_at' => now(),
        ]);

        $report = Report::create([
            'interview_id' => $interview->id,
            'summary' => 'Sistem arxitekturası və verilənlər bazası optimallaşdırması üzrə yüksək nəticə.',
            'strong_points' => ['SQL indeksasiya', 'Clean Architecture'],
            'weak_points' => ['Distributed tracing'],
            'recommended_topics' => ['OpenTelemetry', 'Event Sourcing'],
        ]);

        return [$interview, $report];
    }

    public function test_owner_can_enable_and_revoke_public_report_sharing(): void
    {
        $user = User::factory()->create(['name' => 'Islam Cabarli']);
        [$interview] = $this->createCompletedInterviewWithReport($user);

        $enableResponse = $this->actingAs($user)
            ->postJson("/api/interviews/{$interview->id}/share")
            ->assertOk()
            ->assertJsonStructure(['share_token', 'share_url', 'og_image_url', 'shared_at']);

        $token = $enableResponse->json('share_token');
        $this->assertNotEmpty($token);

        // Public JSON endpoint works without auth and hides private fields like email & weak_points
        $this->getJson("/api/public/reports/{$token}")
            ->assertOk()
            ->assertJsonPath('candidate_name', 'Islam Cabarli')
            ->assertJsonPath('interview.overall_score', 88)
            ->assertJsonMissingPath('interview.user.email');

        // Dynamic OG PNG card returns a valid 1200x630 PNG image
        $ogResponse = $this->get("/og/share/{$token}.png")
            ->assertOk()
            ->assertHeader('Content-Type', 'image/png');

        $imageSize = getimagesizefromstring($ogResponse->getContent());
        $this->assertNotFalse($imageSize);
        $this->assertSame(1200, $imageSize[0]);
        $this->assertSame(630, $imageSize[1]);

        // Social crawler HTML endpoint returns Open Graph meta tags
        $this->get("/share/{$token}")
            ->assertOk()
            ->assertSee('property="og:image"', false)
            ->assertSee("/og/share/{$token}.png", false)
            ->assertSee('88/100', false);

        // Revoking disables public access
        $this->actingAs($user)
            ->deleteJson("/api/interviews/{$interview->id}/share")
            ->assertOk()
            ->assertJsonPath('shared', false);

        $this->getJson("/api/public/reports/{$token}")->assertNotFound();
    }

    public function test_non_owner_cannot_share_another_users_report(): void
    {
        $owner = User::factory()->create();
        $intruder = User::factory()->create();
        [$interview] = $this->createCompletedInterviewWithReport($owner);

        $this->actingAs($intruder)
            ->postJson("/api/interviews/{$interview->id}/share")
            ->assertForbidden();
    }
}
