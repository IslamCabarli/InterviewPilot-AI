import { ChevronDown } from 'lucide-react'
import { Eyebrow } from '../ui'

const faqs = [
  {
    question: 'InterviewPilot AI nədir və necə işləyir?',
    answer:
      'InterviewPilot AI proqramçılar və texnologiya mütəxəssisləri üçün süni intellekt əsaslı texniki müsahibə simulyatorudur. Sahəni və çətinlik səviyyəsini seçirsiniz, AI müsahibəçi real vaxtda səslə və ya mətnlə suallar verir, cavablarınıza uyğun əlavə suallar soruşur və sonda ətraflı qiymətləndirmə hesabatı hazırlayır.',
  },
  {
    question: 'Hansı sahələr üzrə texniki müsahibəyə hazırlaşmaq olar?',
    answer:
      'Backend, Frontend, DevOps, System Design və HR müsahibələri üzrə Easy səviyyəsindən Senior səviyyəsinə qədər real müsahibə ssenariləri ilə məşq edə bilərsiniz.',
  },
  {
    question: 'Səsli müsahibə necə işləyir?',
    answer:
      'Mikrofon vasitəsilə cavablarınızı təbii şəkildə danışırsınız, sistem nitqinizi mətnə çevirir və AI müsahibəçi sizə səsli şəkildə cavab verir. İstəsəniz suallara yazılı olaraq da cavab verə bilərsiniz.',
  },
  {
    question: 'CV yükləyərək fərdi suallar almaq mümkündürmü?',
    answer:
      'Bəli. CV-nizi yüklədikdə AI müsahibəçi sizin real iş təcrübənizə, istifadə etdiyiniz texnologiyalara və layihələrinizə uyğun fərdiləşdirilmiş texniki suallar hazırlayır.',
  },
  {
    question: 'Müsahibədən sonra hansı hesabatı alıram?',
    answer:
      'Hər müsahibənin sonunda ümumi bal, kateqoriyalar üzrə bal bölgüsü, güclü və zəif tərəflərinizin təhlili və növbəti mərhələdə öyrənməli olduğunuz mövzular bir səhifədə təqdim olunur.',
  },
  {
    question: 'InterviewPilot AI-dan istifadə etmək ödənişsizdir?',
    answer:
      'Pulsuz başlamaq mümkündür — qeydiyyat bir dəqiqə çəkir və kart məlumatı tələb olunmur. Daha çox müsahibə limiti və əlavə imkanlar üçün Pro planları, həmçinin açıq mənbəli lokal quraşdırma seçimi mövcuddur.',
  },
]

export default function Faq() {
  return (
    <section id="faq" className="scroll-mt-20 border-t border-border">
      <div className="mx-auto max-w-6xl px-6 py-20">
        <Eyebrow>Tez-tez verilən suallar</Eyebrow>
        <h2 className="mt-3 max-w-xl font-display text-3xl font-semibold tracking-tight">
          Müsahibə hazırlığı haqqında suallar
        </h2>

        <div className="mt-10 divide-y divide-border border-y border-border">
          {faqs.map(({ question, answer }) => (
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
