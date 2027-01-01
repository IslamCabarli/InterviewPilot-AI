<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Mail\Message;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;
use Throwable;

class ContactController extends Controller
{
    private const CATEGORY_LABELS = [
        'bug' => 'Bug / Problem',
        'feedback' => 'İrad / Rəy (Feedback)',
        'billing' => 'Ödəniş / Pro Plan',
        'feature' => 'Yeni funksiya təklifi',
        'other' => 'Digər',
    ];

    public function submit(Request $request): JsonResponse
    {
        // Honeypot field: bots filling hidden "website" field get a silent 200 without sending email
        if (filled($request->input('website'))) {
            return response()->json([
                'message' => 'Mesajınız qəbul edildi.',
            ]);
        }

        $validated = $request->validate([
            'name' => ['required', 'string', 'min:2', 'max:120'],
            'email' => ['required', 'email', 'max:255'],
            'category' => ['required', 'string', 'in:bug,feedback,billing,feature,other'],
            'subject' => ['required', 'string', 'min:3', 'max:160'],
            'message' => ['required', 'string', 'min:10', 'max:3000'],
            'page_url' => ['nullable', 'string', 'max:300'],
        ]);

        $toAddress = trim((string) config('mail.contact_to', 'aipilotinterview@gmail.com'));
        if ($toAddress === '') {
            $toAddress = 'aipilotinterview@gmail.com';
        }

        $categoryLabel = self::CATEGORY_LABELS[$validated['category']] ?? $validated['category'];
        $cleanName = trim(preg_replace('/[\r\n]+/', ' ', $validated['name']) ?? $validated['name']);
        $cleanSubject = trim(preg_replace('/[\r\n]+/', ' ', $validated['subject']) ?? $validated['subject']);
        $cleanEmail = strtolower(trim($validated['email']));
        $pageUrl = trim((string) ($validated['page_url'] ?? ''));

        $lines = [
            'InterviewPilot AI — Yeni Əlaqə / İrad Mesajı',
            str_repeat('=', 48),
            "Ad: {$cleanName}",
            "E-poçt: {$cleanEmail}",
            "Kateqoriya: {$categoryLabel}",
            "Mövzu: {$cleanSubject}",
        ];

        if ($pageUrl !== '') {
            $lines[] = "Səhifə: {$pageUrl}";
        }

        $user = $request->user('sanctum');
        if ($user) {
            $lines[] = "İstifadəçi ID: {$user->id} ({$user->email})";
        }

        $lines[] = 'IP: '.($request->ip() ?? 'unknown');
        $lines[] = 'Tarix (UTC): '.now()->toIso8601String();
        $lines[] = str_repeat('-', 48);
        $lines[] = trim($validated['message']);

        $body = implode("\n", $lines);
        $mailSubject = "[InterviewPilot AI · {$categoryLabel}] {$cleanSubject}";

        try {
            Mail::raw($body, function (Message $mail) use ($toAddress, $cleanEmail, $cleanName, $mailSubject): void {
                $mail->to($toAddress)
                    ->replyTo($cleanEmail, $cleanName)
                    ->subject($mailSubject);
            });
        } catch (Throwable $e) {
            Log::error('Contact form email failed', [
                'to' => $toAddress,
                'from_email' => $cleanEmail,
                'category' => $validated['category'],
                'error' => $e->getMessage(),
            ]);

            return response()->json([
                'message' => 'Mesaj göndərilərkən müvəqqəti xəta baş verdi. Zəhmət olmasa birbaşa aipilotinterview@gmail.com ünvanına yazın.',
            ], 503);
        }

        Log::info('Contact form submitted', [
            'category' => $validated['category'],
            'from_email' => $cleanEmail,
            'ip' => $request->ip(),
        ]);

        return response()->json([
            'message' => 'Mesajınız uğurla göndərildi. Ən qısa zamanda cavab verəcəyik.',
        ]);
    }
}
