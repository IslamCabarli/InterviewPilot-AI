import { useState } from 'react'
import { ArrowRight, Check, MessageCircle, X } from 'lucide-react'
import { Link } from 'react-router'
import LandingFooter from '../components/landing/LandingFooter'
import LandingHeader from '../components/landing/LandingHeader'
import SkipLink from '../components/SkipLink'
import { Badge, Card, Eyebrow } from '../components/ui'
import { buttonStyles } from '../components/ui/buttonStyles'
import { cn } from '../lib/cn'

const WHATSAPP_NUMBER = '994554630820'

export default function Pricing() {
  const [interval, setInterval] = useState<'monthly' | 'yearly'>('monthly')

  const proPrice = interval === 'monthly' ? '$2.99' : '$25.99'
  const proSuffix = interval === 'monthly' ? '/ay' : '/il'
  const whatsappText = encodeURIComponent(
    `Salam! InterviewPilot AI Pro (${interval === 'monthly' ? 'Aylıq $2.99' : 'İllik $25.99'}) planı haqqında məlumat almaq istəyirəm.`,
  )

  return (
    <div className="min-h-screen bg-bg">
      <SkipLink />
      <LandingHeader isSubpage />

      <main id="main" tabIndex={-1} className="outline-none">
        <section className="mx-auto max-w-5xl px-6 py-16 sm:py-20">
          <div className="text-center">
            <Eyebrow>Qiymət planları</Eyebrow>
            <h1 className="mx-auto mt-3 max-w-2xl font-display text-3xl font-semibold tracking-tight sm:text-5xl">
              Şəffaf qiymətlər — pulsuz başla, hazır olanda yüksəlt
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-text-secondary">
              Kart məlumatı daxil etmədən Free planla AI texniki müsahibəni sına. Daha çox müsahibə, səsli rejim və CV əsasında fərdi suallar üçün Pro plana keç.
            </p>

            <div
              role="group"
              aria-label="Ödəniş dövrü seçimi"
              className="mt-8 inline-flex rounded-md border border-border bg-surface p-1"
            >
              <button
                type="button"
                aria-pressed={interval === 'monthly'}
                onClick={() => setInterval('monthly')}
                className={cn(
                  'rounded px-4 py-1.5 text-xs font-medium transition-colors',
                  interval === 'monthly'
                    ? 'bg-accent text-accent-foreground'
                    : 'text-text-secondary hover:text-text-primary',
                )}
              >
                Aylıq ödəniş
              </button>
              <button
                type="button"
                aria-pressed={interval === 'yearly'}
                onClick={() => setInterval('yearly')}
                className={cn(
                  'rounded px-4 py-1.5 text-xs font-medium transition-colors',
                  interval === 'yearly'
                    ? 'bg-accent text-accent-foreground'
                    : 'text-text-secondary hover:text-text-primary',
                )}
              >
                İllik · 27% qənaət
              </button>
            </div>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            <Card className="flex flex-col justify-between p-8">
              <div>
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-xl font-semibold">Free</h2>
                  <Badge>Həmişə pulsuz</Badge>
                </div>
                <p className="mt-4">
                  <span className="font-display text-4xl font-semibold">$0</span>
                  <span className="text-sm text-text-secondary">/ay</span>
                </p>
                <p className="mt-2 text-sm text-text-secondary">
                  Platformanı yoxlamaq və ilk texniki müsahibə təcrübəsini qazanmaq üçün.
                </p>

                <ul className="mt-6 space-y-3 text-sm">
                  <li className="flex items-center gap-2.5">
                    <Check className="h-4 w-4 shrink-0 text-positive" aria-hidden />
                    Ayda 2 tam AI müsahibə sessiyası
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="h-4 w-4 shrink-0 text-positive" aria-hidden />
                    6 istiqamət (Backend, Frontend, Fullstack, DevOps, System Design, HR)
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="h-4 w-4 shrink-0 text-positive" aria-hidden />
                    Yazılı müsahibə + Live Coding tapşırıqları
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="h-4 w-4 shrink-0 text-positive" aria-hidden />
                    AZ, EN və RU dil seçimi + XP və səviyyə izləmə
                  </li>
                  <li className="flex items-center gap-2.5 text-text-secondary">
                    <X className="h-4 w-4 shrink-0" aria-hidden />
                    Səsli müsahibə (STT + Neural TTS)
                  </li>
                  <li className="flex items-center gap-2.5 text-text-secondary">
                    <X className="h-4 w-4 shrink-0" aria-hidden />
                    CV (PDF) əsasında fərdiləşdirilmiş suallar
                  </li>
                </ul>
              </div>

              <Link
                to="/register"
                className={buttonStyles({ variant: 'secondary', size: 'lg', className: 'mt-8 w-full justify-center' })}
              >
                Pulsuz qeydiyyatdan keç
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </Card>

            <Card className="flex flex-col justify-between border-accent p-8">
              <div>
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-xl font-semibold">Pro</h2>
                  <Badge tone="accent">Ən çox seçilən</Badge>
                </div>
                <p className="mt-4">
                  <span className="font-display text-4xl font-semibold">{proPrice}</span>
                  <span className="text-sm text-text-secondary">{proSuffix}</span>
                </p>
                <p className="mt-2 text-sm text-text-secondary">
                  Aktiv iş axtarışında olan və real səsli müsahibə mühitində tam hazırlaşmaq istəyənlər üçün.
                </p>

                <ul className="mt-6 space-y-3 text-sm">
                  <li className="flex items-center gap-2.5">
                    <Check className="h-4 w-4 shrink-0 text-positive" aria-hidden />
                    Ayda 20 tam AI müsahibə sessiyası
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="h-4 w-4 shrink-0 text-positive" aria-hidden />
                    Real vaxtda səsli müsahibə (AZ, EN, RU STT + Neural TTS)
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="h-4 w-4 shrink-0 text-positive" aria-hidden />
                    CV yükləmə və təcrübənə uyğun fərdi suallar
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="h-4 w-4 shrink-0 text-positive" aria-hidden />
                    Live Coding tapşırıqları və kod keyfiyyəti təhlili
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="h-4 w-4 shrink-0 text-positive" aria-hidden />
                    Sual-sual ideal cavab nümunələri ilə tam hesabat
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="h-4 w-4 shrink-0 text-positive" aria-hidden />
                    PDF hesabat çıxarışı + LinkedIn paylaşım sertifikatı
                  </li>
                </ul>
              </div>

              <div className="mt-8 space-y-2">
                <Link
                  to="/register"
                  className={buttonStyles({ size: 'lg', className: 'w-full justify-center' })}
                >
                  Hesab yarat və Pro-ya keç
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappText}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonStyles({ variant: 'ghost', size: 'sm', className: 'w-full justify-center' })}
                >
                  <MessageCircle className="h-4 w-4" aria-hidden />
                  WhatsApp dəstək ilə sual ver
                </a>
              </div>
            </Card>
          </div>
        </section>
      </main>

      <LandingFooter />
    </div>
  )
}
