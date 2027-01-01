<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Services\Billing\PlanGate;
use Illuminate\Http\Request;
use Illuminate\Support\Arr;

class BillingController extends Controller
{
    public function status(Request $request, PlanGate $gate)
    {
        $user = $request->user();
        $subscription = $user->activeSubscription();

        return response()->json([
            'plan' => $user->planKey(),
            'limits' => Arr::except($user->plan(), ['products']),
            'usage' => [
                'interviews_used' => $gate->usedThisPeriod($user),
                'interviews_limit' => $gate->limit($user),
                'quota_resets_at' => $gate->nextQuotaResetAt($user),
            ],
            'subscription' => $subscription ? [
                'status' => $subscription->status,
                'interval' => $subscription->interval,
                'current_period_end' => $subscription->current_period_end,
                'cancel_at_period_end' => $subscription->cancel_at_period_end,
            ] : null,
        ]);
    }
}
