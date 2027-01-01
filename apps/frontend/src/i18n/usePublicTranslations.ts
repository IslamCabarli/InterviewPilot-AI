import { PUBLIC_TRANSLATIONS } from './publicTranslations'
import { useLocaleStore } from './localeStore'

export function usePublicTranslations() {
  const locale = useLocaleStore((state) => state.locale)
  const setLocale = useLocaleStore((state) => state.setLocale)
  return { locale, setLocale, t: PUBLIC_TRANSLATIONS[locale] }
}
