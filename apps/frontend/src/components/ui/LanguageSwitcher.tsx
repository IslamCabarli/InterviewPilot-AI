import { APP_TRANSLATIONS } from '../../i18n/appTranslations'
import { useLocaleStore, type AppLocale } from '../../i18n/localeStore'
import { cn } from '../../lib/cn'

const OPTIONS: { value: AppLocale; label: string }[] = [
  { value: 'az', label: 'AZ' },
  { value: 'en', label: 'EN' },
  { value: 'ru', label: 'RU' },
]

export default function LanguageSwitcher({ className }: { className?: string }) {
  const locale = useLocaleStore((s) => s.locale)
  const setLocale = useLocaleStore((s) => s.setLocale)
  const label = APP_TRANSLATIONS[locale].common.languageSelectorLabel

  return (
    <div
      role="group"
      aria-label={label}
      className={cn('inline-flex rounded-md border border-border bg-surface p-0.5', className)}
    >
      {OPTIONS.map((item) => {
        const active = locale === item.value
        return (
          <button
            key={item.value}
            type="button"
            lang={item.value}
            aria-pressed={active}
            onClick={() => setLocale(item.value)}
            className={cn(
              'rounded px-2 py-1 text-xs font-medium transition-colors',
              'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent',
              active
                ? 'bg-surface-muted text-text-primary'
                : 'text-text-secondary hover:text-text-primary',
            )}
          >
            {item.label}
          </button>
        )
      })}
    </div>
  )
}
