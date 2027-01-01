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

const OG_LOCALES: Record<PublicLocale, 'az_AZ' | 'en_US' | 'ru_RU'> = {
  az: 'az_AZ',
  en: 'en_US',
  ru: 'ru_RU',
}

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

interface LocalizedTitleDesc {
  title: string
  description: string
}

interface RouteSeoConfig {
  path: string
  copy: Record<PublicLocale, LocalizedTitleDesc>
  robots: string
  canonical?: boolean
  fixedLang?: PublicLocale
  hasHreflang?: boolean
}

const staticRouteConfigs: RouteSeoConfig[] = [
  {
    path: '/',
    copy: {
      az: {
        title: `${SITE_NAME} — AI ilə texniki müsahibə təcrübəsi`,
        description: DEFAULT_DESCRIPTION,
      },
      en: {
        title: `${SITE_NAME} — Voice AI Mock Interviews & Live Coding Practice`,
        description:
          'Practice realistic voice AI technical interviews and hands-on Live Coding challenges across Backend, Frontend, Fullstack, DevOps, System Design, and HR — tailored to your CV.',
      },
      ru: {
        title: `${SITE_NAME} — ИИ-тренажёр технических собеседований и Live Coding`,
        description:
          'Готовьтесь к техническим собеседованиям с голосовым ИИ-интервьюером и задачами Live Coding: Backend, Frontend, Fullstack, DevOps, System Design и HR с адаптацией под ваше резюме (CV).',
      },
    },
    robots: INDEX_ROBOTS,
    canonical: true,
    fixedLang: 'az',
    hasHreflang: true,
  },
  {
    path: '/en',
    copy: {
      az: {
        title: `${SITE_NAME} — Voice AI Mock Interviews & Live Coding Practice`,
        description:
          'Practice realistic voice AI technical interviews and hands-on Live Coding challenges across Backend, Frontend, Fullstack, DevOps, System Design, and HR — tailored to your CV.',
      },
      en: {
        title: `${SITE_NAME} — Voice AI Mock Interviews & Live Coding Practice`,
        description:
          'Practice realistic voice AI technical interviews and hands-on Live Coding challenges across Backend, Frontend, Fullstack, DevOps, System Design, and HR — tailored to your CV.',
      },
      ru: {
        title: `${SITE_NAME} — Voice AI Mock Interviews & Live Coding Practice`,
        description:
          'Practice realistic voice AI technical interviews and hands-on Live Coding challenges across Backend, Frontend, Fullstack, DevOps, System Design, and HR — tailored to your CV.',
      },
    },
    robots: INDEX_ROBOTS,
    canonical: true,
    fixedLang: 'en',
    hasHreflang: true,
  },
  {
    path: '/ru',
    copy: {
      az: {
        title: `${SITE_NAME} — ИИ-тренажёр технических собеседований и Live Coding`,
        description:
          'Готовьтесь к техническим собеседованиям с голосовым ИИ-интервьюером и задачами Live Coding: Backend, Frontend, Fullstack, DevOps, System Design и HR с адаптацией под ваше резюме (CV).',
      },
      en: {
        title: `${SITE_NAME} — ИИ-тренажёр технических собеседований и Live Coding`,
        description:
          'Готовьтесь к техническим собеседованиям с голосовым ИИ-интервьюером и задачами Live Coding: Backend, Frontend, Fullstack, DevOps, System Design и HR с адаптацией под ваше резюме (CV).',
      },
      ru: {
        title: `${SITE_NAME} — ИИ-тренажёр технических собеседований и Live Coding`,
        description:
          'Готовьтесь к техническим собеседованиям с голосовым ИИ-интервьюером и задачами Live Coding: Backend, Frontend, Fullstack, DevOps, System Design и HR с адаптацией под ваше резюме (CV).',
      },
    },
    robots: INDEX_ROBOTS,
    canonical: true,
    fixedLang: 'ru',
    hasHreflang: true,
  },
  {
    path: '/pricing',
    copy: {
      az: {
        title: `Qiymətlər və Planlar (Free & Pro) · ${SITE_NAME}`,
        description:
          'InterviewPilot AI Free və Pro planlarını müqayisə et. Pulsuz başla və ya səsli AI müsahibə, CV fərdiləşdirməsi və ayda 20 tam hesabat üçün Pro plana keç.',
      },
      en: {
        title: `Pricing & Plans (Free & Pro) · ${SITE_NAME}`,
        description:
          'Compare InterviewPilot AI Free and Pro plans. Start free or upgrade to Pro for voice AI mock interviews, CV personalization, and 20 full monthly reports.',
      },
      ru: {
        title: `Цены и тарифы (Free & Pro) · ${SITE_NAME}`,
        description:
          'Сравните тарифы InterviewPilot AI Free и Pro. Начните бесплатно или перейдите на Pro ради голосовых ИИ-интервью, вопросов по CV и 20 полных отчётов в месяц.',
      },
    },
    robots: INDEX_ROBOTS,
    canonical: true,
  },
  {
    path: '/questions',
    copy: {
      az: {
        title: `Texniki Müsahibə Sualları və Cavabları Bankı · ${SITE_NAME}`,
        description:
          'Azərbaycan dilində Backend (Laravel, SQL), Frontend (React, TypeScript), System Design və HR (STAR metodu) üzrə ən çox verilən müsahibə sualları və ideal cavablar.',
      },
      en: {
        title: `Technical Interview Questions & Ideal Answers · ${SITE_NAME}`,
        description:
          'Most asked Backend (Laravel, SQL), Frontend (React, TypeScript), System Design, and HR (STAR method) interview questions with concise ideal answers.',
      },
      ru: {
        title: `Банк вопросов и ответов для собеседований · ${SITE_NAME}`,
        description:
          'Самые частые вопросы на собеседованиях Backend (Laravel, SQL), Frontend (React, TypeScript), System Design и HR (метод STAR) с идеальными ответами.',
      },
    },
    robots: INDEX_ROBOTS,
    canonical: true,
  },
  {
    path: '/privacy',
    copy: {
      az: {
        title: `Məxfilik Siyasəti · ${SITE_NAME}`,
        description:
          'InterviewPilot AI məxfilik siyasəti: hesab, səs, CV və müsahibə hesabatı məlumatlarının qorunması və istifadəçi hüquqları.',
      },
      en: {
        title: `Privacy Policy · ${SITE_NAME}`,
        description:
          'InterviewPilot AI Privacy Policy: how we protect your account, voice, CV, and interview report data, third-party AI processing, and your deletion rights.',
      },
      ru: {
        title: `Политика конфиденциальности · ${SITE_NAME}`,
        description:
          'Политика конфиденциальности InterviewPilot AI: защита данных аккаунта, голоса, CV и отчётов, сторонние ИИ-сервисы и права пользователей.',
      },
    },
    robots: INDEX_ROBOTS,
    canonical: true,
  },
  {
    path: '/terms',
    copy: {
      az: {
        title: `İstifadə Şərtləri · ${SITE_NAME}`,
        description: 'InterviewPilot AI platformasının istifadə şərtləri, plan qaydaları, geri qaytarma siyasəti və əlaqə.',
      },
      en: {
        title: `Terms of Service · ${SITE_NAME}`,
        description: 'InterviewPilot AI Terms of Service, subscription plans, 7-day refund policy, and contact details.',
      },
      ru: {
        title: `Условия использования · ${SITE_NAME}`,
        description: 'Условия использования InterviewPilot AI, тарифы, политика возврата средств и контакты.',
      },
    },
    robots: INDEX_ROBOTS,
    canonical: true,
  },
  {
    path: '/troubleshooting',
    copy: {
      az: {
        title: `Troubleshooting · ${SITE_NAME}`,
        description:
          'InterviewPilot AI-də mikrofon, səsli müsahibə (STT/TTS), hesab girişi, CV yükləmə və Pro plan problemlərinin həll yolları.',
      },
      en: {
        title: `Troubleshooting · ${SITE_NAME}`,
        description:
          'Step-by-step troubleshooting guide for microphone, voice AI playback, interview resume, account verification, and CV upload on InterviewPilot AI.',
      },
      ru: {
        title: `Решение проблем · ${SITE_NAME}`,
        description:
          'Пошаговое руководство по решению проблем с микрофоном, озвучкой ИИ, входом в аккаунт и загрузкой резюме в InterviewPilot AI.',
      },
    },
    robots: INDEX_ROBOTS,
    canonical: true,
  },
  {
    path: '/contact',
    copy: {
      az: {
        title: `Əlaqə və İradlar · ${SITE_NAME}`,
        description:
          'InterviewPilot AI komandasına irad, texniki problem, təklif və ya sualınızı birbaşa göndərin.',
      },
      en: {
        title: `Contact & Feedback · ${SITE_NAME}`,
        description:
          'Contact the InterviewPilot AI team directly to report bugs, share feedback, or ask about Pro plans.',
      },
      ru: {
        title: `Контакты и отзывы · ${SITE_NAME}`,
        description:
          'Свяжитесь с командой InterviewPilot AI напрямую: сообщите об ошибке, оставьте замечание или задайте вопрос.',
      },
    },
    robots: INDEX_ROBOTS,
    canonical: true,
  },
  {
    path: '/login',
    copy: {
      az: {
        title: `Daxil ol · ${SITE_NAME}`,
        description: 'InterviewPilot AI hesabına daxil ol və AI texniki müsahibə məşqlərinə davam et.',
      },
      en: {
        title: `Sign in · ${SITE_NAME}`,
        description: 'Sign in to your InterviewPilot AI account and continue your AI technical interview practice.',
      },
      ru: {
        title: `Вход · ${SITE_NAME}`,
        description: 'Войдите в аккаунт InterviewPilot AI и продолжите подготовку к техническим собеседованиям.',
      },
    },
    robots: AUTH_ROBOTS,
  },
  {
    path: '/register',
    copy: {
      az: {
        title: `Qeydiyyat · ${SITE_NAME}`,
        description:
          'Pulsuz InterviewPilot AI hesabı yarat və səsli AI müsahibəçi ilə texniki müsahibəyə hazırlaş.',
      },
      en: {
        title: `Sign up · ${SITE_NAME}`,
        description:
          'Create a free InterviewPilot AI account and practice technical interviews with a voice AI interviewer.',
      },
      ru: {
        title: `Регистрация · ${SITE_NAME}`,
        description:
          'Создайте бесплатный аккаунт InterviewPilot AI и готовьтесь к техническим собеседованиям с голосовым ИИ.',
      },
    },
    robots: AUTH_ROBOTS,
  },
  {
    path: '/forgot-password',
    copy: {
      az: {
        title: `Şifrəni bərpa et · ${SITE_NAME}`,
        description: 'InterviewPilot AI hesabının şifrəsini bərpa et.',
      },
      en: {
        title: `Reset password · ${SITE_NAME}`,
        description: 'Reset your InterviewPilot AI account password.',
      },
      ru: {
        title: `Восстановление пароля · ${SITE_NAME}`,
        description: 'Восстановите пароль от вашего аккаунта InterviewPilot AI.',
      },
    },
    robots: AUTH_ROBOTS,
  },
  {
    path: '/reset-password',
    copy: {
      az: {
        title: `Yeni şifrə · ${SITE_NAME}`,
        description: 'InterviewPilot AI hesabın üçün yeni şifrə təyin et.',
      },
      en: {
        title: `New password · ${SITE_NAME}`,
        description: 'Set a new password for your InterviewPilot AI account.',
      },
      ru: {
        title: `Новый пароль · ${SITE_NAME}`,
        description: 'Установите новый пароль для вашего аккаунта InterviewPilot AI.',
      },
    },
    robots: AUTH_ROBOTS,
  },
  {
    path: '/dashboard',
    copy: {
      az: {
        title: `Dashboard · ${SITE_NAME}`,
        description: 'Müsahibə statistikaların, bacarıq radarı və irəliləyişin.',
      },
      en: {
        title: `Dashboard · ${SITE_NAME}`,
        description: 'Your interview statistics, skill radar, and progress.',
      },
      ru: {
        title: `Dashboard · ${SITE_NAME}`,
        description: 'Ваша статистика собеседований, радар навыков и прогресс.',
      },
    },
    robots: PRIVATE_ROBOTS,
  },
  {
    path: '/interview',
    copy: {
      az: {
        title: `Müsahibə · ${SITE_NAME}`,
        description: 'AI müsahibəçi ilə real vaxtda səsli və ya yazılı texniki müsahibə sessiyası.',
      },
      en: {
        title: `Interview · ${SITE_NAME}`,
        description: 'Real-time voice or text technical interview session with an AI interviewer.',
      },
      ru: {
        title: `Собеседование · ${SITE_NAME}`,
        description: 'Голосовая или текстовая сессия технического интервью с ИИ в реальном времени.',
      },
    },
    robots: PRIVATE_ROBOTS,
  },
  {
    path: '/interviews/:id/report',
    copy: {
      az: {
        title: `Müsahibə hesabatı · ${SITE_NAME}`,
        description: 'Müsahibə balı, güclü və zəif tərəflər və tövsiyə olunan mövzular.',
      },
      en: {
        title: `Interview Report · ${SITE_NAME}`,
        description: 'Interview score, strengths, areas to improve, and recommended topics.',
      },
      ru: {
        title: `Отчёт о собеседовании · ${SITE_NAME}`,
        description: 'Итоговый балл, сильные и слабые стороны и рекомендуемые темы.',
      },
    },
    robots: PRIVATE_ROBOTS,
  },
  {
    path: '/profile',
    copy: {
      az: {
        title: `Profil · ${SITE_NAME}`,
        description: 'Profil məlumatları və CV idarəetməsi.',
      },
      en: {
        title: `Profile · ${SITE_NAME}`,
        description: 'Profile details and CV management.',
      },
      ru: {
        title: `Профиль · ${SITE_NAME}`,
        description: 'Данные профиля и управление резюме (CV).',
      },
    },
    robots: PRIVATE_ROBOTS,
  },
  {
    path: '/settings',
    copy: {
      az: {
        title: `Tənzimləmələr · ${SITE_NAME}`,
        description: 'Hesab, səs və görünüş tənzimləmələri.',
      },
      en: {
        title: `Settings · ${SITE_NAME}`,
        description: 'Account, voice, language, and appearance settings.',
      },
      ru: {
        title: `Настройки · ${SITE_NAME}`,
        description: 'Настройки аккаунта, голоса, языка и темы оформления.',
      },
    },
    robots: PRIVATE_ROBOTS,
  },
  {
    path: '/ui',
    copy: {
      az: { title: `UI Kit · ${SITE_NAME}`, description: 'InterviewPilot AI UI komponentləri.' },
      en: { title: `UI Kit · ${SITE_NAME}`, description: 'InterviewPilot AI UI components.' },
      ru: { title: `UI Kit · ${SITE_NAME}`, description: 'UI-компоненты InterviewPilot AI.' },
    },
    robots: PRIVATE_ROBOTS,
  },
  {
    path: '/billing',
    copy: {
      az: {
        title: `Billing · ${SITE_NAME}`,
        description: 'Abunəlik planları və ödəniş idarəetməsi.',
      },
      en: {
        title: `Billing · ${SITE_NAME}`,
        description: 'Subscription plans and billing management.',
      },
      ru: {
        title: `Тарифы и оплата · ${SITE_NAME}`,
        description: 'Управление подпиской и тарифами.',
      },
    },
    robots: PRIVATE_ROBOTS,
  },
  {
    path: '/billing/success',
    copy: {
      az: { title: `Ödəniş təsdiqi · ${SITE_NAME}`, description: 'Ödəniş təsdiqi.' },
      en: { title: `Payment confirmation · ${SITE_NAME}`, description: 'Payment confirmation.' },
      ru: { title: `Подтверждение оплаты · ${SITE_NAME}`, description: 'Подтверждение оплаты.' },
    },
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
  { path: '/troubleshooting', changefreq: 'monthly', priority: '0.6' },
  { path: '/contact', changefreq: 'monthly', priority: '0.6' },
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

export function getPageSeo(
  pathname: string,
  overrideSiteUrl?: string,
  locale: PublicLocale = 'az',
): PageSeo {
  const siteUrl = getSiteUrl(overrideSiteUrl)
  const normalizedPath = pathname === '/' ? '/' : pathname.replace(/\/+$/, '')

  // Dynamic interview track SEO routes (/interviews/backend, etc.)
  const trackMatch = matchPath({ path: '/interviews/:slug', end: true }, normalizedPath)
  if (trackMatch?.params.slug) {
    const track = getInterviewTrackBySlug(trackMatch.params.slug, locale)
    if (track) {
      const canonicalUrl = `${siteUrl}/interviews/${track.slug}`
      const homeLabel = locale === 'en' ? 'Home' : locale === 'ru' ? 'Главная' : 'Ana səhifə'
      return {
        title: track.seoTitle,
        description: track.seoDescription,
        robots: INDEX_ROBOTS,
        canonicalUrl,
        lang: locale,
        ogLocale: OG_LOCALES[locale],
        alternates: [],
        jsonLd: {
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: homeLabel, item: `${siteUrl}/` },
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
    const guide = getQuestionGuideBySlug(guideMatch.params.slug, locale)
    if (guide) {
      const canonicalUrl = `${siteUrl}/questions/${guide.slug}`
      const homeLabel = locale === 'en' ? 'Home' : locale === 'ru' ? 'Главная' : 'Ana səhifə'
      const hubLabel =
        locale === 'en' ? 'Question Bank' : locale === 'ru' ? 'Банк вопросов' : 'Sual bankı'
      return {
        title: guide.seoTitle,
        description: guide.seoDescription,
        robots: INDEX_ROBOTS,
        canonicalUrl,
        lang: locale,
        ogLocale: OG_LOCALES[locale],
        alternates: [],
        jsonLd: {
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: homeLabel, item: `${siteUrl}/` },
                { '@type': 'ListItem', position: 2, name: hubLabel, item: `${siteUrl}/questions` },
                { '@type': 'ListItem', position: 3, name: guide.title, item: canonicalUrl },
              ],
            },
            {
              '@type': 'Article',
              headline: guide.title,
              description: guide.seoDescription,
              dateModified: guide.updatedAt,
              inLanguage: locale,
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
    const shareMeta: Record<PublicLocale, LocalizedTitleDesc> = {
      az: {
        title: `AI Texniki Müsahibə Sertifikatı · ${SITE_NAME}`,
        description:
          'InterviewPilot AI vasitəsilə tamamlanmış texniki müsahibə qiymətləndirmə nəticəsi və bacarıq bölgüsü.',
      },
      en: {
        title: `AI Technical Interview Certificate · ${SITE_NAME}`,
        description:
          'Verified technical interview score and skill breakdown completed with InterviewPilot AI.',
      },
      ru: {
        title: `Сертификат технического ИИ-собеседования · ${SITE_NAME}`,
        description:
          'Подтверждённый результат технического собеседования и разбор навыков в InterviewPilot AI.',
      },
    }
    return {
      title: shareMeta[locale].title,
      description: shareMeta[locale].description,
      robots: INDEX_ROBOTS,
      canonicalUrl,
      lang: locale,
      ogLocale: OG_LOCALES[locale],
      alternates: [],
    }
  }

  const match = staticRouteConfigs.find((route) =>
    matchPath({ path: route.path, end: true }, normalizedPath),
  )

  if (!match) {
    const notFoundMeta: Record<PublicLocale, LocalizedTitleDesc> = {
      az: { title: `Səhifə tapılmadı · ${SITE_NAME}`, description: 'Axtardığınız səhifə tapılmadı.' },
      en: { title: `Page not found · ${SITE_NAME}`, description: 'The requested page could not be found.' },
      ru: { title: `Страница не найдена · ${SITE_NAME}`, description: 'Запрошенная страница не найдена.' },
    }
    return {
      title: notFoundMeta[locale].title,
      description: notFoundMeta[locale].description,
      robots: PRIVATE_ROBOTS,
      canonicalUrl: null,
      lang: locale,
      ogLocale: OG_LOCALES[locale],
      alternates: [],
    }
  }

  const lang = match.fixedLang ?? locale
  const ogLocale = OG_LOCALES[lang]
  const canonicalUrl = match.canonical
    ? `${siteUrl}${normalizedPath === '/' ? '/' : normalizedPath}`
    : null
  const localized = match.copy[lang]

  return {
    title: localized.title,
    description: localized.description,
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

export function applyPageSeo(pathname: string, locale: PublicLocale = 'az'): PageSeo {
  const seo = getPageSeo(pathname, undefined, locale)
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
