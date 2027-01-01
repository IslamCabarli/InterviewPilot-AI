import { useState } from 'react'
import { ArrowRight, CreditCard, Headphones, HelpCircle, ShieldCheck, Wrench } from 'lucide-react'
import { Link } from 'react-router'
import LandingFooter from '../components/landing/LandingFooter'
import LandingHeader from '../components/landing/LandingHeader'
import SkipLink from '../components/SkipLink'
import { Badge, Card, Eyebrow } from '../components/ui'
import { buttonStyles } from '../components/ui/buttonStyles'
import { TROUBLESHOOTING_CONTENT, type TroubleshootingItem } from '../data/supportContent'
import { usePublicTranslations } from '../i18n/usePublicTranslations'
import { cn } from '../lib/cn'

type FilterKey = 'all' | TroubleshootingItem['category']

const CATEGORY_ICONS: Record<TroubleshootingItem['category'], typeof Headphones> = {
  audio: Headphones,
  interview: HelpCircle,
  account: ShieldCheck,
  billing: CreditCard,
}

export default function Troubleshooting() {
  const { locale } = usePublicTranslations()
  const copy = TROUBLESHOOTING_CONTENT[locale]
  const [filter, setFilter] = useState<FilterKey>('all')

  const visibleItems =
    filter === 'all' ? copy.items : copy.items.filter((item) => item.category === filter)

  const filterKeys: FilterKey[] = ['all', 'audio', 'interview', 'account', 'billing']

  return (
    <div className="min-h-screen bg-bg" lang={locale}>
      <SkipLink />
      <LandingHeader isSubpage />

      <main id="main" tabIndex={-1} className="outline-none">
        <section className="mx-auto max-w-4xl px-6 py-16 sm:py-20">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2">
              <Wrench className="h-4 w-4 text-accent" aria-hidden />
              <Eyebrow>{copy.eyebrow}</Eyebrow>
            </div>
            <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              {copy.title}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-text-secondary">{copy.subtitle}</p>
          </div>

          <div
            role="group"
            aria-label={copy.eyebrow}
            className="mt-8 flex flex-wrap gap-2"
          >
            {filterKeys.map((key) => {
              const active = filter === key
              return (
                <button
                  key={key}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(key)}
                  className={cn(
                    'rounded-md border px-3.5 py-1.5 text-xs font-medium transition-colors',
                    active
                      ? 'border-accent bg-accent text-accent-foreground'
                      : 'border-border bg-surface text-text-secondary hover:text-text-primary',
                  )}
                >
                  {copy.categories[key]}
                </button>
              )
            })}
          </div>

          <div className="mt-8 space-y-4">
            {visibleItems.map((item) => {
              const Icon = CATEGORY_ICONS[item.category]
              return (
                <Card key={item.id} className="p-6">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent">
                        <Icon className="h-4 w-4" aria-hidden />
                      </span>
                      <div>
                        <h2 className="font-display text-base font-semibold text-text-primary">
                          {item.title}
                        </h2>
                        <p className="mt-1 text-sm text-text-secondary">{item.symptom}</p>
                      </div>
                    </div>
                    <Badge>{copy.categories[item.category]}</Badge>
                  </div>

                  <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-text-secondary">
                    {item.steps.map((step) => (
                      <li key={step}>{step}</li>
                    ))}
                  </ol>
                </Card>
              )
            })}
          </div>

          <Card className="mt-10 border-accent/40 bg-surface p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="max-w-xl">
                <h2 className="font-display text-lg font-semibold text-text-primary">
                  {copy.stillStuckTitle}
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-text-secondary">
                  {copy.stillStuckBody}
                </p>
              </div>
              <Link to="/contact" className={buttonStyles({ size: 'lg' })}>
                {copy.stillStuckCta}
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
          </Card>
        </section>
      </main>

      <LandingFooter />
    </div>
  )
}
