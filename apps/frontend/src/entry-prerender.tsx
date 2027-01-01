/* eslint-disable react-refresh/only-export-components */
import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { MotionConfig } from 'framer-motion'
import { StaticRouter } from 'react-router'
import App from './App'
import { useAuthStore } from './auth/authStore'
import { useLocaleStore } from './i18n/localeStore'
import { PUBLIC_SITEMAP_ROUTES, getPageSeo } from './lib/seo'

export { PUBLIC_SITEMAP_ROUTES, getPageSeo }

export function renderPrerenderRoute(url: string): string {
  useAuthStore.setState({ hasSession: false })
  useLocaleStore.setState({
    locale: url === '/en' ? 'en' : url === '/ru' ? 'ru' : 'az',
  })
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
        enabled: false,
      },
    },
  })

  return renderToString(
    <StrictMode>
      <QueryClientProvider client={queryClient}>
        <StaticRouter location={url}>
          <MotionConfig reducedMotion="always">
            <App />
          </MotionConfig>
        </StaticRouter>
      </QueryClientProvider>
    </StrictMode>,
  )
}
