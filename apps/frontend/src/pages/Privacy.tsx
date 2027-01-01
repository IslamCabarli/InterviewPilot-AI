import LandingFooter from '../components/landing/LandingFooter'
import LandingHeader from '../components/landing/LandingHeader'
import SkipLink from '../components/SkipLink'
import { Eyebrow } from '../components/ui'
import { usePublicTranslations } from '../i18n/usePublicTranslations'

export default function Privacy() {
  const { locale, t } = usePublicTranslations()
  const copy = t.privacy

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
            <section className="space-y-2">
              <h2 className="font-display text-lg font-semibold text-text-primary">
                {copy.section1Heading}
              </h2>
              <p>{copy.section1Body}</p>
            </section>

            <section className="space-y-2">
              <h2 className="font-display text-lg font-semibold text-text-primary">
                {copy.section2Heading}
              </h2>
              <ul className="list-disc space-y-1.5 pl-5">
                {copy.section2Items.map((item) => (
                  <li key={item.label}>
                    <strong className="text-text-primary">{item.label}</strong> {item.text}
                  </li>
                ))}
              </ul>
            </section>

            <section className="space-y-2">
              <h2 className="font-display text-lg font-semibold text-text-primary">
                {copy.section3Heading}
              </h2>
              <p>{copy.section3Body}</p>
            </section>

            <section className="space-y-2">
              <h2 className="font-display text-lg font-semibold text-text-primary">
                {copy.section4Heading}
              </h2>
              <p>{copy.section4Body}</p>
            </section>

            <section className="space-y-2">
              <h2 className="font-display text-lg font-semibold text-text-primary">
                {copy.section5Heading}
              </h2>
              <p>{copy.section5Body}</p>
            </section>

            <section className="space-y-2">
              <h2 className="font-display text-lg font-semibold text-text-primary">
                {copy.section6Heading}
              </h2>
              <p>
                {copy.section6BeforeStrong}{' '}
                <strong className="text-text-primary">{copy.section6Strong}</strong>{' '}
                {copy.section6AfterStrong}
              </p>
            </section>
          </div>
        </article>
      </main>

      <LandingFooter />
    </div>
  )
}
