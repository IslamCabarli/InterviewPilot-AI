import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router'
import { useAppTranslations } from '../../i18n/useAppTranslations'
import Logo from '../Logo'
import { LanguageSwitcher, ThemeToggle } from '../ui'
import { buttonStyles } from '../ui/buttonStyles'
import UserMenu from './UserMenu'

export default function Topbar({ focusMode = false }: { focusMode?: boolean }) {
  const { t } = useAppTranslations()

  return (
    <header className="flex h-14 shrink-0 items-center gap-3 border-b border-border bg-bg px-4 sm:px-6">
      {focusMode ? (
        <div className="flex items-center gap-2 sm:gap-3">
          <Link
            to="/dashboard"
            className={buttonStyles({ variant: 'ghost', size: 'sm', className: '-ml-2 h-9 px-2.5 text-sm' })}
          >
            <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden />
            <span>{t.nav.dashboard}</span>
          </Link>
          <span aria-hidden className="hidden h-4 w-px bg-border sm:block" />
          <div className="hidden sm:block">
            <Logo />
          </div>
        </div>
      ) : (
        <div className="md:hidden">
          <Logo />
        </div>
      )}

      <div className="ml-auto flex items-center gap-2 sm:gap-3">
        <LanguageSwitcher />
        <div className="hidden sm:block">
          <ThemeToggle />
        </div>
        <UserMenu />
      </div>
    </header>
  )
}