import { ArrowRight, BookOpen } from 'lucide-react'
import { Link } from 'react-router'
import LandingFooter from '../components/landing/LandingFooter'
import LandingHeader from '../components/landing/LandingHeader'
import SkipLink from '../components/SkipLink'
import { Badge, Card, Eyebrow } from '../components/ui'
import { buttonStyles } from '../components/ui/buttonStyles'
import { getInterviewTracks } from '../data/interviewTracks'
import { getQuestionGuides } from '../data/questionGuides'
import { usePublicTranslations } from '../i18n/usePublicTranslations'

export default function QuestionsHub() {
  const { locale, t } = usePublicTranslations()
  const copy = t.questionsHub
  const guides = getQuestionGuides(locale)
  const tracks = getInterviewTracks(locale)

  return (
    <div className="min-h-screen bg-bg" lang={locale}>
      <SkipLink />
      <LandingHeader isSubpage />

      <main id="main" tabIndex={-1} className="outline-none">
        <section className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
          <Eyebrow>{copy.eyebrow}</Eyebrow>
          <h1 className="mt-3 max-w-3xl font-display text-3xl font-semibold tracking-tight sm:text-5xl">
            {copy.title}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-text-secondary">
            {copy.subtitle}
          </p>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {guides.map((guide) => (
              <Card key={guide.slug} className="flex flex-col justify-between p-7">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <Badge tone="accent">{guide.categoryLabel}</Badge>
                    <span className="font-mono text-xs text-text-secondary">
                      {guide.readingTime} · {copy.topicsCount(guide.items.length)}
                    </span>
                  </div>

                  <h2 className="mt-4 font-display text-xl font-semibold leading-snug tracking-tight">
                    <Link
                      to={`/questions/${guide.slug}`}
                      className="transition-colors hover:text-accent"
                    >
                      {guide.title}
                    </Link>
                  </h2>

                  <p className="mt-3 text-sm leading-relaxed text-text-secondary">{guide.intro}</p>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
                  <Link
                    to={`/questions/${guide.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:underline"
                  >
                    <BookOpen className="h-4 w-4" aria-hidden />
                    {copy.readQaCta}
                  </Link>
                  <Link
                    to={`/interviews/${guide.trackSlug}`}
                    className="text-xs text-text-secondary hover:text-text-primary"
                  >
                    {copy.goToSimulatorCta}
                  </Link>
                </div>
              </Card>
            ))}
          </div>

          <div className="mt-16 border-t border-border pt-12">
            <Eyebrow>{copy.liveSimEyebrow}</Eyebrow>
            <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight">
              {copy.liveSimHeading}
            </h2>
            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {tracks.map((track) => (
                <Link
                  key={track.slug}
                  to={`/interviews/${track.slug}`}
                  className="flex items-center justify-between rounded-lg border border-border bg-surface p-4 transition-colors hover:border-accent"
                >
                  <div>
                    <p className="font-display text-sm font-semibold">
                      {track.shortLabel} {copy.trackCardSuffix}
                    </p>
                    <p className="mt-0.5 text-xs text-text-secondary">
                      {track.hasLiveCoding ? copy.voiceAndLiveCoding : copy.voiceAndScenario}
                    </p>
                  </div>
                  <ArrowRight className="h-4 w-4 text-accent" aria-hidden />
                </Link>
              ))}
            </div>

            <div className="mt-10">
              <Link to="/register" className={buttonStyles({ size: 'lg' })}>
                {copy.startFreeCta}
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <LandingFooter />
    </div>
  )
}
