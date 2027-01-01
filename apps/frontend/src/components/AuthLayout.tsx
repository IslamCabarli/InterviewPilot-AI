import type { ReactNode } from 'react'
import { Check } from 'lucide-react'
import { usePublicTranslations } from '../i18n/usePublicTranslations'
import Logo from './Logo'
import SkipLink from './SkipLink'
import { LanguageSwitcher, ThemeToggle } from './ui'

interface AuthLayoutProps {
  title: string
  subtitle: string
  children: ReactNode
  footer: ReactNode
}

export default function AuthLayout({ title, subtitle, children, footer }: AuthLayoutProps) {
  const { locale, t } = usePublicTranslations()
  const copy = t.auth.layout
  const homePath = locale === 'az' ? '/' : `/${locale}`

  return (
    <div className="grid min-h-screen lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]" lang={locale}>
      <SkipLink />

      <aside className="relative hidden overflow-hidden border-r border-border bg-surface-muted lg:flex lg:flex-col lg:justify-between lg:p-12">
        <Logo to={homePath} />

        <div className="relative z-10 max-w-md">
          <p className="font-display text-3xl font-semibold leading-tight tracking-tight">
            {copy.tagline}
          </p>

          <ul className="mt-8 space-y-3">
            {copy.points.map((point) => (
              <li key={point} className="flex items-start gap-3 text-sm text-text-secondary">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden />
                {point}
              </li>
            ))}
          </ul>
        </div>

        <p className="relative z-10 font-mono text-xs text-text-secondary">{copy.license}</p>

        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-40 -left-32 h-[28rem] w-[28rem] rounded-full border border-border"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-24 -left-16 h-80 w-80 rounded-full border border-border"
        />
      </aside>

      <main id="main" tabIndex={-1} className="flex flex-col outline-none">
        <div className="flex items-center justify-between px-6 py-5 sm:px-10">
          <Logo to={homePath} className="lg:invisible" />
          <div className="flex items-center gap-2">
            <LanguageSwitcher />
            <ThemeToggle />
          </div>
        </div>

        <div className="flex flex-1 items-center justify-center px-6 pb-16 sm:px-10">
          <div className="w-full max-w-sm">
            <h1 className="font-display text-2xl font-semibold tracking-tight">{title}</h1>
            <p className="mt-1.5 text-sm text-text-secondary">{subtitle}</p>
            <div className="mt-8">{children}</div>
            <p className="mt-6 text-center text-sm text-text-secondary">{footer}</p>
          </div>
        </div>
      </main>
    </div>
  )
}