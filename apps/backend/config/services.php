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

    'gemini' => [
        'api_key' => env('GEMINI_API_KEY', ''),
        'model' => env('GEMINI_MODEL', 'gemini-3.5-flash-lite'),
        'stt_model' => env('GEMINI_STT_MODEL', ''),
        'base_url' => env('GEMINI_BASE_URL', 'https://generativelanguage.googleapis.com/v1beta'),
        'timeout' => (int) env('GEMINI_TIMEOUT', 60),
        'max_tokens' => (int) env('GEMINI_MAX_TOKENS', 1024),
        'max_tokens_json' => (int) env('GEMINI_MAX_TOKENS_JSON', 4096),
    ],

    'ai_guard' => [
        'max_concurrent' => (int) env('AI_MAX_CONCURRENT', 5),
        'queue_wait_seconds' => (int) env('AI_QUEUE_WAIT_SECONDS', 25),
        'max_retries' => (int) env('AI_MAX_RETRIES', 4),
        'backoff_base_ms' => (int) env('AI_BACKOFF_BASE_MS', 600),
        'daily_token_limit_free' => (int) env('AI_DAILY_TOKEN_LIMIT_FREE', 50_000),
        'daily_token_limit_pro' => (int) env('AI_DAILY_TOKEN_LIMIT_PRO', 250_000),
    ],

    'whisper' => [
        'url' => env('WHISPER_URL', 'http://localhost:8001'),
        'timeout' => (int) env('WHISPER_TIMEOUT', 60),
    ],

    'piper' => [
        'url' => env('PIPER_URL', 'http://localhost:8002'),
        'timeout' => (int) env('PIPER_TIMEOUT', 30),
    ],

    'speech' => [
        'secret' => env('SPEECH_SERVICE_SECRET', ''),
    ],

    'interview' => [
        'max_answer_chars' => (int) env('INTERVIEW_MAX_ANSWER_CHARS', 10_000),
        'max_questions' => (int) env('INTERVIEW_MAX_QUESTIONS', 20),
        'max_transcript_chars' => (int) env('INTERVIEW_MAX_TRANSCRIPT_CHARS', 80_000),
    ],

    'ai_provider' => env('AI_PROVIDER', 'ollama'),
    'stt_provider' => env('STT_PROVIDER', 'auto'),
    'tts_provider' => env('TTS_PROVIDER', 'piper'),

    'polar' => [
        'access_token' => env('POLAR_ACCESS_TOKEN'),
        'webhook_secret' => env('POLAR_WEBHOOK_SECRET'),
        'environment' => env('POLAR_ENVIRONMENT', 'sandbox'),
    ],
];
