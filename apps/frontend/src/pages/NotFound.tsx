import { Link } from 'react-router'
import { useAuth } from '../auth/useAuth'
import Logo from '../components/Logo'
import SkipLink from '../components/SkipLink'
import { LanguageSwitcher, ThemeToggle } from '../components/ui'
import { buttonStyles } from '../components/ui/buttonStyles'
import { usePublicTranslations } from '../i18n/usePublicTranslations'

export default function NotFound() {
  const { isAuthenticated } = useAuth()
  const { locale, t } = usePublicTranslations()
  const copy = t.notFound
  const homePath = locale === 'az' ? '/' : `/${locale}`

  return (
    <div className="flex min-h-dvh flex-col bg-bg" lang={locale}>
      <SkipLink />

      <header className="flex items-center justify-between px-6 py-5 sm:px-10">
        <Logo to={homePath} />
        <div className="flex items-center gap-2">
          <LanguageSwitcher />
          <ThemeToggle />
        </div>
      </header>

      <main
        id="main"
        tabIndex={-1}
        className="flex flex-1 flex-col items-center justify-center px-6 pb-24 text-center outline-none"
      >
        <p className="font-mono text-sm text-accent">404</p>
        <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight">{copy.title}</h1>
        <p className="mt-3 max-w-sm text-sm leading-relaxed text-text-secondary">
          {copy.description}
        </p>
        <Link
          to={isAuthenticated ? '/dashboard' : homePath}
          className={buttonStyles({ className: 'mt-8' })}
        >
          {isAuthenticated ? copy.backToDashboard : copy.backToHome}
        </Link>
      </main>
    </div>
  )
}