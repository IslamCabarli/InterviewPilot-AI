import { matchPath } from 'react-router'
import { INTERVIEW_TRACKS, getInterviewTrackBySlug } from '../data/interviewTracks'
import { LANDING_CONTENT, type PublicLocale } from '../data/landingContent'
import { QUESTION_GUIDES, getQuestionGuideBySlug } from '../data/questionGuides'

export const SITE_NAME = 'InterviewPilot AI'
export const DEFAULT_SITE_URL = 'https://interviewpilotai.tech'

export const DEFAULT_DESCRIPTION =
  'InterviewPilot AI ilə texniki müsahibəyə hazırlaş. Azərbaycan, İngilis və Rus dillərində səsli AI müsahibəçi, Live Coding tapşırıqları, CV əsasında suallar və ətraflı qiymətləndirmə hesabatı.'

const INDEX_ROBOTS = 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
const AUTH_ROBOTS = 'noindex, follow'
const PRIVATE_ROBOTS = 'noindex, nofollow'

export interface AlternateLink {
  hrefLang: string
  href: string
}

export interface PageSeo {
  title: string
  description: string
  robots: string
  canonicalUrl: string | null
  lang: PublicLocale
  ogLocale: 'az_AZ' | 'en_US' | 'ru_RU'
  alternates: AlternateLink[]
  jsonLd?: Record<string, unknown>
}

interface RouteSeoConfig {
  path: string
  title: string
  description: string
  robots: string
  canonical?: boolean
  lang?: PublicLocale
  ogLocale?: 'az_AZ' | 'en_US' | 'ru_RU'
  hasHreflang?: boolean
}

