import { APP_TRANSLATIONS } from './appTranslations'
import { useLocaleStore } from './localeStore'

export function useAppTranslations() {
  const locale = useLocaleStore((state) => state.locale)
  const setLocale = useLocaleStore((state) => state.setLocale)
  return { locale, setLocale, t: APP_TRANSLATIONS[locale] }
}
