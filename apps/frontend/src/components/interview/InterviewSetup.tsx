import { useState } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { motion } from 'framer-motion'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { Link } from 'react-router'
import { getCvStatus } from '../../api/cv'
import { startInterview, type InterviewLanguage } from '../../api/interview'
import { cn } from '../../lib/cn'
import { getApiErrorCode, getApiErrorMessage } from '../../lib/errors'
import PageTransition from '../PageTransition'
import { Button, Card, Eyebrow } from '../ui'
import OptionCard from './OptionCard'
import { difficulties, getDifficultyLabel, getTypeLabel, interviewTypes } from './options'
import { seedFromStart } from './seed'
import type { SessionSeed } from './types'
import { billingKeys, useBillingStatus } from '../../billing/queries'
import { useVoicePreference } from '../../lib/voicePreference'
import { buttonStyles } from '../ui/buttonStyles'
import { useAppTranslations } from '../../i18n/useAppTranslations'

const LANGUAGES: { value: InterviewLanguage; label: string }[] = [
  { value: 'az', label: 'Azərbaycan' },
  { value: 'en', label: 'English' },
  { value: 'ru', label: 'Русский' },
]

function getLanguageLabel(lang: InterviewLanguage): string {
  return LANGUAGES.find((l) => l.value === lang)?.label ?? lang
}

interface StartInput {
  type: string
  difficulty: string
  useCv: boolean
  language: InterviewLanguage
}

function LevelDots({ level }: { level: number }) {
  return (
    <span aria-hidden className="flex items-center gap-1">
      {Array.from({ length: 4 }, (_, index) => (
        <span
          key={index}
          className={cn('h-1.5 w-1.5 rounded-full', index < level ? 'bg-accent' : 'bg-border')}
        />
      ))}
    </span>
  )
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between px-5 py-4">
      <dt className="text-sm text-text-secondary">{label}</dt>
      <dd className="text-sm font-medium">{value}</dd>
    </div>
  )
}

