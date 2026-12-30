<?php

namespace App\Filament\Widgets;

use App\Models\Interview;
use App\Models\User;
use Filament\Widgets\StatsOverviewWidget as BaseWidget;
use Filament\Widgets\StatsOverviewWidget\Stat;
use Illuminate\Database\Eloquent\Builder;

class StatsOverview extends BaseWidget
{
    protected function getStats(): array
    {
        $totalUsers = User::count();
        $proUsers = User::whereHas('subscriptions', function (Builder $sub): void {
            $sub->where('plan', 'pro')
                ->whereIn('status', ['active', 'trialing'])
                ->where(function (Builder $ends): void {
                    $ends->whereNull('ends_at')
                        ->orWhere('ends_at', '>', now());
                });
        })->count();

        return [
            Stat::make('Ümumi istifadəçi', $totalUsers),
            Stat::make('Pro istifadəçi', $proUsers)->color('success'),
            Stat::make('Adi (Free) istifadəçi', max(0, $totalUsers - $proUsers)),
            Stat::make('Ümumi müsahibə', Interview::count()),
            Stat::make('Tamamlanmış müsahibə', Interview::where('status', 'completed')->count()),
        ];
    }
}
