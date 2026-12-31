import { CreditCard, LayoutDashboard, Mic, Settings, User, type LucideIcon } from 'lucide-react'
import type { AppTranslations } from '../../i18n/appTranslations'

export interface NavItemConfig {
  to: string
  label: string
  mobileLabel?: string
  icon: LucideIcon
  matches: (pathname: string) => boolean
}

export function getNavItems(t: AppTranslations): NavItemConfig[] {
  return [
    {
      to: '/dashboard',
      label: t.nav.dashboard,
      mobileLabel: t.nav.dashboardMobile,
      icon: LayoutDashboard,
      matches: (pathname) => pathname === '/dashboard',
    },
    {
      to: '/interview',
      label: t.nav.interview,
      mobileLabel: t.nav.interviewMobile,
      icon: Mic,
      // Hesabat səhifəsi də müsahibə bölməsinə aiddir
      matches: (pathname) => pathname === '/interview' || pathname.startsWith('/interviews/'),
    },
    {
      to: '/profile',
      label: t.nav.profile,
      mobileLabel: t.nav.profileMobile,
      icon: User,
      matches: (pathname) => pathname === '/profile',
    },
    {
      to: '/billing',
      label: t.nav.billing,
      mobileLabel: t.nav.billingMobile,
      icon: CreditCard,
      matches: (pathname) => pathname.startsWith('/billing'),
    },
    {
      to: '/settings',
      label: t.nav.settings,
      mobileLabel: t.nav.settingsMobile,
      icon: Settings,
      matches: (pathname) => pathname === '/settings',
    },
  ]
}