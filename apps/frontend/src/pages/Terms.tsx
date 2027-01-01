import LandingFooter from '../components/landing/LandingFooter'
import LandingHeader from '../components/landing/LandingHeader'
import SkipLink from '../components/SkipLink'
import { Eyebrow } from '../components/ui'
import { usePublicTranslations } from '../i18n/usePublicTranslations'

export default function Terms() {
  const { locale, t } = usePublicTranslations()
  const copy = t.terms

  return (
    <div className="min-h-screen bg-bg" lang={locale}>
      <SkipLink />
      <LandingHeader isSubpage />

      <main id="main" tabIndex={-1} className="outline-none">
        <article className="mx-auto max-w-3xl px-6 py-16">
          <Eyebrow>{copy.eyebrow}</Eyebrow>
          <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            {copy.title}
          </h1>
          <p className="mt-2 font-mono text-xs text-text-secondary">{copy.lastUpdated}</p>

          <div className="mt-8 space-y-6 text-sm leading-relaxed text-text-secondary">
            {copy.sections.map((section) => (
              <section key={section.heading} className="space-y-2">
                <h2 className="font-display text-lg font-semibold text-text-primary">
                  {section.heading}
                </h2>
                <p>{section.body}</p>
              </section>
            ))}

            <section className="space-y-2">
              <h2 className="font-display text-lg font-semibold text-text-primary">
                {copy.contactHeading}
              </h2>
              <p>
                {copy.contactIntro}{' '}
                <a
                  href={`mailto:${copy.contactEmail}`}
                  className="font-medium text-accent underline-offset-4 hover:underline"
                >
                  {copy.contactEmail}
                </a>
                .
              </p>
            </section>
          </div>
        </article>
      </main>

      <LandingFooter />
    </div>
  )
}
