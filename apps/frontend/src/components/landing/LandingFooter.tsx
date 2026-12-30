import { Link } from 'react-router'
import { LANDING_CONTENT, type PublicLocale } from '../../data/landingContent'
import { INTERVIEW_TRACKS } from '../../data/interviewTracks'
import { GITHUB_URL } from '../../lib/links'
import Logo from '../Logo'

export default function LandingFooter({ locale = 'az' }: { locale?: PublicLocale }) {
  const copy = LANDING_CONTENT[locale].nav

  return (
    <footer className="border-t border-border bg-surface/40">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-3">
            <Logo />
            <p className="max-w-xs text-xs leading-relaxed text-text-secondary">
              InterviewPilot AI — Səsli AI müsahibəçi, Live Coding və CV-yə uyğun texniki müsahibə hazırlığı.
            </p>
            <div className="flex items-center gap-3 pt-1 text-xs text-text-secondary">
              <Link to="/" lang="az" className="hover:text-text-primary">
                Azərbaycanca
              </Link>
              <span>·</span>
              <Link to="/en" lang="en" className="hover:text-text-primary">
                English
              </Link>
              <span>·</span>
              <Link to="/ru" lang="ru" className="hover:text-text-primary">
                Русский
              </Link>
            </div>
          </div>

          <div>
            <p className="font-display text-xs font-semibold uppercase tracking-wider text-text-primary">
              {copy.tracks}
            </p>
            <ul className="mt-3 space-y-2 text-xs text-text-secondary">
              {INTERVIEW_TRACKS.map((track) => (
                <li key={track.slug}>
                  <Link
                    to={`/interviews/${track.slug}`}
                    className="transition-colors hover:text-text-primary"
                  >
                    {track.shortLabel} Müsahibə
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-display text-xs font-semibold uppercase tracking-wider text-text-primary">
              Resurslar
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
              Hüquqi & Hesab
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