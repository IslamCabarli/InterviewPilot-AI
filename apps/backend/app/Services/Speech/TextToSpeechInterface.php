<?php

namespace App\Services\Speech;

interface TextToSpeechInterface
{
    /**
     * Mətni səsə çevirir, ham audio (MP3/WAV) məlumatını qaytarır.
     */
    public function synthesize(string $text, string $language = 'en', string $voice = 'female'): string;
}
