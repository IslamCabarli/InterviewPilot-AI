<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Services\Billing\BillingEventProcessor;
use App\Services\Billing\BillingProvider;
use App\Services\Billing\InvalidWebhookSignature;
use Illuminate\Http\Request;
use Illuminate\Http\Response;
use JsonException;

class PolarWebhookController extends Controller
{
    public function __invoke(
        Request $request,
        BillingProvider $billing,
        BillingEventProcessor $processor,
    ): Response {
        try {
            $event = $billing->parseWebhook($request->getContent(), $request->headers->all());
        } catch (InvalidWebhookSignature) {
            return response('', 403);
        } catch (JsonException) {
            return response('', 400);
        }

        $processor->handle($billing->name(), $event);

        return response('', 202);
    }
}
