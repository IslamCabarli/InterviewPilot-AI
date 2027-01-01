import { Link, useLocation } from 'react-router'
import { getInterviewTracks } from '../../data/interviewTracks'
import { LANDING_CONTENT, type PublicLocale } from '../../data/landingContent'
import { useLocaleStore } from '../../i18n/localeStore'
import { GITHUB_URL } from '../../lib/links'
import Logo from '../Logo'

const FOOTER_LOCALES: { code: PublicLocale; label: string; to: string }[] = [
  { code: 'az', label: 'Azərbaycanca', to: '/' },
  { code: 'en', label: 'English', to: '/en' },
  { code: 'ru', label: 'Русский', to: '/ru' },
]

export default function LandingFooter({ locale }: { locale?: PublicLocale }) {
  const { pathname } = useLocation()
  const storeLocale = useLocaleStore((s) => s.locale)
  const setLocale = useLocaleStore((s) => s.setLocale)
  const activeLocale = locale ?? storeLocale
  const copy = LANDING_CONTENT[activeLocale].nav
  const tracks = getInterviewTracks(activeLocale)
  const homePath = activeLocale === 'az' ? '/' : `/${activeLocale}`
  const isLandingRoute = pathname === '/' || pathname === '/en' || pathname === '/ru'

  return (
    <footer className="border-t border-border bg-surface/40">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-3">
            <Logo to={homePath} />
            <p className="max-w-xs text-xs leading-relaxed text-text-secondary">
              {copy.footerTagline}
            </p>
            <div className="flex items-center gap-3 pt-1 text-xs text-text-secondary">
              {FOOTER_LOCALES.map((item, idx) => {
                const active = item.code === activeLocale
                return (
                  <span key={item.code} className="inline-flex items-center gap-3">
                    {idx > 0 && <span>·</span>}
                    {isLandingRoute ? (
                      <Link
                        to={item.to}
                        lang={item.code}
                        onClick={() => setLocale(item.code)}
                        className={active ? 'font-medium text-text-primary' : 'hover:text-text-primary'}
                      >
                        {item.label}
                      </Link>
                    ) : (
                      <button
                        type="button"
                        lang={item.code}
                        onClick={() => setLocale(item.code)}
                        className={active ? 'font-medium text-text-primary' : 'hover:text-text-primary'}
                      >
                        {item.label}
                      </button>
                    )}
                  </span>
                )
              })}
            </div>
          </div>

          <div>
            <p className="font-display text-xs font-semibold uppercase tracking-wider text-text-primary">
              {copy.tracks}
            </p>
            <ul className="mt-3 space-y-2 text-xs text-text-secondary">
              {tracks.map((track) => (
                <li key={track.slug}>
                  <Link
                    to={`/interviews/${track.slug}`}
                    className="transition-colors hover:text-text-primary"
                  >
                    {track.shortLabel} {copy.footerTrackSuffix}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-display text-xs font-semibold uppercase tracking-wider text-text-primary">
              {copy.footerResources}
            </p>
            <ul className="mt-3 space-y-2 text-xs text-text-secondary">
              <li>
                <Link to="/questions" className="transition-colors hover:text-text-primary">
                  {copy.questions}
                </Link>
              </li>
              <li>
                <Link to="/pricing" className="transition-colors hover:text-text-primary">
                  {copy.pricing}
                </Link>
              </li>
              <li>
                <Link to="/troubleshooting" className="transition-colors hover:text-text-primary">
                  {copy.troubleshooting}
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition-colors hover:text-text-primary">
                  {copy.contact}
                </Link>
              </li>
              <li>
                <a
                  href={GITHUB_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="transition-colors hover:text-text-primary"
                >
                  GitHub
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="font-display text-xs font-semibold uppercase tracking-wider text-text-primary">
              {copy.footerLegal}
            </p>
            <ul className="mt-3 space-y-2 text-xs text-text-secondary">
              <li>
                <Link to="/privacy" className="transition-colors hover:text-text-primary">
                  {copy.privacy}
                </Link>
              </li>
              <li>
                <Link to="/terms" className="transition-colors hover:text-text-primary">
                  {copy.terms}
                </Link>
              </li>
              <li>
                <Link to="/login" className="transition-colors hover:text-text-primary">
                  {copy.login}
                </Link>
              </li>
              <li>
                <Link to="/register" className="transition-colors hover:text-text-primary">
                  {copy.start}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <nav
          aria-label={copy.footerAriaLabel}
          className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-border pt-6 text-xs text-text-secondary sm:flex-row sm:items-center"
        >
          <span>
            © {new Date().getFullYear()} InterviewPilot AI · {copy.copyright}
          </span>
          <span>interviewpilotai.tech</span>
        </nav>
      </div>
    </footer>
  )
}