const staticRouteConfigs: RouteSeoConfig[] = [
  {
    path: '/',
    title: `${SITE_NAME} — AI ilə texniki müsahibə təcrübəsi`,
    description: DEFAULT_DESCRIPTION,
    robots: INDEX_ROBOTS,
    canonical: true,
    lang: 'az',
    ogLocale: 'az_AZ',
    hasHreflang: true,
  },
  {
    path: '/en',
    title: `${SITE_NAME} — Voice AI Mock Interviews & Live Coding Practice`,
    description:
      'Practice realistic voice AI technical interviews and hands-on Live Coding challenges across Backend, Frontend, Fullstack, DevOps, System Design, and HR — tailored to your CV.',
    robots: INDEX_ROBOTS,
    canonical: true,
    lang: 'en',
    ogLocale: 'en_US',
    hasHreflang: true,
  },
  {
    path: '/ru',
    title: `${SITE_NAME} — ИИ-тренажёр технических собеседований и Live Coding`,
    description:
      'Готовьтесь к техническим собеседованиям с голосовым ИИ-интервьюером и задачами Live Coding: Backend, Frontend, Fullstack, DevOps, System Design и HR с адаптацией под ваше резюме (CV).',
    robots: INDEX_ROBOTS,
    canonical: true,
    lang: 'ru',
    ogLocale: 'ru_RU',
    hasHreflang: true,
  },
  {
    path: '/pricing',
    title: `Qiymətlər və Planlar (Free & Pro) · ${SITE_NAME}`,
    description:
      'InterviewPilot AI Free və Pro planlarını müqayisə et. Pulsuz başla və ya səsli AI müsahibə, CV fərdiləşdirməsi və ayda 20 tam hesabat üçün Pro plana keç.',
    robots: INDEX_ROBOTS,
    canonical: true,
  },
  {
    path: '/questions',
    title: `Texniki Müsahibə Sualları və Cavabları Bankı · ${SITE_NAME}`,
    description:
      'Azərbaycan dilində Backend (Laravel, SQL), Frontend (React, TypeScript), System Design və HR (STAR metodu) üzrə ən çox verilən müsahibə sualları və ideal cavablar.',
    robots: INDEX_ROBOTS,
    canonical: true,
  },
  {
    path: '/privacy',
    title: `Məxfilik Siyasəti · ${SITE_NAME}`,
    description:
      'InterviewPilot AI məxfilik siyasəti: hesab, səs, CV və müsahibə hesabatı məlumatlarının qorunması və istifadəçi hüquqları.',
    robots: INDEX_ROBOTS,
    canonical: true,
  },
  {
    path: '/terms',
    title: `İstifadə Şərtləri · ${SITE_NAME}`,
    description: 'InterviewPilot AI platformasının istifadə şərtləri, plan qaydaları və hüquqi müddəalar.',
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

export const PUBLIC_SITEMAP_ROUTES: {
  path: string
  changefreq: 'weekly' | 'monthly'
  priority: string
}[] = [
  { path: '/', changefreq: 'weekly', priority: '1.0' },
  { path: '/en', changefreq: 'weekly', priority: '0.9' },
  { path: '/ru', changefreq: 'weekly', priority: '0.9' },
  ...INTERVIEW_TRACKS.map((track) => ({
    path: `/interviews/${track.slug}`,
    changefreq: 'weekly' as const,
    priority: '0.9',
  })),
  { path: '/questions', changefreq: 'weekly', priority: '0.8' },
  ...QUESTION_GUIDES.map((guide) => ({
    path: `/questions/${guide.slug}`,
    changefreq: 'monthly' as const,
    priority: '0.8',
  })),
  { path: '/pricing', changefreq: 'monthly', priority: '0.8' },
  { path: '/privacy', changefreq: 'monthly', priority: '0.4' },
  { path: '/terms', changefreq: 'monthly', priority: '0.4' },
]

export function getSiteUrl(overrideSiteUrl?: string): string {
  const configured =
    overrideSiteUrl?.trim() ||
    (typeof import.meta !== 'undefined' ? import.meta.env?.VITE_SITE_URL?.trim() : undefined)
  if (configured) return configured.replace(/\/+$/, '')
  return DEFAULT_SITE_URL
}

function buildLandingAlternates(siteUrl: string): AlternateLink[] {
  return [
    { hrefLang: 'az', href: `${siteUrl}/` },
    { hrefLang: 'en', href: `${siteUrl}/en` },
    { hrefLang: 'ru', href: `${siteUrl}/ru` },
    { hrefLang: 'x-default', href: `${siteUrl}/` },
  ]
}

function buildLandingJsonLd(locale: PublicLocale, siteUrl: string): Record<string, unknown> {
  const content = LANDING_CONTENT[locale]
  const pageUrl = locale === 'az' ? `${siteUrl}/` : `${siteUrl}/${locale}`

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${siteUrl}/#organization`,
        name: SITE_NAME,
        url: `${siteUrl}/`,
        logo: {
          '@type': 'ImageObject',
          url: `${siteUrl}/icon-512.png`,
          width: 512,
          height: 512,
        },
        sameAs: ['https://github.com/IslamCabarli/InterviewPilot-AI'],
      },
      {
        '@type': 'WebSite',
        '@id': `${siteUrl}/#website`,
        name: SITE_NAME,
        alternateName: 'InterviewPilot',
        url: `${siteUrl}/`,
        inLanguage: ['az', 'en', 'ru'],
        publisher: { '@id': `${siteUrl}/#organization` },
      },
      {
        '@type': 'SoftwareApplication',
        '@id': `${pageUrl}#app`,
        name: SITE_NAME,
        applicationCategory: 'EducationalApplication',
        operatingSystem: 'Web',
        url: pageUrl,
        image: `${siteUrl}/og-image.png`,
        description: content.hero.subtitle,
        inLanguage: ['az', 'en', 'ru'],
        featureList: content.featuresSection.items.map((f) => f.title),
        offers: [
          {
            '@type': 'Offer',
            name: 'Free',
            price: '0',
            priceCurrency: 'USD',
            availability: 'https://schema.org/InStock',
          },
          {
            '@type': 'Offer',
            name: 'Pro Monthly',
            price: '2.99',
            priceCurrency: 'USD',
            availability: 'https://schema.org/InStock',
          },
        ],
        publisher: { '@id': `${siteUrl}/#organization` },
      },
      {
        '@type': 'FAQPage',
        '@id': `${pageUrl}#faq`,
        mainEntity: content.faqSection.items.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer,
          },
        })),
      },
    ],
  }
}

