import { LANDING_CONTENT, type PublicLocale } from '../../data/landingContent'
import ScoreBar from '../ScoreBar'

export default function HeroPreview({ locale = 'az' }: { locale?: PublicLocale }) {
  const preview = LANDING_CONTENT[locale].heroPreview

  return (
    <div aria-hidden="true" className="rounded-xl border border-border bg-surface">
      <div className="flex items-center justify-between border-b border-border px-4 py-3">
        <div>
          <p className="font-display text-sm font-semibold tracking-tight">{preview.title}</p>
          <p className="text-xs text-text-secondary">{preview.difficulty}</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 animate-pulse rounded-full bg-accent" />
          <span className="font-mono text-[11px] uppercase tracking-wide text-text-secondary">
            {preview.status}
          </span>
        </div>
      </div>

      <div className="space-y-3 p-4">
        <div className="max-w-[85%] rounded-lg border border-border bg-bg px-3 py-2.5 text-sm leading-relaxed">
          <p className="mb-1 text-[11px] font-medium uppercase tracking-wide text-text-secondary">
            {preview.interviewerLabel}
          </p>
          {preview.question}
        </div>
        <div className="ml-auto max-w-[85%] rounded-lg bg-accent px-3 py-2.5 text-sm leading-relaxed text-accent-foreground">
          <p className="mb-1 text-[11px] font-medium uppercase tracking-wide opacity-90">
            {preview.userLabel}
          </p>
          {preview.answer}
        </div>
      </div>

      <div className="border-t border-border p-4">
        <div className="flex items-baseline justify-between">
          <p className="text-xs font-medium uppercase tracking-wide text-text-secondary">
            {preview.reportLabel}
          </p>
          <p className="font-mono text-2xl font-medium">
            82<span className="text-sm text-text-secondary">/100</span>
          </p>
        </div>
        <div className="mt-3 space-y-3">
          {preview.metrics.map((metric) => (
            <ScoreBar key={metric.label} label={metric.label} value={metric.value} max={metric.max} />
          ))}
        </div>
      </div>
    </div>
  )
}