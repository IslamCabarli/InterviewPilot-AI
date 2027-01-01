<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

#[Fillable([
    'user_id', 'provider', 'provider_subscription_id', 'provider_customer_id',
    'plan', 'interval', 'status', 'current_period_start', 'current_period_end',
    'cancel_at_period_end', 'ends_at', 'provider_updated_at',
])]
class Subscription extends Model
{
    protected function casts(): array
    {
        return [
            'current_period_start' => 'datetime',
            'current_period_end' => 'datetime',
            'ends_at' => 'datetime',
            'provider_updated_at' => 'datetime',
            'cancel_at_period_end' => 'boolean',
        ];
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function grantsAccess(): bool
    {
        if (in_array($this->status, ['active', 'trialing'], true)) {
            return $this->ends_at === null || $this->ends_at->isFuture();
        }

        if ($this->status === 'canceled') {
            return $this->ends_at !== null && $this->ends_at->isFuture();
        }

        return false;
    }
}
