import { useState } from 'react'
import { Check } from 'lucide-react'
import type { BillingInterval } from '../api/billing'
import { useBillingStatus, useCheckout, usePortal } from '../billing/queries'
import { PageContainer, PageHeader } from '../components/shell/Page'
import { Badge, Button, Card, Eyebrow, Skeleton } from '../components/ui'
import { cn } from '../lib/cn'

// Qiymətlər Polar-dakı məhsullarla eyni olmalıdır (sonra API-dən oxuya bilərik)
const PRICES: Record<BillingInterval, { amount: string; suffix: string }> = {
  monthly: { amount: '$9', suffix: '/month' },
  yearly: { amount: '$79', suffix: '/year' },
}

const PRO_FEATURES = [
  '20 interviews per month',
  'Voice interviews',
  'Questions tailored to your CV',
  'Full evaluation reports',
]

function formatDate(iso: string | null): string | null {
  if (!iso) return null
  return new Intl.DateTimeFormat('en-US', { dateStyle: 'medium' }).format(new Date(iso))
}

export default function Billing() {
  const { data, isPending, isError } = useBillingStatus()
  const checkout = useCheckout()
  const portal = usePortal()
  const [billingInterval, setBillingInterval] = useState<BillingInterval>('monthly')

  const isPro = data?.plan === 'pro'
  const subscription = data?.subscription ?? null
  const periodEnd = formatDate(subscription?.current_period_end ?? null)

  const used = data?.usage.interviews_used ?? 0
  const limit = data?.usage.interviews_limit ?? 0
  const percent = limit > 0 ? Math.min(100, Math.round((used / limit) * 100)) : 0

  return (
    <PageContainer size="md">
      <PageHeader title="Billing" description="Your plan, usage and subscription." />

      <div className="mt-8 space-y-8">
        {isPending && <Skeleton className="h-40" />}

        {isError && (
          <p role="alert" className="text-sm text-danger">
            Could not load your billing information. Please try again.
          </p>
        )}

        {data && (
          <>
            <section>
              <Eyebrow className="mb-3">Current plan</Eyebrow>
              <Card>
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <h2 className="font-display text-lg font-semibold">{data.limits.name}</h2>
                      {isPro && <Badge tone="accent">Active</Badge>}
                    </div>

                    {subscription && periodEnd && (
                      <p className="mt-1 text-sm text-text-secondary">
                        {subscription.cancel_at_period_end
                          ? `Your subscription ends on ${periodEnd}. You keep Pro until then.`
                          : `Renews on ${periodEnd} (${subscription.interval === 'yearly' ? 'yearly' : 'monthly'} billing).`}
                      </p>
                    )}
                  </div>

                  {subscription && (
                    <Button variant="secondary" loading={portal.isPending} onClick={() => portal.mutate()}>
                      Manage subscription
                    </Button>
                  )}
                </div>

                <div className="mt-6">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-text-secondary">Interviews this period</span>
                    <span className="font-medium">
                      {used} / {limit}
                    </span>
                  </div>
                  <div
                    role="progressbar"
                    aria-label="Interviews used this period"
                    aria-valuenow={used}
                    aria-valuemin={0}
                    aria-valuemax={limit}
                    className="mt-2 h-2 overflow-hidden rounded-full bg-surface-muted"
                  >
                    <div className="h-full rounded-full bg-accent" style={{ width: `${percent}%` }} />
                  </div>
                </div>
              </Card>
            </section>

            {!isPro && (
              <section>
                <Eyebrow className="mb-3">Upgrade</Eyebrow>
                <Card>
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <h2 className="font-display text-lg font-semibold">Pro</h2>

                    <div
                      role="group"
                      aria-label="Billing interval"
                      className="inline-flex rounded-md border border-border p-0.5"
                    >
                      {(['monthly', 'yearly'] as const).map((value) => (
                        <button
                          key={value}
                          type="button"
                          aria-pressed={billingInterval === value}
                          onClick={() => setBillingInterval(value)}
                          className={cn(
                            'rounded px-3 py-1.5 text-xs font-medium transition-colors',
                            billingInterval === value
                              ? 'bg-accent text-accent-foreground'
                              : 'text-text-secondary hover:text-text-primary',
                          )}
                        >
                          {value === 'monthly' ? 'Monthly' : 'Yearly · save 27%'}
                        </button>
                      ))}
                    </div>
                  </div>

                  <p className="mt-4">
                    <span className="font-display text-3xl font-semibold">
                      {PRICES[billingInterval].amount}
                    </span>
                    <span className="text-sm text-text-secondary">{PRICES[billingInterval].suffix}</span>
                  </p>

                  <ul className="mt-4 space-y-2">
                    {PRO_FEATURES.map((feature) => (
                      <li key={feature} className="flex items-center gap-2 text-sm">
                        <Check className="h-4 w-4 text-positive" aria-hidden />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <Button
                    size="lg"
                    className="mt-6"
                    loading={checkout.isPending}
                    onClick={() => checkout.mutate(billingInterval)}
                  >
                    Upgrade to Pro
                  </Button>
                  <p className="mt-3 text-xs text-text-secondary">
                    Secure checkout by Polar. You can cancel anytime from this page.
                  </p>
                </Card>
              </section>
            )}
          </>
        )}
      </div>
    </PageContainer>
  )
}