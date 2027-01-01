<?php

namespace App\Services\Speech;

use RuntimeException;
use Throwable;

class SpeechTranscriptionException extends RuntimeException
{
    public function __construct(
        string $message,
        public readonly int $statusCode = 422,
        ?Throwable $previous = null,
    ) {
        parent::__construct($message, 0, $previous);
    }
}
