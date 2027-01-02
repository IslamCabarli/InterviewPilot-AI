declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: (...args: unknown[]) => void
    clarity?: ((...args: unknown[]) => void) & { q?: unknown[][] }
  }
}

const GA_ID = (import.meta.env.VITE_GA_MEASUREMENT_ID ?? '').trim()
const CLARITY_ID = (import.meta.env.VITE_CLARITY_PROJECT_ID ?? '').trim()

let initialized = false

function isValidGaId(id: string): boolean {
  return /^G-[A-Z0-9]+$/i.test(id)
}

function isValidClarityId(id: string): boolean {
  return /^[a-z0-9]+$/i.test(id)
}

export function initAnalytics(): void {
  if (initialized || typeof window === 'undefined' || typeof document === 'undefined') {
    return
  }
  initialized = true

  if (isValidGaId(GA_ID)) {
    window.dataLayer = window.dataLayer || []
    window.gtag = function gtag(...args: unknown[]) {
      window.dataLayer?.push(args)
    }
    window.gtag('js', new Date())
    window.gtag('config', GA_ID, { send_page_view: false })

    const script = document.createElement('script')
    script.async = true
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`
    document.head.appendChild(script)
  }

  if (isValidClarityId(CLARITY_ID)) {
    const clarityFn = ((...args: unknown[]) => {
      clarityFn.q = clarityFn.q || []
      clarityFn.q.push(args)
    }) as ((...args: unknown[]) => void) & { q?: unknown[][] }
    window.clarity = window.clarity || clarityFn

    const script = document.createElement('script')
    script.async = true
    script.src = `https://www.clarity.ms/tag/${encodeURIComponent(CLARITY_ID)}`
    document.head.appendChild(script)
  }
}

export function trackPageView(pathname: string, title?: string): void {
  if (typeof window === 'undefined') return
  initAnalytics()

  if (isValidGaId(GA_ID) && typeof window.gtag === 'function') {
    window.gtag('event', 'page_view', {
      page_path: pathname,
      page_title: title ?? document.title,
      page_location: window.location.href,
    })
  }
}

export function trackEvent(
  eventName: string,
  params?: Record<string, string | number | boolean>,
): void {
  if (typeof window === 'undefined') return
  initAnalytics()

  if (isValidGaId(GA_ID) && typeof window.gtag === 'function') {
    window.gtag('event', eventName, params ?? {})
  }

  if (isValidClarityId(CLARITY_ID) && typeof window.clarity === 'function') {
    window.clarity('event', eventName)
  }
}
