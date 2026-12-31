import { useAppTranslations } from '../i18n/useAppTranslations'

export default function SkipLink() {
  const { t } = useAppTranslations()
  return (
    <a
      href="#main"
      className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:border focus:border-border focus:bg-surface focus:px-4 focus:py-2 focus:text-sm"
    >
      {t.common.skipToContent}
    </a>
  )
}