<?php

namespace App\Filament\Resources\Users\Tables;

use App\Models\Subscription;
use App\Models\User;
use Filament\Actions\Action;
use Filament\Actions\BulkActionGroup;
use Filament\Actions\DeleteBulkAction;
use Filament\Actions\EditAction;
use Filament\Notifications\Notification;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Filters\SelectFilter;
use Filament\Tables\Table;
use Illuminate\Database\Eloquent\Builder;

class UsersTable
{
    public static function configure(Table $table): Table
    {
        return $table
            ->modifyQueryUsing(fn (Builder $query) => $query
                ->with('subscriptions')
                ->withSum(['aiUsageLogs as today_tokens' => fn (Builder $q) => $q->where('created_at', '>=', now()->startOfDay())], 'total_tokens')
                ->withSum('aiUsageLogs as total_tokens', 'total_tokens'))
            ->columns([
                TextColumn::make('name')
                    ->label('Ad')
                    ->searchable(),
                TextColumn::make('email')
                    ->label('Email')
                    ->searchable(),
                TextColumn::make('plan')
                    ->label('Plan')
                    ->badge()
                    ->getStateUsing(fn (User $record): string => $record->planKey() === 'pro' ? 'Pro' : 'Free')
                    ->color(fn (string $state): string => $state === 'Pro' ? 'success' : 'gray'),
                TextColumn::make('pro_expires_at')
                    ->label('Pro bitmə tarixi')
                    ->getStateUsing(fn (User $record): string => $record->activeSubscription()?->current_period_end?->format('d.m.Y') ?? '—'),
                TextColumn::make('today_tokens')
                    ->label('Bugünkü token')
                    ->formatStateUsing(fn ($state): string => number_format((int) ($state ?? 0)))
                    ->sortable(),
                TextColumn::make('total_tokens')
                    ->label('Ümumi token')
                    ->formatStateUsing(fn ($state): string => number_format((int) ($state ?? 0)))
                    ->sortable(),
                TextColumn::make('email_verified_at')
                    ->label('Təsdiqlənib')
                    ->dateTime()
                    ->sortable()
                    ->toggleable(isToggledHiddenByDefault: true),
                TextColumn::make('created_at')
                    ->label('Qeydiyyat')
                    ->dateTime()
                    ->sortable(),
                TextColumn::make('updated_at')
                    ->dateTime()
                    ->sortable()
                    ->toggleable(isToggledHiddenByDefault: true),
                TextColumn::make('cv_uploaded_at')
                    ->label('CV yüklənib')
                    ->dateTime()
                    ->sortable()
                    ->toggleable(isToggledHiddenByDefault: true),
            ])
            ->filters([
                SelectFilter::make('plan')
                    ->label('Plan')
                    ->options([
                        'pro' => 'Pro istifadəçilər',
                        'free' => 'Adi (Free) istifadəçilər',
                    ])
                    ->query(function (Builder $query, array $data): Builder {
                        $value = $data['value'] ?? null;
                        if (! $value) {
                            return $query;
                        }

                        $activeProConstraint = function (Builder $sub): void {
                            $sub->where('plan', 'pro')
                                ->whereIn('status', ['active', 'trialing'])
                                ->where(function (Builder $ends): void {
                                    $ends->whereNull('ends_at')
                                        ->orWhere('ends_at', '>', now());
                                });
                        };

                        return $value === 'pro'
                            ? $query->whereHas('subscriptions', $activeProConstraint)
                            : $query->whereDoesntHave('subscriptions', $activeProConstraint);
                    }),
            ])
            ->recordActions([
                Action::make('grant_pro_monthly')
                    ->label('Pro (1 ay)')
                    ->icon('heroicon-o-sparkles')
                    ->color('success')
                    ->requiresConfirmation()
                    ->modalHeading('Pro aktiv et (1 ay · 5 ₼)')
                    ->modalDescription(fn (User $record): string => "{$record->email} istifadəçisinə 1 aylıq Pro plan veriləcək (aktiv Pro varsa müddəti +1 ay uzadılacaq).")
                    ->action(function (User $record): void {
                        self::grantManualPro($record, 'monthly');
                    }),
                Action::make('grant_pro_yearly')
                    ->label('Pro (1 il)')
                    ->icon('heroicon-o-star')
                    ->color('primary')
                    ->requiresConfirmation()
                    ->modalHeading('Pro aktiv et (1 il · 44 ₼)')
                    ->modalDescription(fn (User $record): string => "{$record->email} istifadəçisinə 1 illik Pro plan veriləcək (aktiv Pro varsa müddəti +1 il uzadılacaq).")
                    ->action(function (User $record): void {
                        self::grantManualPro($record, 'yearly');
                    }),
                Action::make('revoke_pro')
                    ->label('Free et')
                    ->icon('heroicon-o-x-circle')
                    ->color('danger')
                    ->requiresConfirmation()
                    ->modalHeading('Pro abunəliyi ləğv et')
                    ->modalDescription(fn (User $record): string => "{$record->email} istifadəçisinin Pro abunəliyi ləğv ediləcək və Free plana qaytarılacaq.")
                    ->visible(fn (User $record): bool => $record->planKey() === 'pro')
                    ->action(function (User $record): void {
                        $record->subscriptions()
                            ->whereIn('status', ['active', 'trialing', 'canceled'])
                            ->update([
                                'status' => 'canceled',
                                'ends_at' => now(),
                                'cancel_at_period_end' => true,
                                'provider_updated_at' => now(),
                            ]);

                        Notification::make()
                            ->title("{$record->name} Free plana endirildi")
                            ->warning()
                            ->send();
                    }),
                EditAction::make(),
            ])
            ->toolbarActions([
                BulkActionGroup::make([
                    DeleteBulkAction::make(),
                ]),
            ]);
    }

    private static function grantManualPro(User $record, string $interval): void
    {
        $existing = $record->activeSubscription();
        $baseDate = ($existing?->current_period_end && $existing->current_period_end->isFuture())
            ? $existing->current_period_end->copy()
            : now();

        $periodStart = $existing?->current_period_start ?? now();
        $periodEnd = $interval === 'yearly' ? $baseDate->addYear() : $baseDate->addMonth();

        Subscription::updateOrCreate(
            [
                'provider' => 'manual',
                'provider_subscription_id' => 'manual_admin_'.$record->id,
            ],
            [
                'user_id' => $record->id,
                'provider_customer_id' => 'manual_customer_'.$record->id,
                'plan' => 'pro',
                'interval' => $interval,
                'status' => 'active',
                'current_period_start' => $periodStart,
                'current_period_end' => $periodEnd,
                'cancel_at_period_end' => false,
                'ends_at' => $periodEnd,
                'provider_updated_at' => now(),
            ],
        );

        $label = $interval === 'yearly' ? '1 il' : '1 ay';

        Notification::make()
            ->title("{$record->name} — Pro ({$label}) aktiv edildi ({$periodEnd->format('d.m.Y')}-dək)")
            ->success()
            ->send();
    }
}
