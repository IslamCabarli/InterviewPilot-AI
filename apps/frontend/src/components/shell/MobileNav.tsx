import { Link, useLocation } from 'react-router'
import { useAppTranslations } from '../../i18n/useAppTranslations'
import { cn } from '../../lib/cn'
import { getNavItems } from './navItems'

export default function MobileNav() {
  const { pathname } = useLocation()
  const { t } = useAppTranslations()
  const navItems = getNavItems(t)

  return (
    <nav
      aria-label={t.nav.mobileAriaLabel}
      className="shrink-0 border-t border-border bg-surface pb-[env(safe-area-inset-bottom)] md:hidden"
    >
      <ul className="grid grid-cols-5">
        {navItems.map((item) => {
          const active = item.matches(pathname)
          const Icon = item.icon

          return (
            <li key={item.to} className="min-w-0">
              <Link
                to={item.to}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'relative flex flex-col items-center justify-center gap-1 px-1 py-2 text-[10px] font-medium transition-colors',
                  'focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent',
                  active ? 'text-accent' : 'text-text-secondary hover:text-text-primary',
                )}
              >
                {active && (
                  <span
                    aria-hidden
                    className="absolute top-0 left-1/2 h-0.5 w-8 -translate-x-1/2 rounded-full bg-accent"
                  />
                )}
                <Icon className="h-5 w-5 shrink-0" aria-hidden />
                <span className="max-w-full truncate">{item.mobileLabel ?? item.label}</span>
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}