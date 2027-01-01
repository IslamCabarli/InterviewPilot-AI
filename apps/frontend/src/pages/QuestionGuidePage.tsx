import { AlertTriangle, ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react'
import { Link, useParams } from 'react-router'
import LandingFooter from '../components/landing/LandingFooter'
import LandingHeader from '../components/landing/LandingHeader'
import SkipLink from '../components/SkipLink'
import { Badge, Card, Eyebrow } from '../components/ui'
import { buttonStyles } from '../components/ui/buttonStyles'
import { getInterviewTrackBySlug } from '../data/interviewTracks'
import { getQuestionGuideBySlug, getQuestionGuides } from '../data/questionGuides'
import { usePublicTranslations } from '../i18n/usePublicTranslations'
import NotFound from './NotFound'

export default function QuestionGuidePage() {
  const { slug } = useParams()
  const { locale, t } = usePublicTranslations()
  const copy = t.questionGuidePage
  const guide = getQuestionGuideBySlug(slug, locale)

  if (!guide) {
    return <NotFound />
  }

  const track = getInterviewTrackBySlug(guide.trackSlug, locale)
  const otherGuides = getQuestionGuides(locale).filter((item) => item.slug !== guide.slug)

  return (
    <div className="min-h-screen bg-bg" lang={locale}>
      <SkipLink />
      <LandingHeader isSubpage />

      <main id="main" tabIndex={-1} className="outline-none">
        <article className="mx-auto max-w-4xl px-6 py-12 sm:py-16">
          <Link
            to="/questions"
            className="inline-flex items-center gap-1.5 text-xs text-text-secondary hover:text-text-primary"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden />
            {copy.backToHub}
          </Link>

          <header className="mt-6">
            <div className="flex flex-wrap items-center gap-2">
              <Badge tone="accent">{guide.categoryLabel}</Badge>
              <span className="font-mono text-xs text-text-secondary">{guide.readingTime}</span>
            </div>

            <h1 className="mt-4 font-display text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
              {guide.title}
            </h1>

            <p className="mt-4 text-base leading-relaxed text-text-secondary">{guide.intro}</p>
          </header>

          <div className="mt-10 space-y-6">
            {guide.items.map((item) => (
              <Card key={item.question} className="space-y-4 p-6 sm:p-8">
                <h2 className="font-display text-lg font-semibold leading-snug text-text-primary sm:text-xl">
                  {item.question}
                </h2>

                <div className="rounded-md border border-border bg-surface-muted/50 p-4">
                  <p className="text-xs font-semibold uppercase tracking-wide text-accent">
                    {copy.shortAnswerHeading}
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-text-primary">
                    {item.shortAnswer}
                  </p>
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-text-secondary">
                    {copy.keyPointsHeading}
                  </p>
                  <ul className="mt-2.5 space-y-2">
                    {item.keyPoints.map((point) => (
                      <li key={point} className="flex items-start gap-2.5 text-sm leading-relaxed">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-positive" aria-hidden />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex items-start gap-2.5 rounded-md border border-danger/25 bg-danger/5 p-3.5 text-xs leading-relaxed text-text-secondary">
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-danger" aria-hidden />
                  <div>
                    <strong className="font-semibold text-text-primary">{copy.pitfallLabel}</strong>
                    {item.pitfall}
                  </div>
                </div>
              </Card>
            ))}
          </div>

          <Card className="mt-12 flex flex-col items-start justify-between gap-6 border-accent p-8 sm:flex-row sm:items-center">
            <div>
              <Eyebrow>{copy.practiceEyebrow}</Eyebrow>
              <h2 className="mt-2 font-display text-xl font-semibold tracking-tight">
                {copy.simulatorHeading(track?.shortLabel)}
              </h2>
              <p className="mt-1.5 text-sm text-text-secondary">{copy.simulatorDescription}</p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Link to="/register" className={buttonStyles({ size: 'lg' })}>
                {copy.startPracticeCta}
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
              {track && (
                <Link
                  to={`/interviews/${track.slug}`}
                  className={buttonStyles({ variant: 'secondary', size: 'lg' })}
                >
                  {copy.aboutSimulatorCta}
                </Link>
              )}
            </div>
          </Card>

          <section className="mt-14 border-t border-border pt-10">
            <Eyebrow>{copy.otherGuidesEyebrow}</Eyebrow>
            <div className="mt-4 grid gap-4 sm:grid-cols-3">
              {otherGuides.map((other) => (
                <Link
                  key={other.slug}
                  to={`/questions/${other.slug}`}
                  className="rounded-lg border border-border bg-surface p-4 transition-colors hover:border-accent"
                >
                  <p className="font-mono text-[11px] text-accent">{other.categoryLabel}</p>
                  <p className="mt-1.5 font-display text-sm font-semibold leading-snug">
                    {other.title}
                  </p>
                </Link>
              ))}
            </div>
          </section>
        </article>
      </main>

      <LandingFooter />
    </div>
  )
}