export default function InterviewSetup({ onStarted }: { onStarted: (seed: SessionSeed) => void }) {
  const queryClient = useQueryClient()
  const { t } = useAppTranslations()
  const [step, setStep] = useState(0)
  const [type, setType] = useState<string | null>(null)
  const [difficulty, setDifficulty] = useState<string | null>(null)
  const [language, setLanguage] = useState<InterviewLanguage>('en')
  const [cvChoice, setCvChoice] = useState<boolean | null>(null)

  const steps = [t.interview.steps.type, t.interview.steps.difficulty, t.interview.steps.start] as const
  const lastStep = steps.length - 1

  const { data: cvStatus } = useQuery({ queryKey: ['cv-status'], queryFn: getCvStatus })
  const { data: billing } = useBillingStatus()
  const voiceGender = useVoicePreference((s) => s.voiceGender)
  const setVoiceGender = useVoicePreference((s) => s.setVoiceGender)
  const hasCv = cvStatus?.hasCv ?? false
  // Free planda CV-yə uyğunlaşma yoxdur; əks halda backend 403 qaytarır
  const canUseCv = billing?.limits.cv ?? false
  const canUseVoice = billing?.limits.voice ?? false
  const useCv = canUseCv && hasCv && (cvChoice ?? true)
  const startMutation = useMutation({
    mutationFn: ({ type, difficulty, useCv, language }: StartInput) =>
      startInterview(type, difficulty, useCv, language),
    onSuccess: (data) => {
      queryClient.removeQueries({ queryKey: ['active-interview'] })
      queryClient.invalidateQueries({ queryKey: billingKeys.status })
      onStarted(seedFromStart(data.interview, data.question))
    },
  })

  const pending = startMutation.isPending
  const canContinue = step === 0 ? type !== null : step === 1 ? difficulty !== null : true
  const current = steps[step]

  const handleStart = () => {
    if (!type || !difficulty) return
    startMutation.mutate({ type, difficulty, useCv, language })
  }

  return (
    <PageTransition>
      <div className="mx-auto max-w-3xl px-4 py-5 sm:px-8 sm:py-10">
        <h1 className="font-display text-xl font-semibold tracking-tight sm:text-2xl">
          {t.interview.newInterview}
        </h1>

        <ol aria-label={t.interview.stepsAria} className="mt-5 grid grid-cols-3 gap-2 sm:mt-8 sm:gap-3">
          {steps.map((item, index) => (
            <li key={item.label} aria-current={index === step ? 'step' : undefined} className="min-w-0">
              <span
                className={cn(
                  'block h-0.5 rounded-full transition-colors',
                  index <= step ? 'bg-accent' : 'bg-border',
                )}
              />
              <span
                className={cn(
                  'mt-1.5 block truncate font-mono text-[11px] sm:mt-2 sm:text-xs',
                  index === step ? 'text-text-primary' : 'text-text-secondary',
                )}
              >
                {String(index + 1).padStart(2, '0')} · {item.label}
              </span>
            </li>
          ))}
        </ol>

        <motion.div
          key={step}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="mt-6 sm:mt-10"
        >
          <Eyebrow>{t.interview.stepCounter(step + 1, steps.length)}</Eyebrow>
          <h2 className="mt-1.5 font-display text-lg font-semibold tracking-tight sm:mt-2 sm:text-xl">
            {current.title}
          </h2>
          <p className="mt-1 text-xs text-text-secondary sm:text-sm">{current.description}</p>

          <div className="mt-4 sm:mt-6">
            {step === 0 && (
              <div className="grid gap-2.5 sm:grid-cols-2 sm:gap-3">
                {interviewTypes.map((item) => {
                  const localized = t.interview.types[item.value]
                  return (
                    <OptionCard
                      key={item.value}
                      selected={type === item.value}
                      onSelect={() => setType(item.value)}
                      title={localized?.label ?? item.label}
                      description={localized?.description ?? item.description}
                      icon={item.icon}
                    />
                  )
                })}
              </div>
            )}

            {step === 1 && (
              <div className="grid gap-2.5 sm:grid-cols-2 sm:gap-3">
                {difficulties.map((item) => {
                  const localized = t.interview.difficulties[item.value]
                  return (
                    <OptionCard
                      key={item.value}
                      selected={difficulty === item.value}
                      onSelect={() => setDifficulty(item.value)}
                      title={localized?.label ?? item.label}
                      description={localized?.description ?? item.description}
                      meta={<LevelDots level={item.level} />}
                    />
                  )
                })}
              </div>
            )}

            {step === lastStep && (
              <Card className="divide-y divide-border p-0">
                <dl>
                  <SummaryRow label={t.interview.summaryType} value={type ? getTypeLabel(type) : '—'} />
                  <SummaryRow
                    label={t.interview.summaryDifficulty}
                    value={difficulty ? getDifficultyLabel(difficulty) : '—'}
                  />
                  {pending && (
                    <SummaryRow label={t.interview.summaryLanguage} value={getLanguageLabel(language)} />
                  )}
                  {pending && useCv && (
                    <SummaryRow label={t.interview.summaryCv} value={t.interview.summaryCvTailored} />
                  )}
                </dl>

                {!pending && (
                  <div className="flex flex-col gap-2.5 px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-5 sm:py-4">
                    <span className="text-sm text-text-secondary">
                      {t.interview.interviewLanguageLabel}
                    </span>
                    <div
                      role="group"
                      aria-label={t.interview.interviewLanguageLabel}
                      className="grid w-full grid-cols-3 rounded-md border border-border p-0.5 sm:inline-flex sm:w-auto"
                    >
                      {LANGUAGES.map((item) => (
                        <button
                          key={item.value}
                          type="button"
                          aria-pressed={language === item.value}
                          onClick={() => setLanguage(item.value)}
                          className={cn(
                            'rounded px-2 py-1.5 text-center text-xs font-medium transition-colors sm:px-2.5 sm:py-1',
                            language === item.value
                              ? 'bg-accent text-accent-foreground'
                              : 'text-text-secondary hover:text-text-primary',
                          )}
                        >
                          {item.label}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {!pending && canUseVoice && (
                  <div className="flex flex-col gap-2.5 px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-5 sm:py-4">
                    <span className="text-sm text-text-secondary">{t.interview.aiVoiceLabel}</span>
                    <div
                      role="group"
                      aria-label={t.interview.aiVoiceAria}
                      className="grid w-full grid-cols-2 rounded-md border border-border p-0.5 sm:inline-flex sm:w-auto"
                    >
                      {(['female', 'male'] as const).map((gender) => (
                        <button
                          key={gender}
                          type="button"
                          aria-pressed={voiceGender === gender}
                          onClick={() => setVoiceGender(gender)}
                          className={cn(
                            'rounded px-2 py-1.5 text-center text-xs font-medium transition-colors sm:px-2.5 sm:py-1',
                            voiceGender === gender
                              ? 'bg-accent text-accent-foreground'
                              : 'text-text-secondary hover:text-text-primary',
                          )}
                        >
                          {t.interview.voiceNames[language][gender]}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {!pending &&
                  (!canUseCv ? (
                    <p className="px-5 py-4 text-xs text-text-secondary">
                      {t.interview.cvProOnly}{' '}
                      <Link to="/billing" className="font-medium text-accent hover:underline">
                        {t.interview.viewPlans}
                      </Link>
                    </p>
                  ) : hasCv ? (
                    <label className="flex cursor-pointer items-start gap-3 px-5 py-4">
                      <input
                        type="checkbox"
                        checked={useCv}
                        onChange={(event) => setCvChoice(event.target.checked)}
                        className="mt-0.5 h-4 w-4 rounded border-border accent-accent"
                      />
                      <span>
                        <span className="block text-sm font-medium">{t.interview.cvTailorTitle}</span>
                        <span className="mt-0.5 block text-xs text-text-secondary">
                          {t.interview.cvTailorDescription}
                        </span>
                      </span>
                    </label>
                  ) : (
                    <p className="px-5 py-4 text-xs text-text-secondary">
                      {t.interview.cvMissingHint}{' '}
                      <Link to="/profile" className="font-medium text-accent hover:underline">
                        {t.interview.goToProfile}
                      </Link>
                    </p>
                  ))}
              </Card>
            )}
          </div>

          {startMutation.isError &&
            (getApiErrorCode(startMutation.error) === 'plan_limit_reached' ? (
              <div role="alert" className="mt-4 rounded-md border border-border bg-surface-muted p-4">
                <p className="text-sm font-medium">{t.interview.planLimitTitle}</p>
                <p className="mt-1 text-sm text-text-secondary">{t.interview.planLimitDescription}</p>
                <Link to="/billing" className={buttonStyles({ size: 'sm', className: 'mt-3' })}>
                  {t.interview.viewPlans}
                </Link>
              </div>
            ) : (
              <p role="alert" className="mt-4 text-sm text-danger">
                {getApiErrorMessage(
                  startMutation.error,
                  t.interview.startFallbackError,
                  t.interview.startAiError,
                )}
              </p>
            ))}

          {pending && (
            <p role="status" className="mt-4 text-sm text-text-secondary">
              {t.interview.preparingFirstQuestion}
            </p>
          )}
        </motion.div>

        <div className="mt-6 flex items-center justify-between gap-3 pb-4 sm:mt-10 sm:pb-0">
          <Button
            variant="ghost"
            onClick={() => setStep((value) => value - 1)}
            disabled={step === 0 || pending}
            className={cn(step === 0 && 'invisible')}
          >
            <ArrowLeft className="h-4 w-4" aria-hidden />
            {t.common.back}
          </Button>

          {step < lastStep ? (
            <Button onClick={() => setStep((value) => value + 1)} disabled={!canContinue}>
              {t.common.continue}
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Button>
          ) : (
            <Button size="lg" onClick={handleStart} loading={pending}>
              {t.interview.startButton}
            </Button>
          )}
        </div>
      </div>
    </PageTransition>
  )
}