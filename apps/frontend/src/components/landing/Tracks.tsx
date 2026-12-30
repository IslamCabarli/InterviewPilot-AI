import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router'
import { LANDING_CONTENT, type PublicLocale } from '../../data/landingContent'
import { Badge, Card, Eyebrow } from '../ui'
import { buttonStyles } from '../ui/buttonStyles'

export default function Tracks({ locale = 'az' }: { locale?: PublicLocale }) {
  const section = LANDING_CONTENT[locale].tracksSection

  return (
    <section id="tracks" className="scroll-mt-20 border-t border-border bg-surface-muted/30">
      <div className="mx-auto max-w-6xl px-6 py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <Eyebrow>{section.eyebrow}</Eyebrow>
            <h2 className="mt-3 max-w-2xl font-display text-3xl font-semibold tracking-tight">
              {section.title}
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-text-secondary">
              {section.subtitle}
            </p>
          </div>

          <Link to="/questions" className={buttonStyles({ variant: 'secondary', size: 'sm' })}>
            {section.questionBankCta}
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {section.items.map((track) => (
            <Card key={track.slug} className="flex flex-col justify-between">
              <div>
                <Badge tone="accent">{track.badge}</Badge>
                <h3 className="mt-4 font-display text-lg font-semibold tracking-tight">
                  <Link
                    to={`/interviews/${track.slug}`}
                    className="transition-colors hover:text-accent"
                  >
                    {track.title}
                  </Link>
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-text-secondary">{track.summary}</p>
              </div>

              <div className="mt-5 pt-2">
                <Link
                  to={`/interviews/${track.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-accent hover:underline"
                >
                  {section.ctaLabel}
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                </Link>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
