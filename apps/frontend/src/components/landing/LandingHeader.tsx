import { Link } from 'react-router'
import { LANDING_CONTENT, type PublicLocale } from '../../data/landingContent'
import { useLocaleStore } from '../../i18n/localeStore'
import Logo from '../Logo'
import { ThemeToggle } from '../ui'
import { buttonStyles } from '../ui/buttonStyles'

const LOCALE_LINKS: { code: PublicLocale; label: string; to: string }[] = [
  { code: 'az', label: 'AZ', to: '/' },
  { code: 'en', label: 'EN', to: '/en' },
  { code: 'ru', label: 'RU', to: '/ru' },
]

export default function LandingHeader({
  locale,
  isSubpage = false,
}: {
  locale?: PublicLocale
  isSubpage?: boolean
}) {
  const storeLocale = useLocaleStore((s) => s.locale)
  const setLocale = useLocaleStore((s) => s.setLocale)
  const activeLocale = locale ?? storeLocale
  const copy = LANDING_CONTENT[activeLocale].nav
  const homePath = activeLocale === 'az' ? '/' : `/${activeLocale}`
  const homePrefix = isSubpage ? homePath : ''

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-bg/80 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <div className="flex items-center gap-8">
          <Logo to={homePath} />
          <nav aria-label={copy.mainAriaLabel} className="hidden items-center gap-5 lg:flex">
            <a
              href={`${homePrefix}#features`}
              className="text-sm text-text-secondary transition-colors hover:text-text-primary"
            >
              {copy.features}
            </a>
            <a
              href={`${homePrefix}#tracks`}
              className="text-sm text-text-secondary transition-colors hover:text-text-primary"
            >
              {copy.tracks}
            </a>
            <Link
              to="/questions"
              className="text-sm text-text-secondary transition-colors hover:text-text-primary"
            >
              {copy.questions}
            </Link>
            <Link
              to="/pricing"
              className="text-sm text-text-secondary transition-colors hover:text-text-primary"
            >
              {copy.pricing}
            </Link>
            <a
              href={`${homePrefix}#faq`}
              className="text-sm text-text-secondary transition-colors hover:text-text-primary"
            >
              {copy.faq}
            </a>
          </nav>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <nav
            aria-label={copy.languageSwitcherAriaLabel}
            className="inline-flex items-center rounded-md border border-border p-0.5 text-xs sm:mr-1"
          >
            {LOCALE_LINKS.map((item) => {
              const active = item.code === activeLocale
              const className = active
                ? 'rounded bg-surface-muted px-2 py-1 font-medium text-text-primary'
                : 'rounded px-2 py-1 text-text-secondary transition-colors hover:text-text-primary'

              if (isSubpage) {
                return (
                  <button
                    key={item.code}
                    type="button"
                    lang={item.code}
                    aria-pressed={active}
                    onClick={() => setLocale(item.code)}
                    className={className}
                  >
                    {item.label}
                  </button>
                )
              }

              return (
                <Link
                  key={item.code}
                  to={item.to}
                  lang={item.code}
                  aria-current={active ? 'page' : undefined}
                  onClick={() => setLocale(item.code)}
                  className={className}
                >
                  {item.label}
                </Link>
              )
            })}
          </nav>

          <div className="mr-1 hidden sm:block">
            <ThemeToggle />
          </div>
          <Link to="/login" className={buttonStyles({ variant: 'ghost', size: 'sm' })}>
            {copy.login}
          </Link>
          <Link to="/register" className={buttonStyles({ size: 'sm' })}>
            {copy.start}
          </Link>
        </div>
      </div>
    </header>
  )
}