import { useState } from 'react'
import { Check, MessageCircle } from 'lucide-react'
import type { BillingInterval } from '../api/billing'
import { useCurrentUser } from '../auth/queries'
import { useBillingStatus } from '../billing/queries'
import { PageContainer, PageHeader } from '../components/shell/Page'
import { Badge, Card, Eyebrow, Skeleton } from '../components/ui'
import { buttonStyles } from '../components/ui/buttonStyles'
import type { AppTranslations } from '../i18n/appTranslations'
import type { AppLocale } from '../i18n/localeStore'
import { useAppTranslations } from '../i18n/useAppTranslations'
import { trackEvent } from '../lib/analytics'
import { cn } from '../lib/cn'

const WHATSAPP_NUMBER = '994554630820'
const WHATSAPP_DISPLAY = '+994 55 463 08 20'

const INTL_LOCALES: Record<AppLocale, string> = {
  az: 'az-AZ',
  en: 'en-US',
  ru: 'ru-RU',
}

const AZ_MONTHS = [
  'Yanvar',
  'Fevral',
  'Mart',
  'Aprel',
  'May',
  'İyun',
  'İyul',
  'Avqust',
  'Sentyabr',
  'Oktyabr',
  'Noyabr',
  'Dekabr',
]

function formatBillingDate(iso: string | null | undefined, locale: AppLocale): string | null {
  if (!iso) return null
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return null
  if (locale === 'az') {
    return `${date.getDate()} ${AZ_MONTHS[date.getMonth()]} ${date.getFullYear()}`
  }
  return new Intl.DateTimeFormat(INTL_LOCALES[locale], { dateStyle: 'medium' }).format(date)
}

function buildWhatsAppUpgradeUrl(
  interval: BillingInterval,
  t: AppTranslations,
  user?: { name?: string | null; email?: string | null } | null,
): string {
  const lines = [
    t.billing.whatsAppUpgradeGreeting,
    `${t.billing.whatsAppPlanLabel}: ${t.billing.planLabels[interval]}`,
  ]
  if (user?.name) lines.push(`${t.billing.whatsAppNameLabel}: ${user.name}`)
  if (user?.email) lines.push(`${t.billing.whatsAppEmailLabel}: ${user.email}`)

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`
}

function buildWhatsAppManageUrl(
  t: AppTranslations,
  user?: { name?: string | null; email?: string | null } | null,
): string {
  const lines = [t.billing.whatsAppManageGreeting]
  if (user?.name) lines.push(`${t.billing.whatsAppNameLabel}: ${user.name}`)
  if (user?.email) lines.push(`${t.billing.whatsAppEmailLabel}: ${user.email}`)

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`
}

