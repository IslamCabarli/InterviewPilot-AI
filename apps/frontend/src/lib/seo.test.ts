import { describe, expect, it } from 'vitest'
import { PUBLIC_SITEMAP_ROUTES, applyPageSeo, getPageSeo } from './seo'

describe('seo', () => {
  it('marks multilingual landing pages as indexable with canonical URLs and hreflang alternates', () => {
    const az = getPageSeo('/')
    expect(az.title).toBe('InterviewPilot AI — AI ilə texniki müsahibə təcrübəsi')
    expect(az.robots).toContain('index, follow')
    expect(az.canonicalUrl).toBe('https://interviewpilotai.tech/')
    expect(az.lang).toBe('az')
    expect(az.alternates).toHaveLength(4)

    const en = getPageSeo('/en')
    expect(en.canonicalUrl).toBe('https://interviewpilotai.tech/en')
    expect(en.lang).toBe('en')
    expect(en.ogLocale).toBe('en_US')

    const ru = getPageSeo('/ru')
    expect(ru.canonicalUrl).toBe('https://interviewpilotai.tech/ru')
    expect(ru.lang).toBe('ru')
    expect(ru.ogLocale).toBe('ru_RU')
  })

  it('resolves SEO metadata for role tracks, question guides, pricing, legal, and share links', () => {
    const backend = getPageSeo('/interviews/backend')
    expect(backend.robots).toContain('index, follow')
    expect(backend.canonicalUrl).toBe('https://interviewpilotai.tech/interviews/backend')
    expect(backend.title).toContain('Backend')
    expect(backend.jsonLd).toBeDefined()

    const guide = getPageSeo('/questions/backend-laravel-sql-musahibe-suallari')
    expect(guide.robots).toContain('index, follow')
    expect(guide.canonicalUrl).toBe(
      'https://interviewpilotai.tech/questions/backend-laravel-sql-musahibe-suallari',
    )

    const pricing = getPageSeo('/pricing')
    expect(pricing.canonicalUrl).toBe('https://interviewpilotai.tech/pricing')

    const share = getPageSeo('/share/AbCdEf123456789012345678')
    expect(share.robots).toContain('index, follow')
    expect(share.canonicalUrl).toBe('https://interviewpilotai.tech/share/AbCdEf123456789012345678')

    expect(PUBLIC_SITEMAP_ROUTES.length).toBeGreaterThanOrEqual(17)
  })

  it('marks auth pages as noindex, follow without canonical', () => {
    for (const path of ['/login', '/register', '/forgot-password', '/reset-password']) {
      const seo = getPageSeo(path)
      expect(seo.robots).toBe('noindex, follow')
      expect(seo.canonicalUrl).toBeNull()
    }
  })

  it('marks private and unknown routes as noindex, nofollow', () => {
    for (const path of [
      '/dashboard',
      '/interview',
      '/interviews/42/report',
      '/interviews/unknown-role',
      '/questions/unknown-guide',
      '/settings',
      '/missing',
    ]) {
      const seo = getPageSeo(path)
      expect(seo.robots).toBe('noindex, nofollow')
      expect(seo.canonicalUrl).toBeNull()
    }
  })

  it('updates document head meta, lang, hreflang, and canonical tags on applyPageSeo', () => {
    applyPageSeo('/en')
    expect(document.documentElement.lang).toBe('en')
    expect(document.head.querySelector('meta[name="robots"]')?.getAttribute('content')).toContain(
      'index, follow',
    )
    expect(document.head.querySelector('link[rel="canonical"]')?.getAttribute('href')).toBe(
      'https://interviewpilotai.tech/en',
    )
    expect(
      document.head.querySelectorAll('link[rel="alternate"][hreflang]').length,
    ).toBe(4)

    applyPageSeo('/dashboard')
    expect(document.head.querySelector('meta[name="robots"]')?.getAttribute('content')).toBe(
      'noindex, nofollow',
    )
    expect(document.head.querySelector('link[rel="canonical"]')).toBeNull()
    expect(document.head.querySelectorAll('link[rel="alternate"][hreflang]').length).toBe(0)
  })
})
