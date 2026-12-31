import { useAppTranslations } from '../i18n/useAppTranslations'

export default function LoadingScreen() {
  const { t } = useAppTranslations()
  return (
    <div role="status" aria-label={t.common.loading} className="flex min-h-dvh items-center justify-center bg-bg">
      <div aria-hidden className="h-5 w-5 animate-spin rounded-full border-2 border-border border-t-accent" />
    </div>
  )
}