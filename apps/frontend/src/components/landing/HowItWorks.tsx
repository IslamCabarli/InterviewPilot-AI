import { LANDING_CONTENT, type PublicLocale } from '../../data/landingContent'
import { Eyebrow } from '../ui'

export default function HowItWorks({ locale = 'az' }: { locale?: PublicLocale }) {
  const section = LANDING_CONTENT[locale].howSection

  return (
    <section id="how" className="scroll-mt-20 border-t border-border bg-surface-muted/50">
      <div className="mx-auto max-w-6xl px-6 py-20">
        <Eyebrow>{section.eyebrow}</Eyebrow>
        <h2 className="mt-3 max-w-xl font-display text-3xl font-semibold tracking-tight">
          {section.title}
        </h2>

        <ol className="mt-10 grid gap-8 md:grid-cols-3">
          {section.steps.map((step, index) => (
            <li key={step.title} className="border-t border-border pt-5">
              <p className="font-mono text-xs text-accent">{String(index + 1).padStart(2, '0')}</p>
              <h3 className="mt-3 font-display text-base font-semibold tracking-tight">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-text-secondary">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}