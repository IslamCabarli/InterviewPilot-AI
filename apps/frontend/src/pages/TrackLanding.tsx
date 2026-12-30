import { ArrowRight, BookOpen, CheckCircle2, Code2, Mic } from 'lucide-react'
import { Link, useParams } from 'react-router'
import LandingFooter from '../components/landing/LandingFooter'
import LandingHeader from '../components/landing/LandingHeader'
import SkipLink from '../components/SkipLink'
import { Badge, Card, Eyebrow } from '../components/ui'
import { buttonStyles } from '../components/ui/buttonStyles'
import { getInterviewTrackBySlug, INTERVIEW_TRACKS } from '../data/interviewTracks'
import { getQuestionGuideBySlug } from '../data/questionGuides'
import NotFound from './NotFound'

const RUBRIC_DIMENSIONS = [
  { name: 'Texniki bilik', max: 25, desc: 'Arxitektura, dilin daxili mexanizmləri və dəqiqlik' },
  { name: 'Problem həlli', max: 20, desc: 'Alqoritmik yanaşma, Live Coding və edge-case təhlili' },
  { name: 'Kommunikasiya', max: 20, desc: 'Fikri strukturlaşdırılmış və aydın izah etmək' },
  { name: 'Best practices', max: 20, desc: 'Təhlükəsizlik, testləşdirmə və təmiz kod standartları' },
  { name: 'Özünəinam', max: 15, desc: 'Dərinləşdirici follow-up suallarda tutarlılıq' },
]

