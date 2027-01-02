import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router'
import { useLocaleStore } from '../i18n/localeStore'
import { trackPageView } from '../lib/analytics'
import { applyPageSeo } from '../lib/seo'

export default function RouteEffects() {
  const { pathname } = useLocation()
  const locale = useLocaleStore((s) => s.locale)
  const previousPath = useRef<string | null>(null)
  const announcerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const { title } = applyPageSeo(pathname, locale)
    trackPageView(pathname, title)

    const navigated = previousPath.current !== null && previousPath.current !== pathname
    previousPath.current = pathname
    if (!navigated) return

    if (announcerRef.current) announcerRef.current.textContent = title
    document.getElementById('main')?.focus({ preventScroll: true })
  }, [pathname, locale])

  return <div ref={announcerRef} role="status" aria-live="polite" className="sr-only" />
}