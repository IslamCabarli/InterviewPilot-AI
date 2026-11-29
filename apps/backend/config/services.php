<?php

return [

    /*
    |--------------------------------------------------------------------------
    | Third Party Services
    |--------------------------------------------------------------------------
    |
    | This file is for storing the credentials for third party services such
    | as Mailgun, Postmark, AWS and more. This file provides the de facto
    | location for this type of information, allowing packages to have
    | a conventional file to locate the various service credentials.
    |
    */

    'postmark' => [
        'key' => env('POSTMARK_API_KEY'),
    ],

    'resend' => [
        'key' => env('RESEND_API_KEY'),
    ],

    'ses' => [
        'key' => env('AWS_ACCESS_KEY_ID'),
        'secret' => env('AWS_SECRET_ACCESS_KEY'),
        'region' => env('AWS_DEFAULT_REGION', 'us-east-1'),
    ],

    'slack' => [
        'notifications' => [
            'bot_user_oauth_token' => env('SLACK_BOT_USER_OAUTH_TOKEN'),
            'channel' => env('SLACK_BOT_USER_DEFAULT_CHANNEL'),
        ],
    ],

    'ollama' => [
        'url' => env('OLLAMA_URL', 'http://localhost:11434'),
        'model' => env('OLLAMA_MODEL', 'llama3.1:8b'),
        'timeout' => env('OLLAMA_TIMEOUT', 60),
        'num_ctx' => env('OLLAMA_NUM_CTX', 4096),
        'num_predict' => env('OLLAMA_NUM_PREDICT', 300),
        'num_predict_json' => env('OLLAMA_NUM_PREDICT_JSON', 800),
        'keep_alive' => env('OLLAMA_KEEP_ALIVE', '30m'),
    ],

    'whisper' => [
        'url' => env('WHISPER_URL', 'http://localhost:8001'),
    ],

    'piper' => [
        'url' => env('PIPER_URL', 'http://localhost:8002'),
    ],

    'ai_provider' => env('AI_PROVIDER', 'ollama'),
    'stt_provider' => env('STT_PROVIDER', 'whisper'),
    'tts_provider' => env('TTS_PROVIDER', 'piper'),

    'polar' => [
        'access_token' => env('POLAR_ACCESS_TOKEN'),
        'webhook_secret' => env('POLAR_WEBHOOK_SECRET'),
        'environment' => env('POLAR_ENVIRONMENT', 'sandbox'),
    ],
];
