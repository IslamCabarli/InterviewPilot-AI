import { create } from 'zustand'
import type { PublicLocale } from '../data/landingContent'

export type AppLocale = PublicLocale

const STORAGE_KEY = 'app_locale'

function isValidLocale(value: string | null): value is AppLocale {
  return value === 'az' || value === 'en' || value === 'ru'
}

function readStoredLocale(): AppLocale {
  if (typeof window === 'undefined') return 'az'
  try {
    const value = localStorage.getItem(STORAGE_KEY)
    return isValidLocale(value) ? value : 'az'
  } catch {
    return 'az'
  }
}

interface LocaleState {
  locale: AppLocale
  setLocale: (locale: AppLocale) => void
}

export const useLocaleStore = create<LocaleState>((set) => ({
  locale: readStoredLocale(),
  setLocale: (locale) => {
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem(STORAGE_KEY, locale)
      } catch {
        /* storage unavailable; keep in-memory state */
      }
    }
    if (typeof document !== 'undefined') {
      document.documentElement.lang = locale
    }
    set({ locale })
  },
}))
