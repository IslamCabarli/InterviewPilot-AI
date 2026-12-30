import { useEffect } from 'react'
import { useQuery } from '@tanstack/react-query'
import { ArrowRight, Award, BookOpen, CheckCircle2, ExternalLink } from 'lucide-react'
import { Link, useParams } from 'react-router'
import { getSharedReport } from '../api/interview'
import { getDifficultyLabel, getTypeLabel } from '../components/interview/options'
import ScoreRing, { type ScoreTone } from '../components/interview/ScoreRing'
import LandingFooter from '../components/landing/LandingFooter'
import LandingHeader from '../components/landing/LandingHeader'
import ScoreBar from '../components/ScoreBar'
import SkipLink from '../components/SkipLink'
import { Badge, Card, Eyebrow, Skeleton } from '../components/ui'
import { buttonStyles } from '../components/ui/buttonStyles'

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
  return { label: 'Məşq tamamlandı', tone: 'danger' }
}

export default function SharedReport() {
  const { token } = useParams()

  const { data, isLoading, isError } = useQuery({
    queryKey: ['shared-report', token],
    queryFn: () => getSharedReport(String(token)),
    enabled: !!token,
    retry: false,
  })

  useEffect(() => {
    if (!data) return
    const typeLabel = getTypeLabel(data.interview.type)
    const scorePart =
      data.interview.overall_score !== null ? `${data.interview.overall_score}/100` : 'Tamamlandı'
    document.title = `${data.candidate_name} · ${typeLabel} (${scorePart}) — InterviewPilot AI`

    const ogImage = document.head.querySelector<HTMLMetaElement>('meta[property="og:image"]')
    if (ogImage && data.og_image_url) {
      ogImage.setAttribute('content', data.og_image_url)
    }
  }, [data])

  const score = data?.interview.overall_score ?? null
  const verdict = score !== null ? getVerdict(score) : null
  const completedDate = data?.interview.completed_at
    ? new Intl.DateTimeFormat('az-AZ', { dateStyle: 'medium' }).format(
        new Date(data.interview.completed_at),
      )
    : null
  const linkedInShareUrl = data?.share_url
    ? `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(data.share_url)}`
    : null

  return (
    <div className="min-h-screen bg-bg">
      <SkipLink />
      <LandingHeader isSubpage />

      <main id="main" tabIndex={-1} className="outline-none">
        <div className="mx-auto max-w-3xl px-6 py-12 sm:py-16">
          {isLoading && (
            <div role="status" aria-label="Nəticə yüklənir" className="space-y-6">
              <Skeleton className="h-10 w-64" />
              <Skeleton className="h-56 w-full" />
              <Skeleton className="h-48 w-full" />
            </div>
          )}

          {!isLoading && (isError || !data) && (
            <Card className="p-10 text-center">
              <h1 className="font-display text-2xl font-semibold">Sertifikat tapılmadı</h1>
              <p className="mt-2 text-sm text-text-secondary">
                Bu paylaşım linki mövcud deyil və ya sahibi tərəfindən deaktiv edilib.
              </p>
              <Link to="/" className={buttonStyles({ className: 'mt-6' })}>
                InterviewPilot AI ana səhifəsi
              </Link>
            </Card>
          )}

          {data && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="inline-flex items-center gap-1.5 text-xs font-medium text-accent">
                    <Award className="h-4 w-4" aria-hidden />
                    Təsdiqlənmiş AI Texniki Müsahibə Nəticəsi
                  </div>
                  <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight">
                    {data.candidate_name}
                  </h1>
                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    <Badge tone="accent">{getTypeLabel(data.interview.type)}</Badge>
                    <Badge>{getDifficultyLabel(data.interview.difficulty)}</Badge>
                    {data.interview.language && (
                      <Badge>
                        {languageLabels[data.interview.language] ?? data.interview.language}
                      </Badge>
                    )}
                    {completedDate && (
                      <span className="font-mono text-xs text-text-secondary">{completedDate}</span>
                    )}
                  </div>
                </div>

                {linkedInShareUrl && (
                  <a
                    href={linkedInShareUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={buttonStyles({ variant: 'secondary', size: 'sm' })}
                  >
                    LinkedIn-də paylaş
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden />
                  </a>
                )}
              </div>

              <Card className="flex flex-col items-center gap-8 border-accent/40 p-8 text-center md:flex-row md:text-left">
                {score !== null && verdict && <ScoreRing score={score} tone={verdict.tone} />}
                <div>
                  <Eyebrow>AI Müsahibəçi Xülasəsi</Eyebrow>
                  <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight">
                    {verdict ? verdict.label : 'Müsahibə tamamlandı'}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-text-secondary">
                    {data.report.summary}
                  </p>
                </div>
              </Card>

              {data.interview.score_breakdown && (
                <Card className="p-8">
                  <Eyebrow>5 meyar üzrə bal bölgüsü</Eyebrow>
                  <div className="mt-6 space-y-5">
                    {Object.entries(data.interview.score_breakdown).map(([key, value], index) => (
                      <ScoreBar
                        key={key}
                        label={scoreLabels[key]?.label ?? key}
                        value={value}
                        max={scoreLabels[key]?.max ?? 25}
                        delay={0.1 + index * 0.06}
                      />
                    ))}
                  </div>
                </Card>
              )}

              {data.report.strong_points.length > 0 && (
                <Card className="p-6">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-positive" aria-hidden />
                    <Eyebrow>Önə çıxan güclü tərəflər</Eyebrow>
                  </div>
                  <ul className="mt-4 space-y-2.5">
                    {data.report.strong_points.map((point, idx) => (
                      <li key={idx} className="flex gap-3 text-sm leading-relaxed">
                        <span
                          aria-hidden
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-positive"
                        />
                        {point}
                      </li>
                    ))}
                  </ul>
                </Card>
              )}

              {data.report.recommended_topics.length > 0 && (
                <Card className="p-6">
                  <div className="flex items-center gap-2">
                    <BookOpen className="h-4 w-4 text-accent" aria-hidden />
                    <Eyebrow>Müzakirə və tövsiyə mövzuları</Eyebrow>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {data.report.recommended_topics.map((topic, idx) => (
                      <Badge key={idx}>{topic}</Badge>
                    ))}
                  </div>
                </Card>
              )}

              <Card className="flex flex-col items-start justify-between gap-6 border-accent bg-surface-muted/40 p-8 sm:flex-row sm:items-center">
                <div>
                  <Eyebrow>Özünü yoxla</Eyebrow>
                  <h2 className="mt-2 font-display text-xl font-semibold tracking-tight">
                    Bəs sən bu müsahibədən neçə bal toplayardın?
                  </h2>
                  <p className="mt-1.5 text-sm text-text-secondary">
                    InterviewPilot AI ilə səsli və ya Live Coding texniki müsahibədən pulsuz keç, real səviyyəni öyrən.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Link to="/register" className={buttonStyles({ size: 'lg' })}>
                    Pulsuz başla
                    <ArrowRight className="h-4 w-4" aria-hidden />
                  </Link>
                  <Link
                    to={`/interviews/${data.interview.type}`}
                    className={buttonStyles({ variant: 'secondary', size: 'lg' })}
                  >
                    {getTypeLabel(data.interview.type)} sualları
                  </Link>
                </div>
              </Card>
            </div>
          )}
        </div>
      </main>

      <LandingFooter />
    </div>
  )
}
