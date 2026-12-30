import { matchPath } from 'react-router'

export const SITE_NAME = 'InterviewPilot AI'
export const DEFAULT_SITE_URL = 'https://interviewpilotai.tech'

export const DEFAULT_DESCRIPTION =
  'InterviewPilot AI ilə texniki müsahibəyə hazırlaş. Səslə danış, AI müsahibəçi real vaxtda Backend, Frontend, DevOps, System Design və HR sualları versin, CV-nə uyğun qiymətləndirmə hesabatı hazırlasın.'

const INDEX_ROBOTS = 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
const AUTH_ROBOTS = 'noindex, follow'
const PRIVATE_ROBOTS = 'noindex, nofollow'

export interface PageSeo {
  title: string
  description: string
  robots: string
  canonicalUrl: string | null
}

interface RouteSeoConfig {
  path: string
  title: string
  description: string
  robots: string
  canonical?: boolean
}

const routeConfigs: RouteSeoConfig[] = [
  {
    path: '/',
    title: `${SITE_NAME} — AI ilə texniki müsahibə təcrübəsi`,
    description: DEFAULT_DESCRIPTION,
    robots: INDEX_ROBOTS,
    canonical: true,
  },
  {
    path: '/login',
    title: `Daxil ol · ${SITE_NAME}`,
    description: 'InterviewPilot AI hesabına daxil ol və AI texniki müsahibə məşqlərinə davam et.',
    robots: AUTH_ROBOTS,
  },
  {
    path: '/register',
    title: `Qeydiyyat · ${SITE_NAME}`,
    description:
      'Pulsuz InterviewPilot AI hesabı yarat və səsli AI müsahibəçi ilə texniki müsahibəyə hazırlaş.',
    robots: AUTH_ROBOTS,
  },
  {
    path: '/forgot-password',
    title: `Şifrəni bərpa et · ${SITE_NAME}`,
    description: 'InterviewPilot AI hesabının şifrəsini bərpa et.',
    robots: AUTH_ROBOTS,
  },
  {
    path: '/reset-password',
    title: `Yeni şifrə · ${SITE_NAME}`,
    description: 'InterviewPilot AI hesabın üçün yeni şifrə təyin et.',
    robots: AUTH_ROBOTS,
  },
  {
    path: '/dashboard',
    title: `Dashboard · ${SITE_NAME}`,
    description: 'Müsahibə statistikaların, bacarıq radarı və irəliləyişin.',
    robots: PRIVATE_ROBOTS,
  },
  {
    path: '/interview',
    title: `Müsahibə · ${SITE_NAME}`,
    description: 'AI müsahibəçi ilə real vaxtda səsli və ya yazılı texniki müsahibə sessiyası.',
    robots: PRIVATE_ROBOTS,
  },
  {
    path: '/interviews/:id/report',
    title: `Müsahibə hesabatı · ${SITE_NAME}`,
    description: 'Müsahibə balı, güclü və zəif tərəflər və tövsiyə olunan mövzular.',
    robots: PRIVATE_ROBOTS,
  },
  {
    path: '/profile',
    title: `Profil · ${SITE_NAME}`,
    description: 'Profil məlumatları və CV idarəetməsi.',
    robots: PRIVATE_ROBOTS,
  },
  {
    path: '/settings',
    title: `Tənzimləmələr · ${SITE_NAME}`,
    description: 'Hesab, səs və görünüş tənzimləmələri.',
    robots: PRIVATE_ROBOTS,
  },
  {
    path: '/ui',
    title: `UI Kit · ${SITE_NAME}`,
    description: 'InterviewPilot AI UI komponentləri.',
    robots: PRIVATE_ROBOTS,
  },
  {
    path: '/billing',
    title: `Billing · ${SITE_NAME}`,
    description: 'Abunəlik planları və ödəniş idarəetməsi.',
    robots: PRIVATE_ROBOTS,
  },
  {
    path: '/billing/success',
    title: `Payment confirmation · ${SITE_NAME}`,
    description: 'Ödəniş təsdiqi.',
    robots: PRIVATE_ROBOTS,
  },
]

export function getSiteUrl(): string {
  const configured = import.meta.env.VITE_SITE_URL?.trim()
  if (configured) return configured.replace(/\/+$/, '')
  return DEFAULT_SITE_URL
}

export function getPageSeo(pathname: string): PageSeo {
  const normalizedPath = pathname === '/' ? '/' : pathname.replace(/\/+$/, '')
  const match = routeConfigs.find((route) =>
    matchPath({ path: route.path, end: true }, normalizedPath),
  )

  if (!match) {
    return {
      title: `Səhifə tapılmadı · ${SITE_NAME}`,
      description: 'Axtardığınız səhifə tapılmadı.',
      robots: PRIVATE_ROBOTS,
      canonicalUrl: null,
    }
  }

  return {
    title: match.title,
    description: match.description,
    robots: match.robots,
    canonicalUrl: match.canonical ? `${getSiteUrl()}${normalizedPath}` : null,
  }
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string): void {
  let tag = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
  if (!tag) {
    tag = document.createElement('meta')
    tag.setAttribute(attr, key)
    document.head.appendChild(tag)
  }
  tag.setAttribute('content', content)
}

function syncCanonical(canonicalUrl: string | null): void {
  const existing = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
  if (!canonicalUrl) {
    existing?.remove()
    return
  }
  if (existing) {
    existing.setAttribute('href', canonicalUrl)
    return
  }
  const link = document.createElement('link')
  link.setAttribute('rel', 'canonical')
  link.setAttribute('href', canonicalUrl)
  document.head.appendChild(link)
}

export function applyPageSeo(pathname: string): PageSeo {
  const seo = getPageSeo(pathname)
  const pageUrl = seo.canonicalUrl ?? `${getSiteUrl()}${pathname === '/' ? '/' : pathname}`

  document.title = seo.title
  upsertMeta('name', 'description', seo.description)
  upsertMeta('name', 'robots', seo.robots)
  upsertMeta('property', 'og:title', seo.title)
  upsertMeta('property', 'og:description', seo.description)
  upsertMeta('property', 'og:url', pageUrl)
  upsertMeta('name', 'twitter:title', seo.title)
  upsertMeta('name', 'twitter:description', seo.description)
  syncCanonical(seo.canonicalUrl)

  return seo
}
