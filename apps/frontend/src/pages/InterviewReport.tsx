import { useState } from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  Copy,
  Download,
  ExternalLink,
  Lightbulb,
  Link2Off,
  MessageSquareText,
  Share2,
  Target,
  type LucideIcon,
} from 'lucide-react'
import { Link, useParams } from 'react-router'
import {
  disableReportShare,
  enableReportShare,
  getInterviewReport,
  type QuestionFeedbackItem,
} from '../api/interview'
import ScoreBar from '../components/ScoreBar'
import PageTransition from '../components/PageTransition'
import { getDifficultyLabel, getTypeLabel } from '../components/interview/options'
import ScoreRing, { type ScoreTone } from '../components/interview/ScoreRing'
import { Badge, Button, Card, Eyebrow, Skeleton } from '../components/ui'
import { buttonStyles } from '../components/ui/buttonStyles'
import { cn } from '../lib/cn'
import { getSiteUrl } from '../lib/seo'
import { toast } from '../lib/toast'

type ReportData = Awaited<ReturnType<typeof getInterviewReport>>

const scoreLabels: Record<string, { label: string; max: number }> = {
  technical: { label: 'Texniki bilik', max: 25 },
  communication: { label: 'Kommunikasiya', max: 20 },
  confidence: { label: 'Özünəinam', max: 15 },
  problem_solving: { label: 'Problem həlli', max: 20 },
  best_practices: { label: 'Best practices', max: 20 },
}

const languageLabels: Record<string, string> = {
  az: 'Azərbaycan',
  en: 'English',
  ru: 'Русский',
}

function getVerdict(score: number): { label: string; tone: ScoreTone } {
  if (score >= 85) return { label: 'Əla nəticə', tone: 'positive' }
  if (score >= 70) return { label: 'Yaxşı nəticə', tone: 'positive' }
  if (score >= 50) return { label: 'Orta nəticə', tone: 'accent' }
  return { label: 'İnkişaf etməlisən', tone: 'danger' }
}

function ShareReportCard({
  interviewId,
  initialToken,
  score,
  typeLabel,
}: {
  interviewId: number
  initialToken?: string | null
  score: number | null
  typeLabel: string
}) {
  const queryClient = useQueryClient()
  const [token, setToken] = useState<string | null>(initialToken ?? null)
  const [busy, setBusy] = useState(false)
  const [copied, setCopied] = useState(false)

  const shareUrl = token ? `${getSiteUrl()}/share/${token}` : null
  const linkedInUrl = shareUrl
    ? `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`
    : null
  const xShareText =
    score !== null
      ? `InterviewPilot AI ilə ${typeLabel} texniki müsahibəsində ${score}/100 bal topladım!`
      : `InterviewPilot AI ilə ${typeLabel} texniki müsahibəsini tamamladım!`
  const xUrl = shareUrl
    ? `https://twitter.com/intent/tweet?text=${encodeURIComponent(xShareText)}&url=${encodeURIComponent(shareUrl)}`
    : null

  const handleEnable = async () => {
    setBusy(true)
    try {
      const res = await enableReportShare(interviewId)
      setToken(res.share_token)
      void queryClient.invalidateQueries({ queryKey: ['interview-report', String(interviewId)] })
      toast.success('Açıq paylaşım linki və LinkedIn kartı yaradıldı!')
    } catch {
      toast.error('Paylaşım linki yaradıla bilmədi.')
    } finally {
      setBusy(false)
    }
  }

  const handleDisable = async () => {
    setBusy(true)
    try {
      await disableReportShare(interviewId)
      setToken(null)
      void queryClient.invalidateQueries({ queryKey: ['interview-report', String(interviewId)] })
      toast.success('Açıq paylaşım linki deaktiv edildi.')
    } catch {
      toast.error('Paylaşımı dayandırmaq mümkün olmadı.')
    } finally {
      setBusy(false)
    }
  }

  const handleCopy = async () => {
    if (!shareUrl) return
    try {
      await navigator.clipboard.writeText(shareUrl)
      setCopied(true)
      toast.success('Link kopyalandı!')
      setTimeout(() => setCopied(false), 2000)
    } catch {
      toast.error('Linki kopyalamaq mümkün olmadı.')
    }
  }

  return (
    <Card className="p-6 print:hidden">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="max-w-xl">
          <div className="flex items-center gap-2">
            <Share2 className="h-4 w-4 text-accent" aria-hidden />
            <Eyebrow>LinkedIn & Sertifikat Paylaşımı</Eyebrow>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-text-secondary">
            {shareUrl
              ? 'Açıq sertifikat linkin aktivdir. LinkedIn-də paylaşdıqda balın və kateqoriya qrafikin olan rəsmi kart avtomatik göstərilir (cavabların və CV-n məxfi qalır).'
              : 'Nəticəni LinkedIn və ya CV-ndə paylaşmaq üçün dinamik nəticə kartı olan açıq sertifikat linki yarat (şəxsi cavab mətnlərin gizli saxlanılır).'}
          </p>
        </div>

        {!shareUrl && (
          <Button size="sm" onClick={handleEnable} disabled={busy}>
            <Share2 className="h-4 w-4" aria-hidden />
            {busy ? 'Yaradılır...' : 'Paylaşım linki yarat'}
          </Button>
        )}
      </div>

      {shareUrl && (
        <div className="mt-4 space-y-3 border-t border-border pt-4">
          <div className="flex flex-wrap items-center gap-2">
            <input
              type="text"
              readOnly
              aria-label="Paylaşım linki"
              value={shareUrl}
              className="min-w-0 flex-1 rounded-md border border-border bg-surface-muted px-3 py-1.5 font-mono text-xs text-text-primary"
            />
            <Button variant="secondary" size="sm" onClick={handleCopy}>
              {copied ? <Check className="h-4 w-4" aria-hidden /> : <Copy className="h-4 w-4" aria-hidden />}
              {copied ? 'Kopyalandı' : 'Kopyala'}
            </Button>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              {linkedInUrl && (
                <a
                  href={linkedInUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonStyles({ size: 'sm' })}
                >
                  LinkedIn-də paylaş
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden />
                </a>
              )}
              {xUrl && (
                <a
                  href={xUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonStyles({ variant: 'secondary', size: 'sm' })}
                >
                  X-də paylaş
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden />
                </a>
              )}
              <Link
                to={`/share/${token}`}
                target="_blank"
                className={buttonStyles({ variant: 'ghost', size: 'sm' })}
              >
                Sertifikata bax
              </Link>
            </div>

            <Button variant="ghost" size="sm" onClick={handleDisable} disabled={busy}>
              <Link2Off className="h-4 w-4" aria-hidden />
              Paylaşımı dayandır
            </Button>
          </div>
        </div>
      )}
    </Card>
  )
}

