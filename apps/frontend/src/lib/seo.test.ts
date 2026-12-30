import { describe, expect, it } from 'vitest'
import { applyPageSeo, getPageSeo } from './seo'

describe('seo', () => {
  it('marks the landing page as indexable with a canonical URL', () => {
    const seo = getPageSeo('/')

    expect(seo.title).toBe('InterviewPilot AI — AI ilə texniki müsahibə təcrübəsi')
    expect(seo.robots).toContain('index, follow')
    expect(seo.canonicalUrl).toBe('https://interviewpilotai.tech/')
  })

  it('marks auth pages as noindex, follow without canonical', () => {
    for (const path of ['/login', '/register', '/forgot-password', '/reset-password']) {
      const seo = getPageSeo(path)
      expect(seo.robots).toBe('noindex, follow')
      expect(seo.canonicalUrl).toBeNull()
    }
  })

  it('marks private and 404 routes as noindex, nofollow', () => {
    for (const path of ['/dashboard', '/interview', '/interviews/42/report', '/settings', '/missing']) {
      const seo = getPageSeo(path)
      expect(seo.robots).toBe('noindex, nofollow')
      expect(seo.canonicalUrl).toBeNull()
    }
  })

  it('updates document head meta and canonical tags on applyPageSeo', () => {
    applyPageSeo('/')
    expect(document.head.querySelector('meta[name="robots"]')?.getAttribute('content')).toContain(
      'index, follow',
    )
    expect(document.head.querySelector('link[rel="canonical"]')?.getAttribute('href')).toBe(
      'https://interviewpilotai.tech/',
    )
    expect(document.head.querySelector('meta[property="og:url"]')?.getAttribute('content')).toBe(
      'https://interviewpilotai.tech/',
    )

    applyPageSeo('/dashboard')
    expect(document.head.querySelector('meta[name="robots"]')?.getAttribute('content')).toBe(
      'noindex, nofollow',
    )
    expect(document.head.querySelector('link[rel="canonical"]')).toBeNull()
  })
})
