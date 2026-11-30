<?php

use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\CvController;
use App\Http\Controllers\Api\DashboardController;
use App\Http\Controllers\Api\GamificationController;
use App\Http\Controllers\Api\InterviewController;
use App\Http\Controllers\Api\SpeechController;
use Illuminate\Support\Facades\Broadcast;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\BillingController;
use App\Http\Controllers\Api\PolarWebhookController;

/*
|--------------------------------------------------------------------------
| Authentication Routes
|--------------------------------------------------------------------------
*/

Route::prefix('auth')->group(function () {
    Route::post('/register', [AuthController::class, 'register'])->middleware('throttle:5,1');
    Route::post('/login', [AuthController::class, 'login'])->middleware('throttle:5,1');

    Route::middleware('auth:sanctum')->group(function () {
        Route::post('/logout', [AuthController::class, 'logout']);
        Route::get('/me', [AuthController::class, 'me']);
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
        Route::post('/', [InterviewController::class, 'start'])->middleware('throttle:10,60');
        Route::get('/active', [InterviewController::class, 'active']);
        Route::get('/{interview}', [InterviewController::class, 'show']);
        Route::post('/{interview}/answer', [InterviewController::class, 'answer'])->middleware('throttle:30,10');
        Route::post('/{interview}/complete', [InterviewController::class, 'complete']);
        Route::get('/{interview}/report', [InterviewController::class, 'report']);
    });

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
        Route::post('/upload', [CvController::class, 'upload']);
        Route::get('/status', [CvController::class, 'status']);
        Route::delete('/', [CvController::class, 'destroy']);
    });
});

/*
|--------------------------------------------------------------------------
| Speech Routes
|--------------------------------------------------------------------------
*/

Route::middleware('auth:sanctum')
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

// Autentifikasiya YOXDUR: Polar çağırır, imza controller-də yoxlanılır
Route::post('/webhooks/polar', PolarWebhookController::class);

Route::middleware('auth:sanctum')
    ->prefix('billing')
    ->group(function () {
        Route::get('/status', [BillingController::class, 'status']);
        Route::post('/checkout', [BillingController::class, 'checkout'])->middleware('throttle:10,1');
        Route::post('/portal', [BillingController::class, 'portal'])->middleware('throttle:10,1');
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
