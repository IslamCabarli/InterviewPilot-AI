import { GITHUB_URL } from '../../lib/links'
import Logo from '../Logo'

export default function LandingFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-6 py-8 sm:flex-row sm:items-center">
        <Logo />
        <nav aria-label="Alt menyu" className="flex flex-wrap items-center gap-6 text-xs text-text-secondary">
          <a href="#features" className="transition-colors hover:text-text-primary">
            Xüsusiyyətlər
          </a>
          <a href="#how" className="transition-colors hover:text-text-primary">
            Necə işləyir
          </a>
          <a href="#faq" className="transition-colors hover:text-text-primary">
            Suallar
          </a>
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-text-primary"
          >
            GitHub
          </a>
          <span>© {new Date().getFullYear()} InterviewPilot AI · MIT lisenziyası</span>
        </nav>
      </div>
    </footer>
  )
}