import { ChevronDown } from 'lucide-react'
import { LANDING_CONTENT, type PublicLocale } from '../../data/landingContent'
import { Eyebrow } from '../ui'

export default function Faq({ locale = 'az' }: { locale?: PublicLocale }) {
  const section = LANDING_CONTENT[locale].faqSection

  return (
    <section id="faq" className="scroll-mt-20 border-t border-border">
      <div className="mx-auto max-w-6xl px-6 py-20">
        <Eyebrow>{section.eyebrow}</Eyebrow>
        <h2 className="mt-3 max-w-xl font-display text-3xl font-semibold tracking-tight">
          {section.title}
        </h2>

        <div className="mt-10 divide-y divide-border border-y border-border">
          {section.items.map(({ question, answer }) => (
            <details key={question} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-base font-medium text-text-primary transition-colors hover:text-accent [&::-webkit-details-marker]:hidden">
                <span>{question}</span>
                <ChevronDown
                  className="h-4 w-4 shrink-0 text-text-secondary transition-transform duration-200 group-open:rotate-180"
                  aria-hidden
                />
              </summary>
              <p className="mt-3 max-w-3xl text-sm leading-relaxed text-text-secondary">{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