export default function TrackLanding() {
  const { slug } = useParams()
  const track = getInterviewTrackBySlug(slug)

  if (!track) {
    return <NotFound />
  }

  const relatedGuide = getQuestionGuideBySlug(track.relatedGuideSlug)
  const otherTracks = INTERVIEW_TRACKS.filter((item) => item.slug !== track.slug)

  return (
    <div className="min-h-screen bg-bg">
      <SkipLink />
      <LandingHeader isSubpage />

      <main id="main" tabIndex={-1} className="outline-none">
        <section className="mx-auto max-w-6xl px-6 pb-16 pt-12 sm:pt-16">
          <nav aria-label="Breadcrumb" className="mb-6 text-xs text-text-secondary">
            <Link to="/" className="hover:text-text-primary">
              Ana səhifə
            </Link>
            <span className="mx-2">/</span>
            <span className="text-text-primary">{track.shortLabel} Müsahibə</span>
          </nav>

          <div className="flex flex-wrap items-center gap-2">
            <Badge tone="accent">{track.shortLabel} Simulyatoru</Badge>
            <Badge>
              <Mic className="mr-1 inline h-3 w-3" aria-hidden />
              AZ · EN · RU Səsli Müsahibə
            </Badge>
            {track.hasLiveCoding && (
              <Badge tone="positive">
                <Code2 className="mr-1 inline h-3 w-3" aria-hidden />
                Live Coding Daxildir
              </Badge>
            )}
          </div>

          <h1 className="mt-5 max-w-3xl font-display text-3xl font-semibold leading-tight tracking-tight sm:text-5xl">
            {track.h1}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-text-secondary">
            {track.heroSubtitle}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link to="/register" className={buttonStyles({ size: 'lg' })}>
              {track.shortLabel} müsahibəsinə pulsuz başla
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
            {relatedGuide && (
              <Link
                to={`/questions/${relatedGuide.slug}`}
                className={buttonStyles({ variant: 'secondary', size: 'lg' })}
              >
                <BookOpen className="h-4 w-4" aria-hidden />
                İdeal cavab bələdçisini oxu
              </Link>
            )}
          </div>

          <div className="mt-10 flex flex-wrap gap-2">
            {track.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-border bg-surface px-3 py-1 font-mono text-xs text-text-secondary"
              >
                {tech}
              </span>
            ))}
          </div>
        </section>

        <section className="border-t border-border bg-surface-muted/30">
          <div className="mx-auto max-w-6xl px-6 py-16">
            <Eyebrow>Nələr yoxlanılır?</Eyebrow>
            <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight sm:text-3xl">
              AI müsahibəçinin {track.shortLabel} üzrə əsas fokus sahələri
            </h2>

            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {track.evaluationFocus.map((focus) => (
                <Card key={focus.title}>
                  <div className="flex items-center gap-2 text-accent">
                    <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden />
                    <h3 className="font-display text-base font-semibold text-text-primary">
                      {focus.title}
                    </h3>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-text-secondary">{focus.detail}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-border">
          <div className="mx-auto max-w-6xl px-6 py-16">
            <Eyebrow>Nümunə müsahibə sualları</Eyebrow>
            <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight sm:text-3xl">
              Real {track.shortLabel} sessiyalarında qarşılaşacağın sual tipləri
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-text-secondary">
              Canlı müsahibədə AI sizin cavabınıza əsasən əlavə dərinləşdirici suallar verir və CV-nizdəki layihələrə uyğunlaşır.
            </p>

            <div className="mt-8 space-y-4">
              {track.sampleQuestions.map((item, idx) => (
                <Card key={idx} className="space-y-3 p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs text-text-secondary">
                      Nümunə sual #{idx + 1}
                    </span>
                    <Badge tone={item.level === 'Senior' || item.level === 'Hard' ? 'accent' : 'neutral'}>
                      {item.level}
                    </Badge>
                  </div>
                  <h3 className="font-display text-base font-semibold leading-snug text-text-primary">
                    {item.question}
                  </h3>
                  <p className="text-sm leading-relaxed text-text-secondary">
                    <strong className="font-medium text-text-primary">AI nəyi qiymətləndirir: </strong>
                    {item.whatAiChecks}
                  </p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-border bg-surface-muted/40">
          <div className="mx-auto max-w-6xl px-6 py-16">
            <Eyebrow>100 ballıq qiymətləndirmə</Eyebrow>
            <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight sm:text-3xl">
              Müsahibə sonunda 5 meyar üzrə şəffaf hesabat
            </h2>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {RUBRIC_DIMENSIONS.map((dim) => (
                <Card key={dim.name} className="p-5">
                  <p className="font-mono text-xs text-accent">Maks. {dim.max} bal</p>
                  <h3 className="mt-2 font-display text-sm font-semibold">{dim.name}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-text-secondary">{dim.desc}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-border">
          <div className="mx-auto max-w-6xl px-6 py-16">
            <Eyebrow>Digər istiqamətlər</Eyebrow>
            <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight">
              Başqa texniki müsahibə istiqamətlərini də araşdır
            </h2>
            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {otherTracks.map((other) => (
                <Link
                  key={other.slug}
                  to={`/interviews/${other.slug}`}
                  className="rounded-lg border border-border bg-surface p-4 transition-colors hover:border-accent"
                >
                  <p className="font-display text-sm font-semibold">{other.shortLabel}</p>
                  <p className="mt-1 text-xs text-text-secondary">Simulyator və suallar →</p>
                </Link>
              ))}
            </div>

            <Card className="mt-12 flex flex-col items-start justify-between gap-6 p-8 sm:flex-row sm:items-center">
              <div>
                <h2 className="font-display text-2xl font-semibold tracking-tight">
                  Öz {track.shortLabel} səviyyəni indi yoxla
                </h2>
                <p className="mt-1.5 text-sm text-text-secondary">
                  Pulsuz qeydiyyatdan keç, 1 dəqiqəyə ilk AI müsahibəni başlat və 100 üzərindən balını öyrən.
                </p>
              </div>
              <Link to="/register" className={buttonStyles({ size: 'lg' })}>
                Pulsuz məşqə başla
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </Card>
          </div>
        </section>
      </main>

      <LandingFooter />
    </div>
  )
}