export default function Billing() {
  const { locale, t } = useAppTranslations()
  const { data, isPending, isError } = useBillingStatus()
  const { data: currentUser } = useCurrentUser()
  const [billingInterval, setBillingInterval] = useState<BillingInterval>('monthly')

  const isPro = data?.plan === 'pro'
  const subscription = data?.subscription ?? null
  const periodEnd = formatBillingDate(subscription?.current_period_end ?? null, locale)
  const quotaResetsAt = formatBillingDate(data?.usage.quota_resets_at ?? null, locale)

  const used = data?.usage.interviews_used ?? 0
  const limit = data?.usage.interviews_limit ?? 0
  const percent = limit > 0 ? Math.min(100, Math.round((used / limit) * 100)) : 0

  const isAz = locale === 'az'
  const prices: Record<BillingInterval, { amount: string; alt: string; suffix: string }> = {
    monthly: {
      amount: isAz ? '5 ₼' : '$2.99',
      alt: isAz ? '≈ $2.99' : '≈ 5 ₼',
      suffix: t.billing.perMonth,
    },
    yearly: {
      amount: isAz ? '44 ₼' : '$25.99',
      alt: isAz ? '≈ $25.99' : '≈ 44 ₼',
      suffix: t.billing.perYear,
    },
  }
  const paymentTrustNote: Record<AppLocale, string> = {
    az: 'Birbank, m10 və ya kartdan-karta ödəniş · 2 dəqiqədə aktivasiya · 7 gün geri qaytarma zəmanəti',
    en: 'Pay via Birbank, m10, or card transfer · Activated in 2 minutes · 7-day refund guarantee',
    ru: 'Оплата через Birbank, m10 или перевод на карту · Активация за 2 минуты · Гарантия возврата 7 дней',
  }

  const upgradeUrl = buildWhatsAppUpgradeUrl(billingInterval, t, currentUser)
  const manageUrl = buildWhatsAppManageUrl(t, currentUser)

  return (
    <PageContainer size="md">
      <PageHeader title={t.billing.title} description={t.billing.description} />

      <div className="mt-8 space-y-8">
        {isPending && <Skeleton className="h-40" />}

        {isError && (
          <p role="alert" className="text-sm text-danger">
            {t.billing.loadError}
          </p>
        )}

        {data && (
          <>
            <section>
              <Eyebrow className="mb-3">{t.billing.currentPlan}</Eyebrow>
              <Card>
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <h2 className="font-display text-lg font-semibold">{data.limits.name}</h2>
                      {isPro && <Badge tone="accent">{t.billing.activeBadge}</Badge>}
                    </div>

                    {subscription && periodEnd && (
                      <p className="mt-1 text-sm text-text-secondary">
                        {subscription.cancel_at_period_end
                          ? t.billing.cancelsAt(periodEnd)
                          : t.billing.renewsAt(
                              periodEnd,
                              subscription.interval === 'yearly' ? 'yearly' : 'monthly',
                            )}
                      </p>
                    )}
                  </div>

                  {subscription && (
                    <a
                      href={manageUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={buttonStyles({ variant: 'secondary' })}
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden />
                      {t.billing.manageSubscription}
                    </a>
                  )}
                </div>

                <div className="mt-6">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-text-secondary">{t.billing.interviewsThisPeriod}</span>
                    <span className="font-medium">
                      {used} / {limit}
                    </span>
                  </div>
                  <div
                    role="progressbar"
                    aria-label={t.billing.interviewsProgressAria}
                    aria-valuenow={used}
                    aria-valuemin={0}
                    aria-valuemax={limit}
                    className="mt-2 h-2 overflow-hidden rounded-full bg-surface-muted"
                  >
                    <div className="h-full rounded-full bg-accent" style={{ width: `${percent}%` }} />
                  </div>
                  {quotaResetsAt && (
                    <p className="mt-2 text-xs text-text-secondary">
                      {t.billing.quotaResetsAt(quotaResetsAt)}
                    </p>
                  )}
                </div>
              </Card>
            </section>

            {!isPro && (
              <section>
                <Eyebrow className="mb-3">{t.billing.upgradeEyebrow}</Eyebrow>
                <Card>
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <h2 className="font-display text-lg font-semibold">Pro</h2>

                    <div
                      role="group"
                      aria-label={t.billing.intervalAria}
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
                          {value === 'monthly' ? t.billing.monthly : t.billing.yearlySave}
                        </button>
                      ))}
                    </div>
                  </div>

                  <p className="mt-4 flex flex-wrap items-baseline gap-2">
                    <span className="font-display text-3xl font-semibold">
                      {prices[billingInterval].amount}
                    </span>
                    <span className="text-sm text-text-secondary">{prices[billingInterval].suffix}</span>
                    <span className="rounded bg-surface-muted px-2 py-0.5 font-mono text-xs text-text-secondary">
                      {prices[billingInterval].alt}
                    </span>
                  </p>

                  <ul className="mt-4 space-y-2">
                    {t.billing.proFeatures.map((feature) => (
                      <li key={feature} className="flex items-center gap-2 text-sm">
                        <Check className="h-4 w-4 text-positive" aria-hidden />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <a
                    href={upgradeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackEvent('whatsapp_pro_click', {
                        source: 'billing',
                        interval: billingInterval,
                      })
                    }
                    className={buttonStyles({ size: 'lg', className: 'mt-6' })}
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden />
                    {t.billing.buyViaWhatsApp}
                  </a>
                  <p className="mt-3 text-xs text-text-secondary">
                    {t.billing.whatsAppHint(WHATSAPP_DISPLAY)}
                  </p>
                  <p className="mt-1.5 text-xs font-medium text-text-primary/80">
                    {paymentTrustNote[locale]}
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