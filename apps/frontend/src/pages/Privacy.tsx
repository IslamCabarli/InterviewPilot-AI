import LandingFooter from '../components/landing/LandingFooter'
import LandingHeader from '../components/landing/LandingHeader'
import SkipLink from '../components/SkipLink'
import { Eyebrow } from '../components/ui'

export default function Privacy() {
  return (
    <div className="min-h-screen bg-bg">
      <SkipLink />
      <LandingHeader isSubpage />

      <main id="main" tabIndex={-1} className="outline-none">
        <article className="mx-auto max-w-3xl px-6 py-16">
          <Eyebrow>Hüquqi sənəd</Eyebrow>
          <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            Məxfilik Siyasəti (Privacy Policy)
          </h1>
          <p className="mt-2 font-mono text-xs text-text-secondary">
            Son yenilənmə tarixi: 1 Yanvar 2027
          </p>

          <div className="mt-8 space-y-6 text-sm leading-relaxed text-text-secondary">
            <section className="space-y-2">
              <h2 className="font-display text-lg font-semibold text-text-primary">
                1. Ümumi məlumat
              </h2>
              <p>
                InterviewPilot AI (`interviewpilotai.tech`) istifadəçilərin şəxsi məlumatlarının təhlükəsizliyinə və məxfiliyinə ciddi yanaşır. Bu sənəd platformadan istifadə zamanı hansı məlumatların toplandığını, necə emal edildiyini və istifadəçi hüquqlarını izah edir.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-display text-lg font-semibold text-text-primary">
                2. Toplanan məlumatlar
              </h2>
              <ul className="list-disc space-y-1.5 pl-5">
                <li>
                  <strong className="text-text-primary">Hesab məlumatları:</strong> Qeydiyyat zamanı təqdim etdiyiniz ad, e-poçt ünvanı və şifrələnmiş (hash olunmuş) parol.
                </li>
                <li>
                  <strong className="text-text-primary">Müsahibə və səs məlumatları:</strong> Səsli müsahibə zamanı göndərdiyiniz səs yazıları nitqin mətnə çevrilməsi (STT) üçün emal edilir, cavab mətnləri və qiymətləndirmə hesabatları şəxsi hesabınızda saxlanılır.
                </li>
                <li>
                  <strong className="text-text-primary">CV faylları:</strong> Könüllü olaraq yüklədiyiniz PDF CV faylından çıxarılan mətn yalnız sizin müsahibə suallarınızı fərdiləşdirmək məqsədilə istifadə olunur və istənilən vaxt Profil bölməsindən silinə bilər.
                </li>
              </ul>
            </section>

            <section className="space-y-2">
              <h2 className="font-display text-lg font-semibold text-text-primary">
                3. Açıq paylaşım linkləri (/share)
              </h2>
              <p>
                Müsahibə hesabatları standart olaraq tam məxfidir. Yalnız siz hesabat səhifəsində "Paylaşım linki yarat" düyməsini sıxdıqda ümumi balınız, adınız və xülasə hesabatınız üçün açıq sertifikat linki yaradılır. Sual-cavab transkriptiniz və CV məlumatlarınız açıq linkdə paylaşılmır və paylaşımı istənilən an dayandıra bilərsiniz.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-display text-lg font-semibold text-text-primary">
                4. Kukilər (Cookies) və təhlükəsizlik
              </h2>
              <p>
                Platforma təhlükəsiz sessiya idarəetməsi üçün `HttpOnly`, `Secure` və `SameSite` kukilərdən və TLS (HTTPS) şifrələməsindən istifadə edir. Üçüncü tərəf reklam izləmə kukilərindən istifadə edilmir.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-display text-lg font-semibold text-text-primary">
                5. Məlumatların silinməsi hüququ
              </h2>
              <p>
                Tənzimləmələr (`/settings`) səhifəsindən hesabınızı və onunla əlaqəli bütün müsahibə, CV və hesabat məlumatlarını birdəfəlik silə bilərsiniz.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-display text-lg font-semibold text-text-primary">
                6. Üçüncü tərəf xidmətləri
              </h2>
              <p>
                Müsahibə suallarının hazırlanması, cavabların qiymətləndirilməsi və CV əsasında fərdiləşdirmə məqsədilə müsahibə məlumatlarınız və CV mətniniz{' '}
                <strong className="text-text-primary">Google Gemini API</strong> xidmətinə göndərilir. Bu məlumatlar yalnız müsahibə sessiyasının aparılması və qiymətləndirmə hesabatının yaradılması üçün emal olunur.
              </p>
            </section>
          </div>
        </article>
      </main>

      <LandingFooter />
    </div>
  )
}
