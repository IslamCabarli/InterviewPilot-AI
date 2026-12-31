import type { AppLocale } from '../i18n/localeStore'

const LABELS: Record<AppLocale, Record<string, string>> = {
  az: {
    Mon: 'B.e',
    Tue: 'Ç.a',
    Wed: 'Çər',
    Thu: 'C.a',
    Fri: 'Cüm',
    Sat: 'Şən',
    Sun: 'Baz',
  },
  en: {
    Mon: 'Mon',
    Tue: 'Tue',
    Wed: 'Wed',
    Thu: 'Thu',
    Fri: 'Fri',
    Sat: 'Sat',
    Sun: 'Sun',
  },
  ru: {
    Mon: 'Пн',
    Tue: 'Вт',
    Wed: 'Ср',
    Thu: 'Чт',
    Fri: 'Пт',
    Sat: 'Сб',
    Sun: 'Вс',
  },
}

export function getWeekdayLabel(short: string, locale: AppLocale = 'az'): string {
  const table = LABELS[locale] ?? LABELS.az
  return table[short] ?? short
}