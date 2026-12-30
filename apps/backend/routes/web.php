<?php

use App\Http\Controllers\Api\SharedReportController;
use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return view('welcome');
});

Route::get('/og/share/{token}.png', [SharedReportController::class, 'ogImage'])
    ->middleware('throttle:60,1');

Route::get('/share/{token}', [SharedReportController::class, 'crawlerPage'])
    ->middleware('throttle:60,1');