export function getPageSeo(pathname: string, overrideSiteUrl?: string): PageSeo {
  const siteUrl = getSiteUrl(overrideSiteUrl)
  const normalizedPath = pathname === '/' ? '/' : pathname.replace(/\/+$/, '')

  // Dynamic interview track SEO routes (/interviews/backend, etc.)
  const trackMatch = matchPath({ path: '/interviews/:slug', end: true }, normalizedPath)
  if (trackMatch?.params.slug) {
    const track = getInterviewTrackBySlug(trackMatch.params.slug)
    if (track) {
      const canonicalUrl = `${siteUrl}/interviews/${track.slug}`
      return {
        title: track.seoTitle,
        description: track.seoDescription,
        robots: INDEX_ROBOTS,
        canonicalUrl,
        lang: 'az',
        ogLocale: 'az_AZ',
        alternates: [],
        jsonLd: {
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Ana səhifə', item: `${siteUrl}/` },
                { '@type': 'ListItem', position: 2, name: track.name, item: canonicalUrl },
              ],
            },
            {
              '@type': 'FAQPage',
              mainEntity: track.sampleQuestions.map((q) => ({
                '@type': 'Question',
                name: q.question,
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: q.whatAiChecks,
                },
              })),
            },
          ],
        },
      }
    }
  }

  // Dynamic question guide SEO routes (/questions/:slug)
  const guideMatch = matchPath({ path: '/questions/:slug', end: true }, normalizedPath)
  if (guideMatch?.params.slug) {
    const guide = getQuestionGuideBySlug(guideMatch.params.slug)
    if (guide) {
      const canonicalUrl = `${siteUrl}/questions/${guide.slug}`
      return {
        title: guide.seoTitle,
        description: guide.seoDescription,
        robots: INDEX_ROBOTS,
        canonicalUrl,
        lang: 'az',
        ogLocale: 'az_AZ',
        alternates: [],
        jsonLd: {
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Ana səhifə', item: `${siteUrl}/` },
                { '@type': 'ListItem', position: 2, name: 'Sual bankı', item: `${siteUrl}/questions` },
                { '@type': 'ListItem', position: 3, name: guide.title, item: canonicalUrl },
              ],
            },
            {
              '@type': 'Article',
              headline: guide.title,
              description: guide.seoDescription,
              dateModified: guide.updatedAt,
              inLanguage: 'az',
              author: { '@type': 'Organization', name: SITE_NAME, url: `${siteUrl}/` },
            },
            {
              '@type': 'FAQPage',
              mainEntity: guide.items.map((item) => ({
                '@type': 'Question',
                name: item.question,
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: `${item.shortAnswer} ${item.keyPoints.join(' ')}`,
                },
              })),
            },
          ],
        },
      }
    }
  }

  // Public shared report route (/share/:token)
  const shareMatch = matchPath({ path: '/share/:token', end: true }, normalizedPath)
  if (shareMatch?.params.token) {
    const token = shareMatch.params.token
    const canonicalUrl = `${siteUrl}/share/${token}`
    return {
      title: `AI Texniki Müsahibə Sertifikatı · ${SITE_NAME}`,
      description:
        'InterviewPilot AI vasitəsilə tamamlanmış texniki müsahibə qiymətləndirmə nəticəsi və bacarıq bölgüsü.',
      robots: INDEX_ROBOTS,
      canonicalUrl,
      lang: 'az',
      ogLocale: 'az_AZ',
      alternates: [],
    }
  }

  const match = staticRouteConfigs.find((route) =>
    matchPath({ path: route.path, end: true }, normalizedPath),
  )

  if (!match) {
    return {
      title: `Səhifə tapılmadı · ${SITE_NAME}`,
      description: 'Axtardığınız səhifə tapılmadı.',
      robots: PRIVATE_ROBOTS,
      canonicalUrl: null,
      lang: 'az',
      ogLocale: 'az_AZ',
      alternates: [],
    }
  }

  const lang = match.lang ?? 'az'
  const ogLocale = match.ogLocale ?? 'az_AZ'
  const canonicalUrl = match.canonical
    ? `${siteUrl}${normalizedPath === '/' ? '/' : normalizedPath}`
    : null

  return {
    title: match.title,
    description: match.description,
    robots: match.robots,
    canonicalUrl,
    lang,
    ogLocale,
    alternates: match.hasHreflang ? buildLandingAlternates(siteUrl) : [],
    jsonLd: match.hasHreflang ? buildLandingJsonLd(lang, siteUrl) : undefined,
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

function syncAlternates(alternates: AlternateLink[]): void {
  document.head
    .querySelectorAll<HTMLLinkElement>('link[rel="alternate"][hreflang]')
    .forEach((el) => el.remove())

  for (const alt of alternates) {
    const link = document.createElement('link')
    link.setAttribute('rel', 'alternate')
    link.setAttribute('hreflang', alt.hrefLang)
    link.setAttribute('href', alt.href)
    document.head.appendChild(link)
  }
}

function syncJsonLd(jsonLd?: Record<string, unknown>): void {
  const existing = document.head.querySelector<HTMLScriptElement>(
    'script[type="application/ld+json"][data-seo-schema]',
  )
  if (!jsonLd) {
    existing?.remove()
    return
  }
  const script = existing ?? document.createElement('script')
  script.type = 'application/ld+json'
  script.setAttribute('data-seo-schema', 'true')
  script.textContent = JSON.stringify(jsonLd)
  if (!existing) {
    document.head.appendChild(script)
  }
}

export function applyPageSeo(pathname: string): PageSeo {
  const seo = getPageSeo(pathname)
  const pageUrl = seo.canonicalUrl ?? `${getSiteUrl()}${pathname === '/' ? '/' : pathname}`

  document.documentElement.lang = seo.lang
  document.title = seo.title
  upsertMeta('name', 'description', seo.description)
  upsertMeta('name', 'robots', seo.robots)
  upsertMeta('property', 'og:title', seo.title)
  upsertMeta('property', 'og:description', seo.description)
  upsertMeta('property', 'og:url', pageUrl)
  upsertMeta('property', 'og:locale', seo.ogLocale)
  upsertMeta('name', 'twitter:title', seo.title)
  upsertMeta('name', 'twitter:description', seo.description)
  syncCanonical(seo.canonicalUrl)
  syncAlternates(seo.alternates)
  syncJsonLd(seo.jsonLd)

  return seo
}
