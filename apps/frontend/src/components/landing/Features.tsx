import { Code2, FileText, Flame, Gauge, Layers, Mic, type LucideIcon } from 'lucide-react'
import { LANDING_CONTENT, type LocalizedFeature, type PublicLocale } from '../../data/landingContent'
import { Card, Eyebrow } from '../ui'

const ICON_MAP: Record<LocalizedFeature['iconKey'], LucideIcon> = {
  mic: Mic,
  code: Code2,
  cv: FileText,
  report: Gauge,
  layers: Layers,
  flame: Flame,
}

export default function Features({ locale = 'az' }: { locale?: PublicLocale }) {
  const section = LANDING_CONTENT[locale].featuresSection

  return (
    <section id="features" className="scroll-mt-20 border-t border-border">
      <div className="mx-auto max-w-6xl px-6 py-20">
        <Eyebrow>{section.eyebrow}</Eyebrow>
        <h2 className="mt-3 max-w-2xl font-display text-3xl font-semibold tracking-tight">
          {section.title}
        </h2>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {section.items.map(({ iconKey, title, text }) => {
            const Icon = ICON_MAP[iconKey]
            return (
              <Card key={title}>
                <div className="flex h-9 w-9 items-center justify-center rounded-md border border-border bg-surface-muted text-accent">
                  <Icon className="h-4 w-4" aria-hidden />
                </div>
                <h3 className="mt-4 font-display text-base font-semibold tracking-tight">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-text-secondary">{text}</p>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}