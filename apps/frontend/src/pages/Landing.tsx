import Faq from '../components/landing/Faq'
import Features from '../components/landing/Features'
import FinalCta from '../components/landing/FinalCta'
import Hero from '../components/landing/Hero'
import HowItWorks from '../components/landing/HowItWorks'
import LandingFooter from '../components/landing/LandingFooter'
import LandingHeader from '../components/landing/LandingHeader'
import Tracks from '../components/landing/Tracks'
import SkipLink from '../components/SkipLink'
import type { PublicLocale } from '../data/landingContent'

export default function Landing({ locale = 'az' }: { locale?: PublicLocale }) {
  return (
    <div className="min-h-screen bg-bg" lang={locale}>
      <SkipLink />
      <LandingHeader locale={locale} />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero locale={locale} />
        <Features locale={locale} />
        <Tracks locale={locale} />
        <HowItWorks locale={locale} />
        <Faq locale={locale} />
        <FinalCta locale={locale} />
      </main>
      <LandingFooter locale={locale} />
    </div>
  )
}