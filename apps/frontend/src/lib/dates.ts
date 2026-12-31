import type { AppLocale } from '../i18n/localeStore'

const MONTHS: Record<AppLocale, string[]> = {
  az: [
    'yanvar',
    'fevral',
    'mart',
    'aprel',
    'may',
    'iyun',
    'iyul',
    'avqust',
    'sentyabr',
    'oktyabr',
    'noyabr',
    'dekabr',
  ],
  en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  ru: [
    'января',
    'февраля',
    'марта',
    'апреля',
    'мая',
    'июня',
    'июля',
    'августа',
    'сентября',
    'октября',
    'ноября',
    'декабря',
  ],
}

export function formatDate(
  value: string | null | undefined,
  options: { year?: boolean; locale?: AppLocale } = {},
): string {
  if (!value) return ''

  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return ''

  const locale = options.locale ?? 'az'
  const months = MONTHS[locale]
  const text =
    locale === 'en'
      ? `${months[date.getMonth()]} ${date.getDate()}`
      : `${date.getDate()} ${months[date.getMonth()]}`
  return options.year ? `${text} ${date.getFullYear()}` : text
}