import { QUESTION_GUIDES_EN, QUESTION_GUIDES_RU } from './questionGuides.localized'
import type { PublicLocale } from './landingContent'

export interface GuideQuestionItem {
  question: string
  shortAnswer: string
  keyPoints: string[]
  pitfall: string
}

export interface QuestionGuide {
  slug: string
  trackSlug: 'backend' | 'frontend' | 'fullstack' | 'devops' | 'system-design' | 'hr'
  categoryLabel: string
  readingTime: string
  updatedAt: string
  title: string
  seoTitle: string
  seoDescription: string
  intro: string
  items: GuideQuestionItem[]
}

export const QUESTION_GUIDES: QuestionGuide[] = [
  {
    slug: 'backend-laravel-sql-musahibe-suallari',
    trackSlug: 'backend',
    categoryLabel: 'Backend · Laravel · SQL',
    readingTime: '8 dəq oxu',
    updatedAt: '2026-12-30',
    title: 'Azərbaycanca Backend, Laravel və SQL Müsahibə Sualları və İdeal Cavablar',
    seoTitle: 'Backend, Laravel və SQL Müsahibə Sualları və Cavabları (2026) · InterviewPilot AI',
    seoDescription:
      'Backend proqramçı müsahibələrində ən çox verilən PHP, Laravel, PostgreSQL/MySQL indeksasiya, Redis, Queue və REST API sualları və strukturlaşdırılmış ideal cavab nümunələri.',
    intro:
      'Backend texniki müsahibələrində sadəcə sintaksisi bilmək kifayət etmir — müsahibəçi verilənlər bazası darvazalarını, konkurent sorğularda data tutarlılığını və arxitektura qərarlarını necə əsaslandırdığınızı yoxlayır.',
    items: [
      {
        question: '1. Laravel Service Container və Dependency Injection nə işə yarayır?',
        shortAnswer:
          'Service Container sinif asılılıqlarını (dependencies) avtomatik həll edən və interfeysləri konkret implementasiyalara bağlayan IoC (Inversion of Control) mexanizmidir.',
        keyPoints: [
          'Kodu konkret siniflərdən (məs. StripeGateway, GeminiProvider) ayırıb interfeys üzərindən işlətməyə imkan verir.',
          'Unit və Feature testlərdə real xarici servis əvəzinə saxta (Fake/Mock) implementasiya ötürməyi asanlaşdırır.',
          'Singleton, scoped və transient həyat dövrlərini (lifecycle) mərkəzi AppServiceProvider-də idarə edir.',
        ],
        pitfall: 'Yalnız "new yazmamaq üçündür" demək zəif cavab sayılır — mütləq testləşdirmə və loose coupling faydasını vurğulayın.',
      },
      {
        question: '2. N+1 sorğu problemi nədir və production-da necə aşkarlanıb həll edilir?',
        shortAnswer:
          'Əsas siyahı üçün 1 sorğu, siyahıdakı hər N elementin əlaqəli modeli üçün isə dövr daxilində əlavə N ayrı SQL sorğusunun göndərilməsi problemidir.',
        keyPoints: [
          'Həlli: Eager Loading (`Model::with([...])` və ya `loadMissing`) istifadə edərək əlaqəli datanı `WHERE id IN (...)` ilə tək əlavə sorğuda çəkmək.',
          'Laravel-də `Model::preventLazyLoading(! app()->isProduction())` aktivləşdirməklə inkişaf mərhələsində bütün gizli N+1 hallarını dərhal tutmaq olar.',
          'Yalnız lazım olan sütunları (`with("user:id,name")`) seçmək yaddaş sərfiyyatını da azaldır.',
        ],
        pitfall: 'Bütün əlaqələri kor-koranə `$with` massivində default yükləmək hər sorğuda lazımsız ağır JOIN/IN yükləri yaradır.',
      },
      {
        question: '3. SQL-də Composite Index (çoxsütunlu indeks) qurarkən sütunların sırası niyə önəmlidir?',
        shortAnswer:
          'B-Tree indeksləri soldan-sağa (leftmost prefix) qaydası ilə sıralanır; ilk sütun filtrdə yoxdursa, sonrakı sütunlar üzrə indeks effektiv işləmir.',
        keyPoints: [
          '`INDEX(user_id, status, created_at)` həm `(user_id)`, həm `(user_id, status)`, həm də `(user_id, status, created_at)` sorğularını sürətləndirir.',
          'Bərabərlik (`=`) ilə yoxlanan sütunlar əvvələ, aralıq (`>`, `<`, `BETWEEN`) və ya `ORDER BY` sütunu isə sona qoyulmalıdır.',
          '`EXPLAIN ANALYZE` ilə Seq Scan vs Index Scan fərqini real plan üzərində təsdiqləmək lazımdır.',
        ],
        pitfall: 'Hər sütuna ayrıca tək-tək indeks qoyub DB-nin onları həmişə optimal birləşdirəcəyini düşünmək.',
      },
      {
        question: '4. Balans artırma və ya ödəniş əməliyyatında Race Condition-un qarşısını necə alırsınız?',
        shortAnswer:
          'Tranzaksiya daxilində pessimistik kilidləmə (`SELECT ... FOR UPDATE`), atomik SQL ifadələri və ya paylanmış Redis lock + Idempotency Key kombinasiyası ilə.',
        keyPoints: [
          'PHP tərəfdə `$user->balance += 10; $user->save();` etmək paralel iki sorğuda köhnə balansı oxuyub bir yeniləməni itirir (Lost Update).',
          '`DB::transaction` daxilində sətiri `lockForUpdate()` ilə kilidləmək və ya atomik `increment()` işlətmək ardıcıllığı qoruyur.',
          'Xarici webhook-larda unikal `provider_event_id` sütunu ilə təkrar gələn hadisələri idempotent rədd etmək şərtdir.',
        ],
        pitfall: 'Yalnız middleware rate-limit qoymağın paralel race condition-u tam həll etdiyini zənn etmək.',
      },
      {
        question: '5. Queue Worker-lərdə uğursuz olan (failed) işləri təhlükəsiz şəkildə necə idarə edirsiniz?',
        shortAnswer:
          'Job-ları idempotent dizayn etmək, `$tries`, `$backoff` (exponential backoff) və `$timeout` təyin etmək, həmçinin `failed()` metodunda alert/kompensasiya yazmaqla.',
        keyPoints: [
          'Üçüncü tərəf API (məs. AI və ya email servisi) müvəqqəti 429/503 verdikdə eksponensial gözləmə (`[5, 30, 120]`) sistemi boğulmaqdan qoruyur.',
          'Job daxilində bütöv Eloquent model əvəzinə yalnız ID saxlamaq və ya `SerializesModels` davranışını nəzərə almaq köhnə state riskini azaldır.',
          'Yan təsiri olan job (məs. ödəniş və ya bildiriş) yarımçıq kəsildikdə təkrar işə düşəndə dublikat yaratmamalıdır.',
        ],
        pitfall: 'Sonsuz retry qoyaraq queue-nu zəhərli mesajlarla (poison pill) bloklamaq.',
      },
    ],
  },
  {
    slug: 'react-frontend-typescript-musahibe-suallari',
    trackSlug: 'frontend',
    categoryLabel: 'Frontend · React · TypeScript',
    readingTime: '7 dəq oxu',
    updatedAt: '2026-12-30',
    title: 'React, TypeScript və Frontend Müsahibə Sualları və İdeal Cavablar',
    seoTitle: 'React və Frontend Müsahibə Sualları və Cavabları (TypeScript, Performans) · InterviewPilot AI',
    seoDescription:
      'Frontend developer müsahibələrində ən çox soruşulan React 19, JavaScript Event Loop, TypeScript, Core Web Vitals və veb təhlükəsizlik sualları və cavabları.',
    intro:
      'Müasir Frontend müsahibələri təkcə komponent yazmağı deyil, brauzerin render mexanizmini, asinxron axınları, TypeScript tip modelləşdirməsini və Core Web Vitals optimallaşdırmasını ölçür.',
    items: [
      {
        question: '1. React-də komponent nə vaxt yenidən render (re-render) olunur və `useMemo`/`memo` nə vaxt həqiqətən lazımdır?',
        shortAnswer:
          'Komponent öz state-i dəyişəndə, subscribe olduğu Context dəyişəndə və ya valideyn komponent yenidən render olduqda (əgər `React.memo` ilə qorunmayıbsa) re-render olur.',
        keyPoints: [
          'Props dəyişməsə belə valideyn render olunduqda uşaq komponentlər default olaraq yenidən render edilir.',
          'Əvvəlcə state-i aşağı komponentə endirmək (state colocation) və ya `children` kompozisiyasından istifadə etmək `useMemo` səpələməkdən daha təmizdir.',
          '`useMemo` ağır hesablamalarda (məs. minlərlə sətir filtrasiyası) və ya memoizasiya olunmuş komponentə referans sabitliyi lazım olduqda faydalıdır.',
        ],
        pitfall: '"Props dəyişəndə re-render olur" deyib valideyn render-in əsas səbəb olduğunu unutmaq.',
      },
      {
        question: '2. `useEffect` daxilində Stale Closure (köhnəlmiş qapanma) problemi nədir?',
        shortAnswer:
          'Effekt və ya callback yarandığı render anındakı dəyişən qiymətini yadda saxlayır; dependency array natamam olduqda köhnə state oxunur.',
        keyPoints: [
          'State yeniləyərkən funksional forma (`setCount((prev) => prev + 1)`) istifadə etmək xarici `count` asılılığını aradan qaldırır.',
          'Asinxron fetch effektlərində `AbortController` və ya `ignore` bayrağı ilə unmount/dəyişiklik zamanı köhnə cavabları ləğv etmək şərtdir.',
          'ESLint `exhaustive-deps` qaydasını söndürmək əvəzinə effektin dizaynını düzəltmək lazımdır.',
        ],
        pitfall: 'Sonsuz dövrdən qaçmaq üçün dependency array-dən dəyişəni silib gizli bug yaratmaq.',
      },
      {
        question: '3. TypeScript-də `any`, `unknown` və Discriminated Union fərqlərini izah edin.',
        shortAnswer:
          '`any` tip yoxlamasını tamamilə söndürür, `unknown` isə istifadə etməzdən əvvəl tip daraltması (type narrowing) tələb edən təhlükəsiz üst tipdir.',
        keyPoints: [
          'Xarici API və ya `catch (err: unknown)` bloklarında həmişə `unknown` + Zod/type-guard yoxlaması işlədilməlidir.',
          'UI vəziyyətlərini `isLoading?: boolean; error?: string; data?: T` əvəzinə `{ status: "loading" } | { status: "success"; data: T } | { status: "error"; message: string }` kimi modelləşdirmək qeyri-mümkün halları kompilyasiya vaxtı önləyir.',
        ],
        pitfall: 'Type assertion (`as MyType`) ilə runtime yoxlaması etmədən xarici JSON-a kor-koranə güvənmək.',
      },
      {
        question: '4. Core Web Vitals (LCP, INP, CLS) metrikaları nəyi ölçür və necə yaxşılaşdırılır?',
        shortAnswer:
          'LCP əsas görünən məzmunun yüklənmə sürətini, INP istifadəçi qarşılıqlı əlaqəsinə cavab gecikməsini, CLS isə vizual sürüşmə sabitliyini ölçür.',
        keyPoints: [
          'LCP (< 2.5s): Hero başlıq/şəkli JS animasiyası (`opacity: 0`) ilə gizlətməmək, route-ları `lazy()` ilə bölmək və statik HTML prerender etmək.',
          'INP (< 200ms): Ağır siyahılarda virtualization və ya `startTransition`, input-larda debounce tətbiq etmək.',
          'CLS (< 0.1): Şəkillərə açıq `width`/`height` vermək, skeleton ölçülərini real kontentə uyğunlaşdırmaq və `font-display: swap` işlətmək.',
        ],
        pitfall: 'Hələ də köhnəlmiş FID metrikasından danışmaq (Google FID-i INP ilə əvəzləyib).',
      },
    ],
  },
  {
    slug: 'system-design-arxitektura-musahibe-suallari',
    trackSlug: 'system-design',
    categoryLabel: 'System Design · Arxitektura',
    readingTime: '9 dəq oxu',
    updatedAt: '2026-12-30',
    title: 'System Design və Yüksək Yüklü Sistemlər Üzrə Müsahibə Sualları',
    seoTitle: 'System Design Müsahibə Sualları Azərbaycanca (Miqyaslanma, Caching, Queue) · InterviewPilot AI',
    seoDescription:
      'Middle və Senior mühəndislər üçün System Design müsahibə bələdçisi: üfüqi miqyaslanma, Redis keş strategiyaları, DB sharding, rate limiting və paylanmış sistem sualları.',
    intro:
      'System Design müsahibəsində tək bir "doğru" cavab olmur — müsahibəçi sizin qeyri-müəyyən problemi necə strukturlaşdırdığınızı, rəqəmlərlə darboğazları necə tapdığınızı və trade-off-ları necə müqayisə etdiyinizi qiymətləndirir.',
    items: [
      {
        question: '1. System Design sualına müsahibədə hansı ardıcıllıqla yanaşmaq lazımdır?',
        shortAnswer:
          'Dərhal qutular çəkmək əvəzinə: 1) Funksional/Qeyri-funksional tələblər, 2) Yük hesablaması (RPS/Storage), 3) API və Data sxemi, 4) High-level dizayn, 5) Darboğazlar və miqyaslanma.',
        keyPoints: [
          'Oxuma/yazma nisbətini (read-heavy vs write-heavy) və tutarlılıq tələbini (strong vs eventual consistency) ilk 3 dəqiqədə dəqiqləşdirin.',
          'Sadə işlək arxitekturadan başlayıb yalnız yük tələb etdikdə şardinq və ya mikroservis əlavə edin.',
        ],
        pitfall: 'Tələbləri soruşmadan birbaşa Kafka və Kubernetes sadalamağa başlamaq (over-engineering).',
      },
      {
        question: '2. Cache-Aside, Write-Through və Write-Back strategiyaları nə vaxt seçilir?',
        shortAnswer:
          'Oxuma ağırlıqlı tətbiqlərin əksəriyyətində Cache-Aside (lazy loading) ən sadə və dayanıqlı seçimdir; Write-Through güclü oxuma tutarlılığı üçün, Write-Back isə ekstremal yazma axını üçündür.',
        keyPoints: [
          'Cache-Aside-da keş çöksə belə sistem (yavaşlasa da) DB üzərindən işləməyə davam edir; DB yenilənəndə keşi yeniləmək əvəzinə `DELETE` (invalidate) etmək race-condition riskini azaldır.',
          'Populyar açarlar üçün TTL jitter (təsadüfi saniyə əlavəsi) eyni anda kütləvi cache miss-in qarşısını alır.',
        ],
        pitfall: 'Keşi əsas həqiqət mənbəyi (source of truth) kimi istifadə edib data itkisi riskini nəzərə almamaq.',
      },
      {
        question: '3. Verilənlər bazasını nə vaxt Read Replica ilə, nə vaxt Sharding ilə miqyaslandırmaq lazımdır?',
        shortAnswer:
          'Darboğaz oxuma sorğularındadırsa Read Replica (və indeks/keş) kifayətdir; tək master server yazma IOPS-una və ya disk həcminə tab gətirmədikdə Sharding tətbiq edilir.',
        keyPoints: [
          'Sharding-dən əvvəl həmişə indeks optimallaşdırması, connection pooling (PgBouncer), keşləmə və tarix üzrə table partitioning dəyərləndirilməlidir.',
          'Shard key seçərkən "celebrity / hot partition" problemini və cross-shard JOIN məhdudiyyətini mütləq qeyd edin.',
        ],
        pitfall: '100 RPS-lik sistem üçün ilk addımda DB sharding təklif etmək.',
      },
      {
        question: '4. API Rate Limiter necə layihələndirilir (Token Bucket vs Sliding Window)?',
        shortAnswer:
          'Token Bucket qısa ani sıçrayışlara (burst) icazə verib orta sürəti qoruyur; Redis Lua skripti ilə qurulan Sliding Window Counter isə sərhəd dəqiqələrindəki ikiqat yük sızmasını önləyir.',
        keyPoints: [
          'Paylanmış API gateway-lərdə sayğac əməliyyatı Redis-də atomik Lua skripti ilə 1 şəbəkə addımında icra olunmalıdır.',
          'Müştəriyə HTTP `429 Too Many Requests` ilə birlikdə `Retry-After` və `X-RateLimit-Remaining` başlıqları qaytarılmalıdır.',
        ],
        pitfall: 'Tək serverin RAM-ında limit saxlayıb 5 konteyner arxasında limitin 5 dəfə pozulmasını unutmaq.',
      },
    ],
  },
  {
    slug: 'hr-behavioral-star-musahibe-suallari',
    trackSlug: 'hr',
    categoryLabel: 'HR · Behavioral · STAR',
    readingTime: '6 dəq oxu',
    updatedAt: '2026-12-30',
    title: 'HR və Behavioral Müsahibədə Ən Çox Verilən Suallar (STAR Metodu)',
    seoTitle: 'HR və Behavioral Müsahibə Sualları və Cavabları (STAR Metodu) · InterviewPilot AI',
    seoDescription:
      'Proqramçılar və IT mütəxəssisləri üçün HR və Behavioral müsahibə sualları: STAR metodu ilə güclü cavab strukturu, komanda konflikti, səhvlərdən dərs çıxarma və karyera sualları.',
    intro:
      'Yüksək texniki bal toplayan bir çox namizəd məhz Behavioral mərhələdə qeyri-müəyyən və ya müdafiə xarakterli cavablara görə imtina alır. STAR metodu təcrübənizi konkret faktlarla təqdim etməyin ən effektiv üsuludur.',
    items: [
      {
        question: '1. STAR metodu nədir və cavabda vaxt bölgüsü necə olmalıdır?',
        shortAnswer:
          'Situation (Vəziyyət - 15%), Task (Tapşırıq/Hədəf - 15%), Action (Sizin atdığınız konkret addımlar - 50%) və Result (Ölçülə bilən nəticə və öyrənilən dərs - 20%).',
        keyPoints: [
          'Hekayəni maksimum 2–2.5 dəqiqəyə sığışdırın ki, müsahibəçinin dərinləşdirici suallarına yer qalsın.',
          '"Biz etdik" əvəzinə komandaya hörməti saxlayaraq şəxsi töhfənizi ("Mən diaqnostikanı apardım...", "Mən təklif etdim...") aydın göstərin.',
        ],
        pitfall: 'Vaxtın 80%-ni problemin tarixçəsini danışmağa sərf edib öz həllinizi 1 cümlə ilə keçmək.',
      },
      {
        question: '2. "Ən böyük texniki səhviniz və ya uğursuzluğunuz nə olub?" sualına necə cavab verməli?',
        shortAnswer:
          'Gizlətmədiyiniz real bir hadisəni seçin, məsuliyyəti üzərinizə götürün, problemi necə bərpa etdiyinizi və təkrarlanmaması üçün hansı prosesi/testi qurduğunuzu göstərin.',
        keyPoints: [
          'Müsahibəçi səhvsiz insan yox, qəza anında soyuqqanlı qalan və sistemli öyrənən mühəndis axtarır.',
          'Nəticə hissəsində mütləq "Bu hadisədən sonra CI-a avtomatik yoxlama əlavə etdim və növbəti 1 ildə oxşar incident baş vermədi" kimi konkret təkmilləşdirmə göstərin.',
        ],
        pitfall: '"Mən çox perfeksionistəm, bəzən çox işləyirəm" kimi süni klişe cavablar vermək.',
      },
      {
        question: '3. "Komandada razılaşmadığınız bir qərar qəbul ediləndə nə etdiniz?"',
        shortAnswer:
          'Arqumentlərimi data və prototiplə təqdim etdiyimi, komandanın arqumentlərini dinlədiyimi və yekun qərar verildikdən sonra "disagree and commit" prinsipi ilə tam dəstək verdiyimi göstərin.',
        keyPoints: [
          'Fikir ayrılığını şəxslərə yox, performans, təhlükəsizlik və ya çatdırılma sürəti kimi obyektiv meyarlara bağlayın.',
          'Haqlı çıxmaqdan daha önəmlisinin məhsulun uğuru və komanda etibarı olduğunu nümayiş etdirin.',
        ],
        pitfall: 'Keçmiş rəhbəri və ya həmkarları pisləmək ("Onlar heç nə başa düşmürdü").',
      },
    ],
  },
]

export function getQuestionGuides(locale: PublicLocale = 'az'): QuestionGuide[] {
  if (locale === 'en') return QUESTION_GUIDES_EN
  if (locale === 'ru') return QUESTION_GUIDES_RU
  return QUESTION_GUIDES
}

export function getQuestionGuideBySlug(
  slug?: string,
  locale: PublicLocale = 'az',
): QuestionGuide | undefined {
  return getQuestionGuides(locale).find((guide) => guide.slug === slug)
}
