import { type FormEvent, useState } from 'react'
import { ArrowRight, CheckCircle2, Mail, MessageCircle, Send, Wrench } from 'lucide-react'
import { Link } from 'react-router'
import { submitContactForm } from '../api/contact'
import { useCurrentUser } from '../auth/queries'
import LandingFooter from '../components/landing/LandingFooter'
import LandingHeader from '../components/landing/LandingHeader'
import SkipLink from '../components/SkipLink'
import { Button, Card, Eyebrow, Input, Textarea } from '../components/ui'
import { buttonStyles } from '../components/ui/buttonStyles'
import {
  CONTACT_CONTENT,
  SUPPORT_EMAIL,
  SUPPORT_WHATSAPP_DISPLAY,
  SUPPORT_WHATSAPP_NUMBER,
  type ContactCategory,
} from '../data/supportContent'
import { usePublicTranslations } from '../i18n/usePublicTranslations'
import { trackEvent } from '../lib/analytics'
import { getApiErrorMessage } from '../lib/errors'
import { toast } from '../lib/toast'

const CATEGORY_ORDER: ContactCategory[] = ['feedback', 'bug', 'billing', 'feature', 'other']

export default function Contact() {
  const { locale } = usePublicTranslations()
  const copy = CONTACT_CONTENT[locale]
  const { data: currentUser } = useCurrentUser()

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [category, setCategory] = useState<ContactCategory>('feedback')
  const [subject, setSubject] = useState('')
  const [pageUrl, setPageUrl] = useState('')
  const [message, setMessage] = useState('')
  const [website, setWebsite] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [fieldError, setFieldError] = useState<string | null>(null)

  const resolvedName = name || currentUser?.name || ''
  const resolvedEmail = email || currentUser?.email || ''

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setFieldError(null)

    const trimmedMessage = message.trim()
    if (trimmedMessage.length < 10) {
      setFieldError(copy.validationMinMessage)
      return
    }

    setSubmitting(true)
    try {
      await submitContactForm({
        name: resolvedName.trim(),
        email: resolvedEmail.trim(),
        category,
        subject: subject.trim(),
        message: trimmedMessage,
        page_url: pageUrl.trim() || undefined,
        website: website || undefined,
      })
      trackEvent('contact_submit', { category })
      setSubmitted(true)
      setSubject('')
      setPageUrl('')
      setMessage('')
      toast.success(copy.successTitle)
    } catch (error) {
      toast.error(getApiErrorMessage(error, copy.errorFallback))
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-bg" lang={locale}>
      <SkipLink />
      <LandingHeader isSubpage />

      <main id="main" tabIndex={-1} className="outline-none">
        <section className="mx-auto max-w-5xl px-6 py-16 sm:py-20">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-accent" aria-hidden />
              <Eyebrow>{copy.eyebrow}</Eyebrow>
            </div>
            <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              {copy.title}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-text-secondary">{copy.subtitle}</p>
          </div>

          <div className="mt-10 grid gap-8 lg:grid-cols-3">
            <Card className="p-6 sm:p-8 lg:col-span-2">
              {submitted ? (
                <div className="py-6 text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-positive/15 text-positive">
                    <CheckCircle2 className="h-6 w-6" aria-hidden />
                  </div>
                  <h2 className="mt-4 font-display text-xl font-semibold text-text-primary">
                    {copy.successTitle}
                  </h2>
                  <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-text-secondary">
                    {copy.successBody}
                  </p>
                  <Button
                    type="button"
                    variant="secondary"
                    className="mt-6"
                    onClick={() => setSubmitted(false)}
                  >
                    {copy.sendAnotherBtn}
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <h2 className="font-display text-lg font-semibold text-text-primary">
                    {copy.formTitle}
                  </h2>

                  {/* Hidden honeypot field against spam bots */}
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="contact-website">Website</label>
                    <input
                      id="contact-website"
                      name="website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={website}
                      onChange={(e) => setWebsite(e.target.value)}
                    />
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-name" className="mb-1.5 block text-xs font-medium text-text-secondary">
                        {copy.nameLabel}
                      </label>
                      <Input
                        id="contact-name"
                        type="text"
                        required
                        minLength={2}
                        maxLength={120}
                        placeholder={copy.namePlaceholder}
                        value={resolvedName}
                        onChange={(e) => setName(e.target.value)}
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="mb-1.5 block text-xs font-medium text-text-secondary">
                        {copy.emailLabel}
                      </label>
                      <Input
                        id="contact-email"
                        type="email"
                        required
                        maxLength={255}
                        placeholder={copy.emailPlaceholder}
                        value={resolvedEmail}
                        onChange={(e) => setEmail(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-category" className="mb-1.5 block text-xs font-medium text-text-secondary">
                        {copy.categoryLabel}
                      </label>
                      <select
                        id="contact-category"
                        value={category}
                        onChange={(e) => setCategory(e.target.value as ContactCategory)}
                        className="h-10 w-full rounded-md border border-border bg-bg px-3 text-sm text-text-primary outline-none transition-colors focus:border-accent"
                      >
                        {CATEGORY_ORDER.map((key) => (
                          <option key={key} value={key}>
                            {copy.categories[key]}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="contact-page-url" className="mb-1.5 block text-xs font-medium text-text-secondary">
                        {copy.pageUrlLabel}
                      </label>
                      <Input
                        id="contact-page-url"
                        type="text"
                        maxLength={300}
                        placeholder={copy.pageUrlPlaceholder}
                        value={pageUrl}
                        onChange={(e) => setPageUrl(e.target.value)}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-subject" className="mb-1.5 block text-xs font-medium text-text-secondary">
                      {copy.subjectLabel}
                    </label>
                    <Input
                      id="contact-subject"
                      type="text"
                      required
                      minLength={3}
                      maxLength={160}
                      placeholder={copy.subjectPlaceholder}
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="mb-1.5 block text-xs font-medium text-text-secondary">
                      {copy.messageLabel}
                    </label>
                    <Textarea
                      id="contact-message"
                      required
                      rows={5}
                      minLength={10}
                      maxLength={3000}
                      placeholder={copy.messagePlaceholder}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                    />
                    {fieldError && (
                      <p role="alert" className="mt-1.5 text-xs text-danger">
                        {fieldError}
                      </p>
                    )}
                  </div>

                  <Button type="submit" size="lg" disabled={submitting}>
                    <Send className="h-4 w-4" aria-hidden />
                    {submitting ? copy.submittingBtn : copy.submitBtn}
                  </Button>
                </form>
              )}
            </Card>

            <div className="space-y-4">
              <Card className="p-6">
                <h2 className="font-display text-base font-semibold text-text-primary">
                  {copy.directTitle}
                </h2>
                <div className="mt-4 space-y-3 text-sm">
                  <a
                    href={`mailto:${SUPPORT_EMAIL}`}
                    className="flex items-center gap-3 rounded-md border border-border p-3 transition-colors hover:border-accent"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-accent" aria-hidden />
                    <div className="min-w-0">
                      <p className="text-xs text-text-secondary">{copy.directEmailLabel}</p>
                      <p className="truncate font-medium text-text-primary">{SUPPORT_EMAIL}</p>
                    </div>
                  </a>
                  <a
                    href={`https://wa.me/${SUPPORT_WHATSAPP_NUMBER}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 rounded-md border border-border p-3 transition-colors hover:border-accent"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0 text-positive" aria-hidden />
                    <div className="min-w-0">
                      <p className="text-xs text-text-secondary">{copy.directWhatsappLabel}</p>
                      <p className="truncate font-medium text-text-primary">{SUPPORT_WHATSAPP_DISPLAY}</p>
                    </div>
                  </a>
                </div>
                <p className="mt-4 text-xs text-text-secondary">{copy.responseNote}</p>
              </Card>

              <Card className="p-6">
                <div className="flex items-center gap-2">
                  <Wrench className="h-4 w-4 text-accent" aria-hidden />
                  <h2 className="font-display text-base font-semibold text-text-primary">
                    {copy.troubleshootingTitle}
                  </h2>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                  {copy.troubleshootingBody}
                </p>
                <Link
                  to="/troubleshooting"
                  className={buttonStyles({ variant: 'secondary', size: 'sm', className: 'mt-4 w-full justify-center' })}
                >
                  {copy.troubleshootingCta}
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
              </Card>
            </div>
          </div>
        </section>
      </main>

      <LandingFooter />
    </div>
  )
}
