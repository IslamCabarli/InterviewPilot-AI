<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class RestrictSwaggerInProduction
{
    public function handle(Request $request, Closure $next): Response
    {
        if (app()->isProduction() && ! $request->user()?->hasRole('admin')) {
            abort(404);
        }

        return $next($request);
    }
}
