import { CreditCard, LayoutDashboard, Mic, Settings, User, type LucideIcon } from 'lucide-react'

export interface NavItemConfig {
  to: string
  label: string
  mobileLabel?: string
  icon: LucideIcon
  matches: (pathname: string) => boolean
}

export const navItems: NavItemConfig[] = [
  {
    to: '/dashboard',
    label: 'Dashboard',
    mobileLabel: 'Əsas',
    icon: LayoutDashboard,
    matches: (pathname) => pathname === '/dashboard',
  },
  {
    to: '/interview',
    label: 'Müsahibə',
    mobileLabel: 'Müsahibə',
    icon: Mic,
    // Hesabat səhifəsi də müsahibə bölməsinə aiddir
    matches: (pathname) => pathname === '/interview' || pathname.startsWith('/interviews/'),
  },
  {
    to: '/profile',
    label: 'Profil',
    mobileLabel: 'Profil',
    icon: User,
    matches: (pathname) => pathname === '/profile',
  },
  {
    to: '/billing',
    label: 'Billing',
    mobileLabel: 'Plan',
    icon: CreditCard,
    matches: (pathname) => pathname.startsWith('/billing'),
  },
  {
    to: '/settings',
    label: 'Tənzimləmələr',
    mobileLabel: 'Ayarlar',
    icon: Settings,
    matches: (pathname) => pathname === '/settings',
  },
]