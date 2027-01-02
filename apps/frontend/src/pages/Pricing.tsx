import { useState } from 'react'
import { ArrowRight, Check, MessageCircle, X } from 'lucide-react'
import { Link } from 'react-router'
import LandingFooter from '../components/landing/LandingFooter'
import LandingHeader from '../components/landing/LandingHeader'
import SkipLink from '../components/SkipLink'
import { Badge, Card, Eyebrow } from '../components/ui'
import { buttonStyles } from '../components/ui/buttonStyles'
import { usePublicTranslations } from '../i18n/usePublicTranslations'
import { trackEvent } from '../lib/analytics'
import { cn } from '../lib/cn'

const WHATSAPP_NUMBER = '994554630820'

const PAYMENT_TRUST_NOTE = {
  az: 'Birbank, m10 və ya kartdan-karta ödəniş · 2 dəqiqədə aktivasiya · 7 gün geri qaytarma zəmanəti',
  en: 'Pay via Birbank, m10, or card transfer · Activated in 2 minutes · 7-day refund guarantee',
  ru: 'Оплата через Birbank, m10 или перевод на карту · Активация за 2 минуты · Гарантия возврата 7 дней',
} as const

export default function Pricing() {
  const { locale, t } = usePublicTranslations()
  const copy = t.pricing
  const [interval, setInterval] = useState<'monthly' | 'yearly'>('monthly')

  const isAz = locale === 'az'
  const freePrice = isAz ? '0 ₼' : '$0'
  const proPrice =
    interval === 'monthly' ? (isAz ? '5 ₼' : '$2.99') : isAz ? '44 ₼' : '$25.99'
  const proAltPrice =
    interval === 'monthly' ? (isAz ? '≈ $2.99' : '≈ 5 ₼') : isAz ? '≈ $25.99' : '≈ 44 ₼'
  const proSuffix = interval === 'monthly' ? copy.perMonth : copy.perYear
  const whatsappText = encodeURIComponent(copy.pro.whatsappMessage(interval))

  return (
    <div className="min-h-screen bg-bg" lang={locale}>
      <SkipLink />
      <LandingHeader isSubpage />

      <main id="main" tabIndex={-1} className="outline-none">
        <section className="mx-auto max-w-5xl px-6 py-16 sm:py-20">
          <div className="text-center">
            <Eyebrow>{copy.eyebrow}</Eyebrow>
            <h1 className="mx-auto mt-3 max-w-2xl font-display text-3xl font-semibold tracking-tight sm:text-5xl">
              {copy.title}
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-text-secondary">
              {copy.subtitle}
            </p>

            <div
              role="group"
              aria-label={copy.intervalAriaLabel}
              className="mt-8 inline-flex rounded-md border border-border bg-surface p-1"
            >
              <button
                type="button"
                aria-pressed={interval === 'monthly'}
                onClick={() => setInterval('monthly')}
                className={cn(
                  'rounded px-4 py-1.5 text-xs font-medium transition-colors',
                  interval === 'monthly'
                    ? 'bg-accent text-accent-foreground'
                    : 'text-text-secondary hover:text-text-primary',
                )}
              >
                {copy.monthlyBtn}
              </button>
              <button
                type="button"
                aria-pressed={interval === 'yearly'}
                onClick={() => setInterval('yearly')}
                className={cn(
                  'rounded px-4 py-1.5 text-xs font-medium transition-colors',
                  interval === 'yearly'
                    ? 'bg-accent text-accent-foreground'
                    : 'text-text-secondary hover:text-text-primary',
                )}
              >
                {copy.yearlyBtn}
              </button>
            </div>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            <Card className="flex flex-col justify-between p-8">
              <div>
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-xl font-semibold">{copy.free.name}</h2>
                  <Badge>{copy.free.badge}</Badge>
                </div>
                <p className="mt-4">
                  <span className="font-display text-4xl font-semibold">{freePrice}</span>
                  <span className="text-sm text-text-secondary">{copy.perMonth}</span>
                </p>
                <p className="mt-2 text-sm text-text-secondary">{copy.free.description}</p>

                <ul className="mt-6 space-y-3 text-sm">
                  {copy.free.included.map((item) => (
                    <li key={item} className="flex items-center gap-2.5">
                      <Check className="h-4 w-4 shrink-0 text-positive" aria-hidden />
                      {item}
                    </li>
                  ))}
                  {copy.free.excluded.map((item) => (
                    <li key={item} className="flex items-center gap-2.5 text-text-secondary">
                      <X className="h-4 w-4 shrink-0" aria-hidden />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                to="/register"
                className={buttonStyles({
                  variant: 'secondary',
                  size: 'lg',
                  className: 'mt-8 w-full justify-center',
                })}
              >
                {copy.free.cta}
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </Card>

            <Card className="flex flex-col justify-between border-accent p-8">
              <div>
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-xl font-semibold">{copy.pro.name}</h2>
                  <Badge tone="accent">{copy.pro.badge}</Badge>
                </div>
                <p className="mt-4 flex flex-wrap items-baseline gap-2">
                  <span className="font-display text-4xl font-semibold">{proPrice}</span>
                  <span className="text-sm text-text-secondary">{proSuffix}</span>
                  <span className="rounded bg-surface-muted px-2 py-0.5 font-mono text-xs text-text-secondary">
                    {proAltPrice}
                  </span>
                </p>
                <p className="mt-2 text-sm text-text-secondary">{copy.pro.description}</p>

                <ul className="mt-6 space-y-3 text-sm">
                  {copy.pro.features.map((item) => (
                    <li key={item} className="flex items-center gap-2.5">
                      <Check className="h-4 w-4 shrink-0 text-positive" aria-hidden />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 space-y-2.5">
                <Link
                  to="/register"
                  className={buttonStyles({ size: 'lg', className: 'w-full justify-center' })}
                >
                  {copy.pro.primaryCta}
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappText}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('whatsapp_pro_click', { source: 'pricing', interval })}
                  className={buttonStyles({
                    variant: 'ghost',
                    size: 'sm',
                    className: 'w-full justify-center',
                  })}
                >
                  <MessageCircle className="h-4 w-4" aria-hidden />
                  {copy.pro.whatsappCta}
                </a>
                <p className="pt-1 text-center text-xs leading-relaxed text-text-secondary">
                  {PAYMENT_TRUST_NOTE[locale]}
                </p>
              </div>
            </Card>
          </div>
        </section>
      </main>

      <LandingFooter />
    </div>
  )
}
