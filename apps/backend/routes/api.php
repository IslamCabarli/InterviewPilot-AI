<?php

use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\BillingController;
use App\Http\Controllers\Api\ContactController;
use App\Http\Controllers\Api\CvController;
use App\Http\Controllers\Api\DashboardController;
use App\Http\Controllers\Api\GamificationController;
use App\Http\Controllers\Api\GoogleAuthController;
use App\Http\Controllers\Api\InterviewController;
use App\Http\Controllers\Api\SharedReportController;
use App\Http\Controllers\Api\SpeechController;
use Illuminate\Support\Facades\Broadcast;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| Authentication Routes
|--------------------------------------------------------------------------
*/

Route::prefix('auth')->group(function () {
    Route::get('/providers', [GoogleAuthController::class, 'providers']);
    Route::get('/google/redirect', [GoogleAuthController::class, 'redirect'])
        ->middleware(['web', 'throttle:20,1']);
    Route::get('/google/callback', [GoogleAuthController::class, 'callback'])
        ->middleware(['web', 'throttle:20,1']);

    Route::post('/register', [AuthController::class, 'register'])->middleware('throttle:auth-register');
    Route::post('/login', [AuthController::class, 'login'])->middleware('throttle:auth-login');
    Route::post('/forgot-password', [AuthController::class, 'forgotPassword'])->middleware('throttle:password-reset');
    Route::post('/reset-password', [AuthController::class, 'resetPassword'])->middleware('throttle:password-reset');
    Route::get('/email/verify/{id}/{hash}', [AuthController::class, 'verifyEmail'])
        ->middleware(['signed', 'throttle:6,1'])
        ->name('verification.verify');

    Route::middleware('auth:sanctum')->group(function () {
        Route::post('/logout', [AuthController::class, 'logout']);
        Route::post('/logout-all', [AuthController::class, 'logoutAll']);
        Route::get('/me', [AuthController::class, 'me']);
        Route::post('/email/verification-notification', [AuthController::class, 'resendVerification'])
            ->middleware('throttle:email-verification');
        Route::delete('/account', [AuthController::class, 'destroyAccount'])
            ->middleware('throttle:5,60');
    });
});

Route::middleware('auth:sanctum')->group(function () {
    Broadcast::routes();
});
/*
|--------------------------------------------------------------------------
| Interview Routes
|--------------------------------------------------------------------------
*/

Route::middleware('auth:sanctum')
    ->prefix('interviews')
    ->group(function () {
        Route::post('/', [InterviewController::class, 'start'])->middleware('throttle:interview-start');
        Route::get('/active', [InterviewController::class, 'active']);
        Route::get('/{interview}', [InterviewController::class, 'show']);
        Route::post('/{interview}/answer', [InterviewController::class, 'answer'])->middleware('throttle:interview-answer');
        Route::post('/{interview}/resume', [InterviewController::class, 'resume'])->middleware('throttle:interview-answer');
        Route::post('/{interview}/complete', [InterviewController::class, 'complete'])->middleware('throttle:interview-complete');
        Route::get('/{interview}/report', [InterviewController::class, 'report']);
        Route::post('/{interview}/share', [SharedReportController::class, 'enable'])->middleware('throttle:20,1');
        Route::delete('/{interview}/share', [SharedReportController::class, 'disable'])->middleware('throttle:20,1');
    });

Route::prefix('public/reports')
    ->middleware('throttle:60,1')
    ->group(function () {
        Route::get('/{token}', [SharedReportController::class, 'show']);
        Route::get('/{token}/og.png', [SharedReportController::class, 'ogImage']);
    });

Route::post('/public/contact', [ContactController::class, 'submit'])
    ->middleware('throttle:5,10');

/*
|--------------------------------------------------------------------------
| Dashboard Routes
|--------------------------------------------------------------------------
*/

Route::middleware('auth:sanctum')->group(function () {
    Route::get('/dashboard/stats', [DashboardController::class, 'stats']);
    Route::get('/gamification/stats', [GamificationController::class, 'stats']);
    Route::get('/dashboard/recent-interviews', [DashboardController::class, 'recentInterviews']);

    Route::prefix('cv')->group(function () {
        Route::post('/upload', [CvController::class, 'upload'])->middleware('throttle:cv-upload');
        Route::get('/status', [CvController::class, 'status']);
        Route::delete('/', [CvController::class, 'destroy']);
    });
});

/*
|--------------------------------------------------------------------------
| Speech Routes
|--------------------------------------------------------------------------
*/

Route::middleware(['auth:sanctum', 'throttle:speech'])
    ->prefix('speech')
    ->group(function () {
        Route::post('/transcribe', [SpeechController::class, 'transcribe']);
        Route::post('/synthesize', [SpeechController::class, 'synthesize']);
    });

/*
|--------------------------------------------------------------------------
| Billing Routes
|--------------------------------------------------------------------------
*/

Route::middleware('auth:sanctum')
    ->prefix('billing')
    ->group(function () {
        Route::get('/status', [BillingController::class, 'status']);
    });

/*
|--------------------------------------------------------------------------
| Admin Routes
|--------------------------------------------------------------------------
*/

Route::middleware(['auth:sanctum', 'role:admin'])
    ->prefix('admin')
    ->group(function () {
        Route::get('/ping', function () {
            return response()->json([
                'message' => 'Salam, admin!',
            ]);
        });
    });
