import { INTERVIEW_TRACKS_EN, INTERVIEW_TRACKS_RU } from './interviewTracks.localized'
import type { PublicLocale } from './landingContent'

export interface SampleInterviewQuestion {
  level: 'Easy' | 'Medium' | 'Hard' | 'Senior'
  question: string
  whatAiChecks: string
}

export interface InterviewTrackSeoData {
  slug: 'backend' | 'frontend' | 'fullstack' | 'devops' | 'system-design' | 'hr'
  name: string
  shortLabel: string
  seoTitle: string
  seoDescription: string
  h1: string
  heroSubtitle: string
  hasLiveCoding: boolean
  technologies: string[]
  evaluationFocus: {
    title: string
    detail: string
  }[]
  sampleQuestions: SampleInterviewQuestion[]
  relatedGuideSlug: string
}

export const INTERVIEW_TRACKS: InterviewTrackSeoData[] = [
  {
    slug: 'backend',
    name: 'Backend Developer Texniki Müsahibə Hazırlığı',
    shortLabel: 'Backend',
    seoTitle: 'Backend Müsahibə Sualları və AI Simulyator (Laravel, Node.js, SQL, Live Coding) · InterviewPilot AI',
    seoDescription:
      'Backend developer texniki müsahibəsinə AI müsahibəçi və Live Coding ilə hazırlaş. PHP/Laravel, Node.js, SQL indeksasiya, Redis, REST API və arxitektura sualları üzrə real məşq.',
    h1: 'Backend Developer Texniki Müsahibə Simulyatoru və Sualları',
    heroSubtitle:
      'Verilənlər bazası indeksasiyasından konkurent sorğulara, REST API təhlükəsizliyindən praktiki Live Coding məsələlərinə qədər real Backend müsahibəsini AZ, EN və ya RU dilində sına.',
    hasLiveCoding: true,
    technologies: [
      'PHP & Laravel',
      'Node.js & TypeScript',
      'PostgreSQL & MySQL',
      'Redis & Caching',
      'REST API & Auth',
      'Queue & Concurrency',
      'Docker & Testing',
      'Clean Architecture',
    ],
    evaluationFocus: [
      {
        title: 'Verilənlər bazası və SQL performansı',
        detail: 'N+1 problemi, composite indekslər, ACID tranzaksiyalar, isolation səviyyələri və deadlock həlli.',
      },
      {
        title: 'Live Coding və alqoritmik düşüncə',
        detail: 'Massiv/hash-map əməliyyatları, rate limiter məntiqi, zaman/yaddaş mürəkkəbliyi (Big-O) və edge-case yoxlaması.',
      },
      {
        title: 'API arxitekturası və təhlükəsizlik',
        detail: 'Idempotency, pagination strategiyaları, OAuth/Sanctum/JWT təhlükəsizliyi, OWASP riskləri və queue-lar.',
      },
    ],
    sampleQuestions: [
      {
        level: 'Easy',
        question: 'SQL-də INNER JOIN ilə LEFT JOIN arasındakı fərq nədir və N+1 sorğu problemi necə yaranır?',
        whatAiChecks: 'ORM-lərdə eager loading (with) istifadəsini və real sorğu sayına təsirini izah etməyinizi yoxlayır.',
      },
      {
        level: 'Medium',
        question: 'Ödəniş və ya sifariş yaradılması endpoint-ində eyni sorğunun iki dəfə işlənməsinin (double-charge) qarşısını necə alarsınız?',
        whatAiChecks: 'Idempotency-Key başlıqları, unikal DB constraint-lər və atomik Redis/DB lock yanaşmalarını qiymətləndirir.',
      },
      {
        level: 'Medium',
        question: 'Live Coding: Verilmiş log sətirləri axınında son 60 saniyə ərzində istifadəçi başına maksimum N sorğuya icazə verən funksiyanı yazın.',
        whatAiChecks: 'Sliding window və ya token bucket seçimi, yaddaş təmizlənməsi və O(1) / O(log N) performans təhlili.',
      },
      {
        level: 'Hard',
        question: 'PostgreSQL-də (user_id, status, created_at) üzrə hansı ardıcıllıqla composite index qurarsınız və niyə?',
        whatAiChecks: 'Leftmost prefix qaydası, bərabərlik vs range filtrləri və index-only scan anlayışlarını yoxlayır.',
      },
      {
        level: 'Senior',
        question: 'Monolit Laravel/Node tətbiqində hesabat generasiyası əsas API cavab vaxtını yavaşladır. Arxitekturanı necə yenidən qurarsınız?',
        whatAiChecks: 'Asinxron queue worker-lər, read-replica ayrılması, backpressure və circuit breaker qərarlarını ölçür.',
      },
    ],
    relatedGuideSlug: 'backend-laravel-sql-musahibe-suallari',
  },
  {
    slug: 'frontend',
    name: 'Frontend & React Texniki Müsahibə Hazırlığı',
    shortLabel: 'Frontend',
    seoTitle: 'Frontend və React Müsahibə Sualları — AI Simulyator & Live Coding · InterviewPilot AI',
    seoDescription:
      'Frontend və React texniki müsahibəsinə AI müsahibəçi ilə hazırlaş. JavaScript, TypeScript, React 19, state idarəetməsi, Core Web Vitals və Live Coding tapşırıqları.',
    h1: 'Frontend və React Texniki Müsahibə Simulyatoru',
    heroSubtitle:
      'JavaScript event loop, TypeScript tip təhlükəsizliyi, React render optimallaşdırması, veb erişiləbilirlik (a11y) və praktiki UI/Live Coding sualları üzrə real müsahibə təcrübəsi.',
    hasLiveCoding: true,
    technologies: [
      'React 19 & Hooks',
      'TypeScript',
      'JavaScript (ES2026)',
      'HTML5 & Accessibility (WCAG)',
      'Tailwind & Modern CSS',
      'TanStack Query & Zustand',
      'Core Web Vitals (LCP, INP, CLS)',
      'XSS / CSRF Security',
    ],
    evaluationFocus: [
      {
        title: 'JavaScript və TypeScript dərinliyi',
        detail: 'Closures, microtask/macrotask növbəsi, immutability, discriminated unions və generic tiplər.',
      },
      {
        title: 'React arxitekturası və performans',
        detail: 'Re-render səbəbləri, stale closure, server vs client state ayrılması, code splitting və virtualization.',
      },
      {
        title: 'Live Coding və Accessibility',
        detail: 'Debounce/custom hook yazılması, klaviatura naviqasiyası, ARIA atributları və race-condition idarəetməsi.',
      },
    ],
    sampleQuestions: [
      {
        level: 'Easy',
        question: 'JavaScript-də Event Loop necə işləyir? Promise.then ilə setTimeout(fn, 0) hansı ardıcıllıqla icra olunur?',
        whatAiChecks: 'Call stack, microtask queue və task/macrotask queue fərqini dəqiq nümunə ilə izah etməyinizi yoxlayır.',
      },
      {
        level: 'Medium',
        question: 'React-də server state (məs. TanStack Query) ilə lokal UI state-i eyni global store-da saxlamaq hansı problemləri yaradır?',
        whatAiChecks: 'Cache invalidation, stale data, race conditions və lazımsız boilerplate anlayışlarını ölçür.',
      },
      {
        level: 'Medium',
        question: 'Live Coding: Avto-tamamlama (search input) üçün köhnə HTTP sorğularını ləğv edən və debounce edən React hook/funksiyası yazın.',
        whatAiChecks: 'AbortController istifadəsi, timer cleanup və sürətli yazma zamanı köhnə cavabın yenini əzməməsi.',
      },
      {
        level: 'Hard',
        question: 'Səhifədə LCP 4.2 saniyə, INP isə 380ms çıxır. Hansı diaqnostika və optimallaşdırma addımlarını atarsınız?',
        whatAiChecks: 'Critical rendering path, font/image preload, bundle splitting, long task bölünməsi və React transition istifadəsi.',
      },
      {
        level: 'Senior',
        question: 'Böyük komandada dizayn sistemi (Design System) qurarkən əlçatanlığı (a11y) və tip təhlükəsizliyini necə standartlaşdırarsınız?',
        whatAiChecks: 'Polymorphic komponent tipləri, fokus tələsi (focus trap), axe avtomatik testləri və token arxitekturası.',
      },
    ],
    relatedGuideSlug: 'react-frontend-typescript-musahibe-suallari',
  },
  {
    slug: 'fullstack',
    name: 'Fullstack Developer Texniki Müsahibə Hazırlığı',
    shortLabel: 'Fullstack',
    seoTitle: 'Fullstack Developer Müsahibə Sualları və Live Coding Simulyatoru · InterviewPilot AI',
    seoDescription:
      'Fullstack proqramçı müsahibəsinə hazırlaş: Frontend (React/TS), Backend API, SQL sxem dizaynı, autentifikasiya təhlükəsizliyi və Live Coding tapşırıqları bir sessiyada.',
    h1: 'Fullstack Developer Texniki Müsahibə Simulyatoru',
    heroSubtitle:
      'Brauzerdən verilənlər bazasına qədər tam sorğu axınını, API müqavilələrini, real-time WebSocket arxitekturasını və Live Coding məsələlərini əhatə edən kompleks müsahibə məşqi.',
    hasLiveCoding: true,
    technologies: [
      'React & TypeScript',
      'Laravel / Node.js API',
      'PostgreSQL Schema Design',
      'Cookie / CSRF / CORS Auth',
      'WebSockets & Real-time',
      'Docker & CI/CD',
      'End-to-End Testing',
      'Performance Profiling',
    ],
    evaluationFocus: [
      {
        title: 'End-to-end arxitektura düşüncəsi',
        detail: 'Frontend və Backend sərhədlərinin düzgün bölünməsi, tip sinxronizasiyası və xəta idarəetməsi.',
      },
      {
        title: 'Təhlükəsiz autentifikasiya və sessiya axını',
        detail: 'HttpOnly Secure cookie vs localStorage JWT, SameSite, CSRF, CORS və XSS müdafiə qatları.',
      },
      {
        title: 'Praktiki Live Coding',
        detail: 'Məlumat transformasiyası, API cavablarının aqreqasiyası və həm UI, həm backend tərəfdə performans.',
      },
    ],
    sampleQuestions: [
      {
        level: 'Medium',
        question: 'SPA tətbiqində autentifikasiya tokenini localStorage-da saxlamaqla HttpOnly cookie istifadə etməyin təhlükəsizlik fərqləri nələrdir?',
        whatAiChecks: 'XSS hücumu zamanı token oğurluğu riski, CSRF qorunması və SameSite siyasətini müqayisə etməyinizi yoxlayır.',
      },
      {
        level: 'Medium',
        question: 'Live Coding: Səhifələnmiş (cursor-based) şərhlər siyahısını həm backend sorğusu, həm də frontend infinite-scroll state baxımından modelləşdirin.',
        whatAiChecks: 'Offset vs cursor fərqi (yeni element əlavə olunanda dublikat olmaması) və dublikat ID filtrasiyası.',
      },
      {
        level: 'Hard',
        question: 'Real-time bildiriş və ya AI streaming cavab sistemini WebSocket (məs. Reverb) üzərindən necə layihələndirərsiniz?',
        whatAiChecks: 'Private channel avtorizasiyası, bağlantı qopanda reconnect/resume strategiyası və backpressure.',
      },
      {
        level: 'Senior',
        question: 'Yeni funksionallıq çıxararkən DB miqrasiyası köhnə backend konteynerləri hələ işləyərkən sıfır fasilə (zero-downtime) ilə necə aparılmalıdır?',
        whatAiChecks: 'Expand-and-contract (parallel change) miqrasiya yanaşması və geriyə uyğun API versiyalaşdırması.',
      },
    ],
    relatedGuideSlug: 'backend-laravel-sql-musahibe-suallari',
  },
  {
    slug: 'devops',
    name: 'DevOps & Cloud Müsahibə Hazırlığı',
    shortLabel: 'DevOps',
    seoTitle: 'DevOps Müsahibə Sualları — Docker, Kubernetes, Linux, CI/CD Simulyatoru · InterviewPilot AI',
    seoDescription:
      'DevOps və Cloud mühəndisliyi müsahibəsinə AI ilə hazırlaş: Docker, Kubernetes, Linux diaqnostikası, Nginx/Caddy, CI/CD təhlükəsizliyi və production incident ssenariləri.',
    h1: 'DevOps və Cloud Mühəndisliyi Müsahibə Simulyatoru',
    heroSubtitle:
      'Konteyner təhlükəsizliyi, Linux resurs darvazaları, Kubernetes orkestrasiyası, CI/CD avtomatlaşdırması və real production qəza (incident) ssenariləri üzrə praktiki suallar.',
    hasLiveCoding: false,
    technologies: [
      'Docker & Multi-stage Builds',
      'Kubernetes & Helm',
      'Linux Internals & Networking',
      'GitHub Actions / GitLab CI',
      'Terraform (IaC)',
      'Nginx / Caddy / TLS',
      'Prometheus & Grafana',
      'Backup & Disaster Recovery',
    ],
    evaluationFocus: [
      {
        title: 'Linux və şəbəkə diaqnostikası',
        detail: 'Yüksək CPU/IO load, OOM killer, TCP bağlantı sızması, DNS və TLS problemlərinin addım-addım tapılması.',
      },
      {
        title: 'Konteyner və CI/CD təhlükəsizliyi',
        detail: 'Non-root image-lər, multi-stage build, secret idarəetməsi, healthcheck və rollback mexanizmləri.',
      },
      {
        title: 'Etibarlılıq (SRE) və Observability',
        detail: 'SLO/SLI metrikaları, strukturlaşdırılmış loglama, alert yorğunluğunun qarşısının alınması və backup restore drill.',
      },
    ],
    sampleQuestions: [
      {
        level: 'Easy',
        question: 'Production Docker image hazırlayarkən multi-stage build və non-root istifadəçi nə üçün vacibdir?',
        whatAiChecks: 'Attack surface azaldılması, build alətlərinin runtime-a düşməməsi və konteyner escape riskinin məhdudlaşdırılması.',
      },
      {
        level: 'Medium',
        question: 'Serverdə disk həcmi `df -h`-da 100% görünür, amma `du -sh` cəmi 40% göstərir. Səbəb nə ola bilər və necə həll edərsiniz?',
        whatAiChecks: 'Silinmiş, lakin açıq proses tərəfindən saxlanılan file descriptor-lar (`lsof +L1`) və ya inode dolması yoxlaması.',
      },
      {
        level: 'Hard',
        question: 'Kubernetes-də Liveness probe ilə Readiness probe-u yanlış konfiqurasiya etmək kütləvi kaskad çökməyə necə səbəb ola bilər?',
        whatAiChecks: 'DB yavaşlayanda liveness probe-un pod-ları sonsuz restart dövrünə salması vs readiness ilə sadəcə trafikin kəsilməsi.',
      },
      {
        level: 'Senior',
        question: 'Verilənlər bazası backup-larının həqiqətən işlədiyinə necə əmin olursunuz və RPO/RTO hədəflərini necə müəyyən edirsiniz?',
        whatAiChecks: 'Şifrələnmiş off-site saxlama, avtomatlaşdırılmış restore drill testləri, WAL arxivləmə və konkret bərpa vaxtı.',
      },
    ],
    relatedGuideSlug: 'system-design-arxitektura-musahibe-suallari',
  },
  {
    slug: 'system-design',
    name: 'System Design (Sistem Arxitekturası) Müsahibə Hazırlığı',
    shortLabel: 'System Design',
    seoTitle: 'System Design Müsahibə Sualları və Arxitektura Simulyatoru · InterviewPilot AI',
    seoDescription:
      'Middle və Senior proqramçılar üçün System Design müsahibə təcrübəsi: yüksək yüklü sistemlər, sharding, caching, message queue, rate limiting və CAP teoremi.',
    h1: 'System Design və Yüksək Yüklü Arxitektura Simulyatoru',
    heroSubtitle:
      'Tələblərin dəqiqləşdirilməsindən tutmuş tutum hesablamasına (capacity estimation), verilənlər modelinə və darboğazların (bottlenecks) aradan qaldırılmasına qədər real arxitektura müzakirəsi.',
    hasLiveCoding: false,
    technologies: [
      'Load Balancing & CDN',
      'Caching (Redis, Write-through/aside)',
      'Database Sharding & Replication',
      'Message Queues (Kafka / RabbitMQ)',
      'Rate Limiting & Circuit Breakers',
      'CAP / PACELC Trade-offs',
      'WebSockets & Streaming',
      'Observability & SLA',
    ],
    evaluationFocus: [
      {
        title: 'Tələblərin toplanması və rəqəmsal qiymətləndirmə',
        detail: 'Funksional və qeyri-funksional tələblər (RPS, latency, oxuma/yazma nisbəti, yaddaş həcmi) ilə başlamaq.',
      },
      {
        title: 'Məlumat saxlama və keşləmə seçimi',
        detail: 'SQL vs NoSQL əsaslandırması, cache stampede qorunması, replikasiya gecikməsi və tutarlılıq.',
      },
      {
        title: 'Trade-off analizi və dayanıqlılıq',
        detail: 'Single point of failure nöqtələrini tapmaq, graceful degradation və xərc/mürəkkəblik balansı.',
      },
    ],
    sampleQuestions: [
      {
        level: 'Medium',
        question: 'Gündə 50 milyon aktiv istifadəçisi olan URL qısaltma (URL Shortener) xidmətini necə layihələndirərsiniz?',
        whatAiChecks: 'Oxuma/yazma nisbəti (100:1), Base62 ID generasiyası (collision olmadan), 301 vs 302 redirect keş təsiri.',
      },
      {
        level: 'Hard',
        question: 'Populyar bir açarın Redis-də vaxtı bitən anda minlərlə paralel sorğunun verilənlər bazasını çökdürməsinin (cache stampede) qarşısını necə alarsınız?',
        whatAiChecks: 'Distributed mutex/singleflight, probabilistic early expiration (jitter) və stale-while-revalidate yanaşmaları.',
      },
      {
        level: 'Hard',
        question: 'Paylanmış mikroservis mühitində ödəniş uğurlu olduqdan sonra bildiriş və analitika hadisələrinin itmədən göndərilməsini necə təmin edərsiniz?',
        whatAiChecks: 'Transactional Outbox pattern, at-least-once delivery və consumer tərəfdə idempotent emal.',
      },
      {
        level: 'Senior',
        question: 'Real vaxtda AI səsli müsahibə və ya çat platformasını (10,000+ paralel aktiv sessiya) hansı arxitektura ilə miqyaslandırarsınız?',
        whatAiChecks: 'Stateful WebSocket pub/sub (Redis/Kafka adapter), AI provayder concurrency növbəsi, streaming latency və failover.',
      },
    ],
    relatedGuideSlug: 'system-design-arxitektura-musahibe-suallari',
  },
  {
    slug: 'hr',
    name: 'HR və Behavioral Müsahibə Hazırlığı',
    shortLabel: 'HR & Behavioral',
    seoTitle: 'HR və Behavioral Müsahibə Sualları (STAR Metodu) — AI Simulyator · InterviewPilot AI',
    seoDescription:
      'Texnologiya şirkətlərində HR və Behavioral müsahibəyə AI ilə hazırlaş. STAR metodu, komanda işi, konflikt həlli, liderlik və karyera motivasiyası sualları.',
    h1: 'HR və Behavioral Müsahibə Simulyatoru (STAR Metodu)',
    heroSubtitle:
      'Texniki bilik qədər vacib olan ünsiyyət, məsuliyyət (ownership), komanda daxili fikir ayrılıqları və çətin qərar hekayələrini strukturlaşdırılmış STAR metodu ilə məşq et.',
    hasLiveCoding: false,
    technologies: [
      'STAR Metodu (Situation, Task, Action, Result)',
      'Komanda Kommunikasiyası',
      'Konflikt Həlli',
      'Ownership & Məsuliyyət',
      'Uğursuzluqdan Dərs Çıxarma',
      'Prioritetləşdirmə',
      'Texniki Liderlik',
      'Karyera Motivasiyası',
    ],
    evaluationFocus: [
      {
        title: 'STAR strukturu və konkretlik',
        detail: 'Ümumi ifadələr əvəzinə konkret vəziyyət, şəxsi rolunuz ("biz" yerinə "mən nə etdim") və ölçülə bilən nəticə.',
      },
      {
        title: 'Özünüdərk və peşəkar yetkinlik',
        detail: 'Səhvləri başqasının üzərinə atmadan təhlil etmək, rəy qəbul etmək və prosesi yaxşılaşdırmaq.',
      },
      {
        title: 'Aydın və inamlı ünsiyyət',
        detail: 'Fikri uzatmadan 2-3 dəqiqə ərzində strukturlaşdırılmış çatdırmaq və follow-up suallara tutarlı cavab vermək.',
      },
    ],
    sampleQuestions: [
      {
        level: 'Easy',
        question: 'Özünüz haqqında qısa danışın və niyə hazırda yeni texniki rol axtarırsınız?',
        whatAiChecks: 'Son təcrübə, əsas güclü tərəflər və gələcək hədəf arasında məntiqi və pozitiv əlaqə qurmağınızı yoxlayır.',
      },
      {
        level: 'Medium',
        question: 'Komanda yoldaşınız və ya tech lead ilə texniki yanaşma üzərində ciddi fikir ayrılığı yaşadığınız bir vəziyyəti danışın.',
        whatAiChecks: 'Emosional mübahisə əvəzinə data/arqumentlərlə müzakirə və ortaq məhsul hədəfinə fokuslanma.',
      },
      {
        level: 'Medium',
        question: 'Production-da səhvə yol verdiyiniz və ya deadline-ı gecikdirdiyiniz bir hadisəni və ondan nə öyrəndiyinizi izah edin.',
        whatAiChecks: 'Şəffaflıq, dərhal atılan bərpa addımları və gələcəkdə təkrarlanmaması üçün qurduğunuz sistem/test.',
      },
      {
        level: 'Senior',
        question: 'Qeyri-müəyyən tələblər və sıx vaxt limiti altında biznes və texniki borc (technical debt) arasında necə qərar vermisiniz?',
        whatAiChecks: 'Stakeholder kommunikasiyası, risklərin sənədləşdirilməsi və mərhələli çatdırılma liderliyi.',
      },
    ],
    relatedGuideSlug: 'hr-behavioral-star-musahibe-suallari',
  },
]

export function getInterviewTracks(locale: PublicLocale = 'az'): InterviewTrackSeoData[] {
  if (locale === 'en') return INTERVIEW_TRACKS_EN
  if (locale === 'ru') return INTERVIEW_TRACKS_RU
  return INTERVIEW_TRACKS
}

export function getInterviewTrackBySlug(
  slug?: string,
  locale: PublicLocale = 'az',
): InterviewTrackSeoData | undefined {
  return getInterviewTracks(locale).find((track) => track.slug === slug)
}