function QuestionFeedbackSection({ items }: { items: QuestionFeedbackItem[] }) {
  if (items.length === 0) return null

  return (
    <section className="space-y-4">
      <div className="flex items-center gap-2">
        <MessageSquareText className="h-4 w-4 text-accent" aria-hidden />
        <Eyebrow>Sual-sual detallı təhlil</Eyebrow>
      </div>

      <div className="space-y-4">
        {items.map((item, index) => {
          const score = typeof item.score === 'number' ? item.score : 0
          const tone: ScoreTone = score >= 70 ? 'positive' : score >= 50 ? 'accent' : 'danger'

          return (
            <Card key={item.order ?? index} className="space-y-4 p-6 print:break-inside-avoid">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <span className="font-mono text-xs text-text-secondary">
                    Sual #{item.order ?? index + 1}
                  </span>
                  <h3 className="mt-1 text-sm font-semibold leading-snug text-text-primary">
                    {item.question}
                  </h3>
                </div>
                <Badge tone={tone}>{score}/100</Badge>
              </div>

              <div className="rounded-md border border-border bg-surface-muted/60 px-4 py-3">
                <p className="text-[11px] font-medium uppercase tracking-wide text-text-secondary">
                  Sənin cavabın
                </p>
                <p className="mt-1 whitespace-pre-wrap text-sm leading-relaxed text-text-primary">
                  {item.answer}
                </p>
              </div>

              <div>
                <p className="text-[11px] font-medium uppercase tracking-wide text-text-secondary">
                  Təhlil
                </p>
                <p className="mt-1 text-sm leading-relaxed text-text-secondary">{item.feedback}</p>
              </div>

              {item.ideal_answer && (
                <div className="rounded-md border border-positive/30 bg-positive/5 px-4 py-3">
                  <div className="flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-wide text-positive">
                    <Lightbulb className="h-3.5 w-3.5" aria-hidden />
                    İdeal cavab nümunəsi
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-text-primary">
                    {item.ideal_answer}
                  </p>
                </div>
              )}
            </Card>
          )
        })}
      </div>
    </section>
  )
}

