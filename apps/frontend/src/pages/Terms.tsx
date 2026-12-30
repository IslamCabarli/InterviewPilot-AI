import LandingFooter from '../components/landing/LandingFooter'
import LandingHeader from '../components/landing/LandingHeader'
import SkipLink from '../components/SkipLink'
import { Eyebrow } from '../components/ui'

export default function Terms() {
  return (
    <div className="min-h-screen bg-bg">
      <SkipLink />
      <LandingHeader isSubpage />

      <main id="main" tabIndex={-1} className="outline-none">
        <article className="mx-auto max-w-3xl px-6 py-16">
          <Eyebrow>Hüquqi sənəd</Eyebrow>
          <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            İstifadə Şərtləri (Terms of Service)
          </h1>
          <p className="mt-2 font-mono text-xs text-text-secondary">
            Son yenilənmə tarixi: 30 Dekabr 2026
          </p>

          <div className="mt-8 space-y-6 text-sm leading-relaxed text-text-secondary">
            <section className="space-y-2">
              <h2 className="font-display text-lg font-semibold text-text-primary">
                1. Xidmətin təyinatı
              </h2>
              <p>
                InterviewPilot AI proqramçılar və texnologiya mütəxəssisləri üçün süni intellekt əsaslı texniki müsahibə hazırlığı və özünüqiymətləndirmə platformasıdır. Platformada təqdim olunan ballar və rəylər tədris və məşq məqsədi daşıyır.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-display text-lg font-semibold text-text-primary">
                2. Hesab təhlükəsizliyi və ədalətli istifadə
              </h2>
              <p>
                İstifadəçi öz hesab məlumatlarının qorunmasına görə məsuliyyət daşıyır. Avtomatlaşdırılmış botlar vasitəsilə API limitlərini sui-istifadə etmək, sistemin normal işinə mane olmaq və ya qanunsuz məzmun yükləmək qadağandır.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-display text-lg font-semibold text-text-primary">
                3. Planlar və abunəliklər
              </h2>
              <p>
                Free plan aylıq müəyyən edilmiş pulsuz müsahibə kvotası təqdim edir. Pro abunəlik aktiv dövr ərzində artırılmış aylıq müsahibə limiti, səsli rejim, CV fərdiləşdirməsi və tam hesabat imkanlarını açır.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-display text-lg font-semibold text-text-primary">
                4. Əqli mülkiyyət
              </h2>
              <p>
                İstifadəçinin müsahibə zamanı yazdığı kodlar, cavablar və yüklədiyi CV istifadəçinin özünə məxsusdur. Platformanın proqram təminatı açıq mənbəli komponentlər və müvafiq lisenziya şərtləri əsasında qorunur.
              </p>
            </section>
          </div>
        </article>
      </main>

      <LandingFooter />
    </div>
  )
}
