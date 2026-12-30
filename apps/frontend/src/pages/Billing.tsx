import { useState } from 'react'
import { Check, MessageCircle } from 'lucide-react'
import type { BillingInterval } from '../api/billing'
import { useCurrentUser } from '../auth/queries'
import { useBillingStatus } from '../billing/queries'
import { PageContainer, PageHeader } from '../components/shell/Page'
import { Badge, Card, Eyebrow, Skeleton } from '../components/ui'
import { buttonStyles } from '../components/ui/buttonStyles'
import { cn } from '../lib/cn'

const WHATSAPP_NUMBER = '994554630820'
const WHATSAPP_DISPLAY = '+994 55 463 08 20'

const PRICES: Record<BillingInterval, { amount: string; suffix: string; label: string }> = {
  monthly: { amount: '$2.99', suffix: '/ay', label: 'Pro (Aylıq - $2.99/ay)' },
  yearly: { amount: '$25.99', suffix: '/il', label: 'Pro (İllik - $25.99/il)' },
}

const PRO_FEATURES = [
  'Ayda 20 müsahibə',
  'Səsli müsahibələr (STT + TTS)',
  'CV-yə uyğunlaşdırılmış suallar',
  'Tam qiymətləndirmə hesabatları',
]

function formatDate(iso: string | null): string | null {
  if (!iso) return null
  return new Intl.DateTimeFormat('az-AZ', { dateStyle: 'medium' }).format(new Date(iso))
}

function buildWhatsAppUpgradeUrl(
  interval: BillingInterval,
  user?: { name?: string | null; email?: string | null } | null,
): string {
  const lines = [
    'Salam! InterviewPilot AI Pro abunəliyi almaq istəyirəm.',
    `Plan: ${PRICES[interval].label}`,
  ]
  if (user?.name) lines.push(`Ad: ${user.name}`)
  if (user?.email) lines.push(`Email: ${user.email}`)

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`
}

function buildWhatsAppManageUrl(
  user?: { name?: string | null; email?: string | null } | null,
): string {
  const lines = ['Salam! InterviewPilot AI Pro abunəliyimlə bağlı müraciət edirəm.']
  if (user?.name) lines.push(`Ad: ${user.name}`)
  if (user?.email) lines.push(`Email: ${user.email}`)

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`
}

export default function Billing() {
  const { data, isPending, isError } = useBillingStatus()
  const { data: currentUser } = useCurrentUser()
  const [billingInterval, setBillingInterval] = useState<BillingInterval>('monthly')

  const isPro = data?.plan === 'pro'
  const subscription = data?.subscription ?? null
  const periodEnd = formatDate(subscription?.current_period_end ?? null)

  const used = data?.usage.interviews_used ?? 0
  const limit = data?.usage.interviews_limit ?? 0
  const percent = limit > 0 ? Math.min(100, Math.round((used / limit) * 100)) : 0

  const upgradeUrl = buildWhatsAppUpgradeUrl(billingInterval, currentUser)
  const manageUrl = buildWhatsAppManageUrl(currentUser)

  return (
    <PageContainer size="md">
      <PageHeader title="Abunəlik" description="Mövcud planınız, istifadə limitiniz və Pro keçid." />

      <div className="mt-8 space-y-8">
        {isPending && <Skeleton className="h-40" />}

        {isError && (
          <p role="alert" className="text-sm text-danger">
            Abunəlik məlumatları yüklənə bilmədi. Zəhmət olmasa yenidən cəhd edin.
          </p>
        )}

        {data && (
          <>
            <section>
              <Eyebrow className="mb-3">Mövcud plan</Eyebrow>
              <Card>
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <h2 className="font-display text-lg font-semibold">{data.limits.name}</h2>
                      {isPro && <Badge tone="accent">Aktiv</Badge>}
                    </div>

                    {subscription && periodEnd && (
                      <p className="mt-1 text-sm text-text-secondary">
                        {subscription.cancel_at_period_end
                          ? `Abunəliyiniz ${periodEnd} tarixində bitəcək. Həmin vaxta qədər Pro aktiv qalacaq.`
                          : `Növbəti yenilənmə: ${periodEnd} (${subscription.interval === 'yearly' ? 'illik' : 'aylıq'} plan).`}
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
                      Abunəliyi idarə et
                    </a>
                  )}
                </div>

                <div className="mt-6">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-text-secondary">Bu dövrdəki müsahibələr</span>
                    <span className="font-medium">
                      {used} / {limit}
                    </span>
                  </div>
                  <div
                    role="progressbar"
                    aria-label="Bu dövrdə istifadə olunan müsahibələr"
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
                <Eyebrow className="mb-3">Pro plana keç</Eyebrow>
                <Card>
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <h2 className="font-display text-lg font-semibold">Pro</h2>

                    <div
                      role="group"
                      aria-label="Ödəniş dövrü"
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
                          {value === 'monthly' ? 'Aylıq' : 'İllik · 27% qənaət'}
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

                  <a
                    href={upgradeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={buttonStyles({ size: 'lg', className: 'mt-6' })}
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden />
                    WhatsApp ilə Pro al
                  </a>
                  <p className="mt-3 text-xs text-text-secondary">
                    Ödəniş və aktivləşdirmə WhatsApp ({WHATSAPP_DISPLAY}) üzərindən həyata keçirilir.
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