function PointList({
  title,
  icon: Icon,
  iconClass,
  dotClass,
  items,
  emptyText,
}: {
  title: string
  icon: LucideIcon
  iconClass: string
  dotClass: string
  items: string[]
  emptyText: string
}) {
  return (
    <Card className="print:break-inside-avoid">
      <div className="flex items-center gap-2">
        <Icon className={cn('h-4 w-4', iconClass)} aria-hidden />
        <Eyebrow>{title}</Eyebrow>
      </div>

      {items.length > 0 ? (
        <ul className="mt-4 space-y-3">
          {items.map((item, index) => (
            <li key={index} className="flex gap-3 text-sm leading-relaxed">
              <span aria-hidden className={cn('mt-2 h-1.5 w-1.5 shrink-0 rounded-full', dotClass)} />
              {item}
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-4 text-sm text-text-secondary">{emptyText}</p>
      )}
    </Card>
  )
}

function ReportSkeleton() {
  return (
    <div role="status" aria-label="Hesabat yüklənir" className="mt-6 space-y-6">
      <Skeleton className="h-8 w-56" />
      <Skeleton className="h-52 w-full" />
      <Skeleton className="h-48 w-full" />
      <div className="grid gap-4 md:grid-cols-2">
        <Skeleton className="h-40" />
        <Skeleton className="h-40" />
      </div>
    </div>
  )
}

function ReportMissing() {
  return (
    <Card className="mt-6 py-12 text-center">
      <p className="text-sm text-text-secondary">Hesabat tapılmadı.</p>
      <Link to="/dashboard" className={buttonStyles({ variant: 'secondary', className: 'mt-4' })}>
        Dashboard-a qayıt
      </Link>
    </Card>
  )
}

function ReportContent({ data }: { data: ReportData }) {
  const { interview, report } = data
  const score = interview.overall_score
  const breakdown = interview.score_breakdown
  const verdict = score === null ? null : getVerdict(score)
  const questionFeedback = report.question_feedback ?? []
  const typeLabel = getTypeLabel(interview.type)

  return (
    <div className="mt-6 space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-semibold tracking-tight">Müsahibə hesabatı</h1>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <Badge>{typeLabel}</Badge>
            <Badge>{getDifficultyLabel(interview.difficulty)}</Badge>
            {interview.language && (
              <Badge>{languageLabels[interview.language] ?? interview.language}</Badge>
            )}
          </div>
        </div>

        <Button
          variant="secondary"
          size="sm"
          className="print:hidden"
          onClick={() => window.print()}
        >
          <Download className="h-4 w-4" aria-hidden />
          PDF yüklə
        </Button>
      </div>

      <Card className="flex flex-col items-center gap-8 p-8 text-center md:flex-row md:text-left print:break-inside-avoid">
        {score !== null && verdict ? (
          <>
            <ScoreRing score={score} tone={verdict.tone} />
            <div>
              <Eyebrow>Ümumi nəticə</Eyebrow>
              <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight">
                {verdict.label}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-text-secondary">{report.summary}</p>
            </div>
          </>
        ) : (
          <div>
            <Eyebrow>Ümumi nəticə</Eyebrow>
            <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight">
              Qiymətləndirmə tamamlanmadı
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-text-secondary">{report.summary}</p>
            <p className="mt-2 text-sm text-text-secondary">
              AI bu müsahibə üçün bal hesablaya bilmədi. Yenidən müsahibə keçməyi sına.
            </p>
          </div>
        )}
      </Card>

      <ShareReportCard
        interviewId={interview.id}
        initialToken={report.share_token}
        score={score}
        typeLabel={typeLabel}
      />

      {breakdown && (
        <Card className="p-8 print:break-inside-avoid">
          <Eyebrow>Bal bölgüsü</Eyebrow>
          <div className="mt-6 space-y-5">
            {Object.entries(breakdown).map(([key, value], index) => (
              <ScoreBar
                key={key}
                label={scoreLabels[key]?.label ?? key}
                value={value}
                max={scoreLabels[key]?.max ?? 25}
                delay={0.15 + index * 0.08}
              />
            ))}
          </div>
        </Card>
      )}

      <div className="grid gap-4 md:grid-cols-2">
        <PointList
          title="Güclü tərəflər"
          icon={CheckCircle2}
          iconClass="text-positive"
          dotClass="bg-positive"
          items={report.strong_points}
          emptyText="Qeyd olunmayıb."
        />
        <PointList
          title="İnkişaf nöqtələri"
          icon={Target}
          iconClass="text-danger"
          dotClass="bg-danger"
          items={report.weak_points}
          emptyText="Qeyd olunmayıb."
        />
      </div>

      {report.recommended_topics.length > 0 && (
        <Card className="p-8 print:break-inside-avoid">
          <div className="flex items-center gap-2">
            <BookOpen className="h-4 w-4 text-accent" aria-hidden />
            <Eyebrow>Öyrənməli mövzular</Eyebrow>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {report.recommended_topics.map((topic, index) => (
              <Badge key={index} className="px-3 py-1 text-sm text-text-primary">
                {topic}
              </Badge>
            ))}
          </div>
        </Card>
      )}

      <QuestionFeedbackSection items={questionFeedback} />

      <div className="flex flex-wrap items-center gap-3 pt-2 print:hidden">
        <Link to="/interview" className={buttonStyles({ size: 'lg' })}>
          Yeni müsahibə başlat
          <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
        <Link to="/dashboard" className={buttonStyles({ variant: 'secondary', size: 'lg' })}>
          Dashboard
        </Link>
      </div>
    </div>
  )
}

export default function InterviewReport() {
  const { id } = useParams()

  const { data, isLoading, isError } = useQuery({
    queryKey: ['interview-report', id],
    queryFn: () => getInterviewReport(Number(id)),
    enabled: !!id,
  })

  return (
    <PageTransition>
      <div className="mx-auto max-w-3xl px-6 py-10 sm:px-8 print:max-w-none print:px-0 print:py-0">
        <Link
          to="/dashboard"
          className={buttonStyles({ variant: 'ghost', size: 'sm', className: '-ml-3 print:hidden' })}
        >
          <ArrowLeft className="h-4 w-4" aria-hidden />
          Dashboard
        </Link>

        {isLoading && <ReportSkeleton />}
        {!isLoading && (isError || !data) && <ReportMissing />}
        {data && <ReportContent data={data} />}
      </div>
    </PageTransition>
  )
}