<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Services\Billing\BillingProvider;
use App\Services\Billing\PlanGate;
use Illuminate\Http\Request;
use Illuminate\Support\Arr;
use RuntimeException;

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

    public function checkout(Request $request, BillingProvider $billing)
    {
        $validated = $request->validate([
            'plan' => ['required', 'string', 'in:pro'],
            'interval' => ['required', 'string', 'in:monthly,yearly'],
        ]);

        abort_if($request->user()->activeSubscription() !== null, 409, 'Artıq aktiv abunəliyin var.');

        $url = $billing->createCheckoutUrl(
            $request->user(),
            $validated['plan'],
            $validated['interval'],
            $this->frontendUrl('/billing/success'),
            $request->ip(),
        );

        return response()->json(['url' => $url]);
    }

    public function portal(Request $request, BillingProvider $billing)
    {
        try {
            $url = $billing->createPortalUrl(
                $request->user(),
                $this->frontendUrl('/billing'),
            );
        } catch (RuntimeException) {
            abort(404, 'Aktiv abunəlik tapılmadı.');
        }

        return response()->json(['url' => $url]);
    }

    private function frontendUrl(string $path): string
    {
        // app.frontend_url CORS üçün vergüllə ayrılmış siyahı ola bilər; birincisini götürürük
        $base = trim(explode(',', (string) config('app.frontend_url'))[0]);

        return rtrim($base, '/').$path;
    }
}
