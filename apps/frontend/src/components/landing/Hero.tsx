import { ArrowRight, BookOpen } from 'lucide-react'
import { Link } from 'react-router'
import { LANDING_CONTENT, type PublicLocale } from '../../data/landingContent'
import { Badge } from '../ui'
import { buttonStyles } from '../ui/buttonStyles'
import HeroPreview from './HeroPreview'

export default function Hero({ locale = 'az' }: { locale?: PublicLocale }) {
  const copy = LANDING_CONTENT[locale].hero
  const secondaryTo = locale === 'az' ? '/questions' : '/pricing'

  return (
    <section className="mx-auto max-w-6xl px-6 pb-20 pt-16 sm:pt-24">
      <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_1fr]">
        <div>
          <Badge tone="accent">{copy.badge}</Badge>

          <h1 className="mt-5 font-display text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl">
            {copy.title}
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-text-secondary">
            {copy.subtitle}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link to="/register" className={buttonStyles({ size: 'lg' })}>
              {copy.primaryCta}
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
            <Link
              to={secondaryTo}
              className={buttonStyles({ variant: 'secondary', size: 'lg' })}
            >
              <BookOpen className="h-4 w-4" aria-hidden />
              {copy.secondaryCta}
            </Link>
          </div>

          <p className="mt-8 font-mono text-xs text-text-secondary">{copy.stackNote}</p>
        </div>

        <div>
          <HeroPreview locale={locale} />
        </div>
      </div>
    </section>
  )
}