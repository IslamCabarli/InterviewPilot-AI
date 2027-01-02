import { useQuery } from '@tanstack/react-query'
import { usePublicTranslations } from '../i18n/usePublicTranslations'
import { trackEvent } from '../lib/analytics'
import { api } from '../lib/axios'

const LABELS = {
  az: {
    button: 'Google ilə davam et',
    divider: 'və ya',
  },
  en: {
    button: 'Continue with Google',
    divider: 'or',
  },
  ru: {
    button: 'Продолжить с Google',
    divider: 'или',
  },
} as const

export default function GoogleAuthButton({ mode }: { mode: 'login' | 'register' }) {
  const { locale } = usePublicTranslations()
  const copy = LABELS[locale]

  const { data } = useQuery({
    queryKey: ['auth', 'providers'],
    queryFn: async () => {
      const res = await api.get<{ google?: boolean }>('/auth/providers')
      return res.data
    },
    staleTime: 5 * 60 * 1000,
    retry: false,
  })

  if (!data?.google) {
    return null
  }

  const base = (api.defaults.baseURL ?? '/api').replace(/\/+$/, '')
  const href = `${base}/auth/google/redirect`

  return (
    <div className="mb-5">
      <a
        href={href}
        onClick={() => trackEvent('google_auth_click', { mode })}
        className="flex h-10 w-full items-center justify-center gap-2.5 rounded-md border border-border bg-bg px-4 text-sm font-medium text-text-primary transition-colors hover:bg-surface-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      >
        <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
          <path
            fill="#4285F4"
            d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.51h6.47a5.53 5.53 0 0 1-2.4 3.63v3.01h3.88c2.27-2.09 3.54-5.17 3.54-8.88Z"
          />
          <path
            fill="#34A853"
            d="M12 24c3.24 0 5.95-1.07 7.94-2.91l-3.88-3.01c-1.07.72-2.45 1.15-4.06 1.15-3.12 0-5.77-2.11-6.72-4.95H1.28v3.1A12 12 0 0 0 12 24Z"
          />
          <path
            fill="#FBBC05"
            d="M5.28 14.28a7.21 7.21 0 0 1 0-4.56v-3.1H1.28a12 12 0 0 0 0 10.76l4-3.1Z"
          />
          <path
            fill="#EA4335"
            d="M12 4.77c1.76 0 3.34.61 4.58 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.28 6.62l4 3.1C6.23 6.88 8.88 4.77 12 4.77Z"
          />
        </svg>
        <span>{copy.button}</span>
      </a>

      <div className="mt-5 flex items-center gap-3 text-xs text-text-secondary">
        <span className="h-px flex-1 bg-border" />
        <span>{copy.divider}</span>
        <span className="h-px flex-1 bg-border" />
      </div>
    </div>
  )
}
