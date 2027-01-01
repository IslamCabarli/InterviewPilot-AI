export type PublicLocale = 'az' | 'en' | 'ru'

export interface LocalizedFeature {
  iconKey: 'mic' | 'code' | 'cv' | 'report' | 'layers' | 'flame'
  title: string
  text: string
}

export interface LocalizedTrackPreview {
  slug: string
  title: string
  badge: string
  summary: string
}

export interface LocalizedStep {
  title: string
  text: string
}

export interface LocalizedFaq {
  question: string
  answer: string
}

export interface LocalizedHeroPreview {
  title: string
  difficulty: string
  status: string
  interviewerLabel: string
  question: string
  userLabel: string
  answer: string
  reportLabel: string
  metrics: { label: string; value: number; max: number }[]
}

export interface LandingLocaleContent {
  locale: PublicLocale
  path: '/' | '/en' | '/ru'
  nav: {
    mainAriaLabel: string
    footerAriaLabel: string
    languageSwitcherAriaLabel: string
    features: string
    tracks: string
    how: string
    questions: string
    pricing: string
    faq: string
    login: string
    start: string
    privacy: string
    terms: string
    troubleshooting: string
    contact: string
    copyright: string
    footerTagline: string
    footerResources: string
    footerLegal: string
    footerTrackSuffix: string
  }
  hero: {
    badge: string
    title: string
    subtitle: string
    primaryCta: string
    secondaryCta: string
    stackNote: string
  }
  heroPreview: LocalizedHeroPreview
  featuresSection: {
    eyebrow: string
    title: string
    items: LocalizedFeature[]
  }
  tracksSection: {
    eyebrow: string
    title: string
    subtitle: string
    ctaLabel: string
    questionBankCta: string
    items: LocalizedTrackPreview[]
  }
  howSection: {
    eyebrow: string
    title: string
    steps: LocalizedStep[]
  }
  faqSection: {
    eyebrow: string
    title: string
    items: LocalizedFaq[]
  }
  finalCta: {
    title: string
    subtitle: string
    button: string
  }
}

export const LANDING_CONTENT: Record<PublicLocale, LandingLocaleContent> = {
  az: {
    locale: 'az',
    path: '/',
    nav: {
      mainAriaLabel: 'Əsas',
      footerAriaLabel: 'Alt menyu',
      languageSwitcherAriaLabel: 'Dil seçimi',
      features: 'Xüsusiyyətlər',
      tracks: 'İstiqamətlər',
      how: 'Necə işləyir',
      questions: 'Sual bankı',
      pricing: 'Qiymətlər',
      faq: 'Suallar',
      login: 'Daxil ol',
      start: 'Başla',
      privacy: 'Məxfilik',
      terms: 'Şərtlər',
      troubleshooting: 'Troubleshooting',
      contact: 'Əlaqə / İradlar',
      copyright: 'Bütün hüquqlar qorunur',
      footerTagline:
        'InterviewPilot AI — Səsli AI müsahibəçi, Live Coding və CV-yə uyğun texniki müsahibə hazırlığı.',
      footerResources: 'Resurslar',
      footerLegal: 'Hüquqi & Hesab',
      footerTrackSuffix: 'Müsahibə',
    },
    hero: {
      badge: 'Səsli AI Müsahibəçi · Live Coding · AZ / EN / RU',
      title: 'Texniki müsahibəyə AI müsahibəçi ilə hazırlaş',
      subtitle:
        'Azərbaycan, İngilis və ya Rus dilində səslə danış, real Live Coding tapşırıqlarını həll et — AI müsahibəçi CV-nə uyğun suallar versin, cavablarını qiymətləndirsin və sonda ətraflı hesabat hazırlasın.',
      primaryCta: 'Pulsuz başla',
      secondaryCta: 'Sual bankına bax',
      stackNote: 'Backend · Frontend · Fullstack · DevOps · System Design · HR',
    },
    heroPreview: {
      title: 'Backend müsahibəsi',
      difficulty: 'Medium səviyyə',
      status: 'Danışır',
      interviewerLabel: 'İnterviewer',
      question: 'Laravel-də dependency injection necə işləyir və nə üçün vacibdir?',
      userLabel: 'Sən',
      answer:
        'Service container sinfin asılılıqlarını avtomatik həll edir, buna görə kod bir-birinə sıx bağlanmır və test etmək asanlaşır.',
      reportLabel: 'Hesabat',
      metrics: [
        { label: 'Texniki bilik', value: 22, max: 25 },
        { label: 'Kommunikasiya', value: 17, max: 20 },
        { label: 'Problem həlli', value: 15, max: 20 },
      ],
    },
    featuresSection: {
      eyebrow: 'Xüsusiyyətlər',
      title: 'Real texniki müsahibə təcrübəsi üçün hər şey bir platformada',
      items: [
        {
          iconKey: 'mic',
          title: 'Çoxdilli səsli müsahibə',
          text: 'Azərbaycan, İngilis və Rus dillərində təbii səslə danış; AI səni dinləyib səsli cavab versin və ya yazılı davam et.',
        },
        {
          iconKey: 'code',
          title: 'Live Coding tapşırıqları',
          text: 'Backend, Frontend və Fullstack müsahibələrində real kodlaşdırma məsələlərini həll et və alqoritmik rəy al.',
        },
        {
          iconKey: 'cv',
          title: 'CV-yə uyğun suallar',
          text: 'CV-ni yüklə, suallar real iş təcrübən, texnologiya stekin və layihələrin əsasında fərdiləşsin.',
        },
        {
          iconKey: 'report',
          title: 'Ətraflı hesabat',
          text: '5 meyar üzrə bal bölgüsü, hər sual üçün ideal cavab nümunəsi, PDF çıxarış və LinkedIn paylaşım linki.',
        },
        {
          iconKey: 'layers',
          title: '6 mühəndislik istiqaməti',
          text: 'Backend, Frontend, Fullstack, DevOps, System Design və HR üzrə Easy-dən Senior səviyyəsinə qədər ssenarilər.',
        },
        {
          iconKey: 'flame',
          title: 'İrəliləyişin izlənir',
          text: 'XP, səviyyələr, gündəlik seriya və bacarıq radarı ilə inkişaf tempini qoru.',
        },
      ],
    },
    tracksSection: {
      eyebrow: 'Müsahibə istiqamətləri',
      title: 'Sahənə uyğun texniki müsahibə simulyatorunu seç',
      subtitle:
        'Hər istiqamət real iş elanları və texniki müsahibə rubrikaları əsasında qurulub — nümunə suallarla tanış ol və məşqə başla.',
      ctaLabel: 'Nümunə suallar və detallar',
      questionBankCta: 'Bütün müsahibə sualları bankı',
      items: [
        {
          slug: 'backend',
          title: 'Backend Developer Müsahibəsi',
          badge: 'Live Coding + Arxitektura',
          summary: 'PHP/Laravel, Node.js, SQL indeksasiya, Redis keşləmə, REST API dizaynı və tranzaksiyalar.',
        },
        {
          slug: 'frontend',
          title: 'Frontend & React Müsahibəsi',
          badge: 'Live Coding + UI Performans',
          summary: 'React 19, TypeScript, state idarəetməsi, render optimallaşdırması, Core Web Vitals və a11y.',
        },
        {
          slug: 'fullstack',
          title: 'Fullstack Müsahibə Hazırlığı',
          badge: 'End-to-End + Live Coding',
          summary: 'Verilənlər bazasından React komponentlərinə qədər tam arxitektura, auth təhlükəsizliyi və API-lər.',
        },
        {
          slug: 'devops',
          title: 'DevOps & Cloud Müsahibəsi',
          badge: 'İnfrastruktur + Incident',
          summary: 'Docker, Kubernetes, Linux şəbəkə/proses diaqnostikası, CI/CD boru xətləri və sıfır fasiləli deploy.',
        },
        {
          slug: 'system-design',
          title: 'System Design Müsahibəsi',
          badge: 'Yüksək Yük + Miqyaslanma',
          summary: 'Load balancing, sharding, message queue, rate limiting və paylanmış sistemlərdə trade-off analizi.',
        },
        {
          slug: 'hr',
          title: 'HR & Behavioral Müsahibə',
          badge: 'STAR Metodu + Liderlik',
          summary: 'Komanda konfliktləri, çətin texniki qərarlar, karyera motivasiyası və ünsiyyət bacarıqları.',
        },
      ],
    },
    howSection: {
      eyebrow: 'Necə işləyir',
      title: 'Üç addımda real müsahibə təcrübəsi',
      steps: [
        {
          title: 'İstiqamət, səviyyə və dili seç',
          text: 'Backend, Frontend, Fullstack, DevOps, System Design və ya HR — AZ, EN və ya RU dilində, Easy-dən Senior-a qədər.',
        },
        {
          title: 'Səslə danış və Live Coding həll et',
          text: 'AI müsahibəçi cavabına görə dərinləşdirici follow-up suallar verir və praktiki kod tapşırığı təqdim edir.',
        },
        {
          title: 'Hesabatı al və LinkedIn-də paylaş',
          text: 'Sual-sual ideal cavabları oxu, zəif nöqtələrini gör və təsdiqlənmiş nəticə kartını LinkedIn-də paylaş.',
        },
      ],
    },
    faqSection: {
      eyebrow: 'Tez-tez verilən suallar',
      title: 'Müsahibə hazırlığı haqqında suallar',
      items: [
        {
          question: 'InterviewPilot AI nədir və necə işləyir?',
          answer:
            'InterviewPilot AI proqramçılar və texnologiya mütəxəssisləri üçün süni intellekt əsaslı texniki müsahibə simulyatorudur. Sahəni, çətinlik səviyyəsini və dili (AZ, EN, RU) seçirsiniz; AI müsahibəçi real vaxtda səslə və ya mətnlə suallar verir, Live Coding tapşırıqları təqdim edir və sonda ətraflı qiymətləndirmə hesabatı hazırlayır.',
        },
        {
          question: 'Hansı sahələr və dillər üzrə texniki müsahibəyə hazırlaşmaq olar?',
          answer:
            'Backend, Frontend, Fullstack, DevOps, System Design və HR müsahibələri üzrə Azərbaycan, İngilis və Rus dillərində — Easy səviyyəsindən Senior səviyyəsinə qədər məşq edə bilərsiniz.',
        },
        {
          question: 'Live Coding və səsli müsahibə necə işləyir?',
          answer:
            'Mikrofon vasitəsilə cavablarınızı təbii şəkildə danışırsınız, sistem nitqinizi mətnə çevirir və AI müsahibəçi sizə səsli cavab verir. Texniki müsahibələrdə AI həmçinin praktiki Live Coding tapşırıqları verir və yazdığınız kodun mürəkkəbliyini və keyfiyyətini təhlil edir.',
        },
        {
          question: 'CV yükləyərək fərdi suallar almaq mümkündürmü?',
          answer:
            'Bəli. CV-nizi PDF formatında yüklədikdə AI müsahibəçi sizin real iş təcrübənizə, istifadə etdiyiniz texnologiyalara və layihələrinizə uyğun fərdiləşdirilmiş texniki suallar hazırlayır.',
        },
        {
          question: 'Müsahibə nəticəmi PDF kimi yükləyə və ya LinkedIn-də paylaşa bilərəm?',
          answer:
            'Bəli. Hər müsahibənin sonunda sual-sual təhlil və ideal cavab nümunələri olan hesabatı PDF kimi çap/yükləyə və ya bir kliklə dinamik Open Graph kartı olan açıq paylaşım linki yaradaraq LinkedIn-də paylaşa bilərsiniz.',
        },
        {
          question: 'InterviewPilot AI-dan istifadə etmək ödənişsizdir?',
          answer:
            'Pulsuz planla qeydiyyatdan keçib dərhal məşqə başlaya bilərsiniz — kart məlumatı tələb olunmur. Səsli müsahibə, CV əsaslı fərdi suallar və ayda 20 tam hesabat üçün sərfəli Pro planları mövcuddur.',
        },
      ],
    },
    finalCta: {
      title: 'Növbəti texniki müsahibəyə tam hazır get',
      subtitle: 'Qeydiyyat bir dəqiqə çəkir. Ödəniş kartı tələb olunmadan pulsuz sına.',
      button: 'İlk müsahibəni başlat',
    },
  },
  en: {
    locale: 'en',
    path: '/en',
    nav: {
      mainAriaLabel: 'Main navigation',
      footerAriaLabel: 'Footer navigation',
      languageSwitcherAriaLabel: 'Language selector',
      features: 'Features',
      tracks: 'Tracks',
      how: 'How it works',
      questions: 'Question bank',
      pricing: 'Pricing',
      faq: 'FAQ',
      login: 'Sign in',
      start: 'Get started',
      privacy: 'Privacy',
      terms: 'Terms',
      troubleshooting: 'Troubleshooting',
      contact: 'Contact & Feedback',
      copyright: 'All rights reserved',
      footerTagline:
        'InterviewPilot AI — Voice AI interviewer, Live Coding, and CV-tailored technical interview preparation.',
      footerResources: 'Resources',
      footerLegal: 'Legal & Account',
      footerTrackSuffix: 'Interview',
    },
    hero: {
      badge: 'Voice AI Interviewer · Live Coding · EN / AZ / RU',
      title: 'Master technical interviews with a real-time AI interviewer',
      subtitle:
        'Practice realistic voice interviews and solve hands-on Live Coding challenges across Backend, Frontend, Fullstack, DevOps, System Design, and HR — personalized to your CV with detailed question-by-question feedback.',
      primaryCta: 'Start free practice',
      secondaryCta: 'Explore pricing',
      stackNote: 'Backend · Frontend · Fullstack · DevOps · System Design · HR',
    },
    heroPreview: {
      title: 'Backend interview',
      difficulty: 'Medium level',
      status: 'Speaking',
      interviewerLabel: 'Interviewer',
      question: 'Can you explain how dependency injection works in Laravel, and why it matters?',
      userLabel: 'You',
      answer:
        "The service container resolves a class's dependencies automatically, so code stays loosely coupled and easy to test.",
      reportLabel: 'Report',
      metrics: [
        { label: 'Technical depth', value: 22, max: 25 },
        { label: 'Communication', value: 17, max: 20 },
        { label: 'Problem solving', value: 15, max: 20 },
      ],
    },
    featuresSection: {
      eyebrow: 'Capabilities',
      title: 'Everything you need to ace your next software engineering interview',
      items: [
        {
          iconKey: 'mic',
          title: 'Real-time voice interviews',
          text: 'Speak naturally in English, Azerbaijani, or Russian with low-latency speech recognition and neural voice replies.',
        },
        {
          iconKey: 'code',
          title: 'Hands-on Live Coding tasks',
          text: 'Solve practical algorithmic and engineering coding tasks mid-interview and receive code quality feedback.',
        },
        {
          iconKey: 'cv',
          title: 'CV-tailored follow-ups',
          text: 'Upload your PDF resume so the AI probes your actual architecture decisions, tech stack, and past projects.',
        },
        {
          iconKey: 'report',
          title: 'Question-by-question rubric',
          text: 'Get a 100-point breakdown, ideal model answers for every question, PDF export, and a shareable LinkedIn certificate.',
        },
        {
          iconKey: 'layers',
          title: '6 engineering tracks',
          text: 'Practice Easy to Senior interviews across Backend, Frontend, Fullstack, DevOps, System Design, and Behavioral HR.',
        },
        {
          iconKey: 'flame',
          title: 'Streaks & skill radar',
          text: 'Track technical growth over time with XP levels, daily streaks, and a 5-dimension engineering skill radar.',
        },
      ],
    },
    tracksSection: {
      eyebrow: 'Interview tracks',
      title: 'Role-specific mock interviews built for modern engineering teams',
      subtitle:
        'Choose your discipline and difficulty level — from junior fundamentals to senior architecture trade-offs.',
      ctaLabel: 'View track & sample questions',
      questionBankCta: 'Browse interview question bank',
      items: [
        {
          slug: 'backend',
          title: 'Backend Engineering',
          badge: 'Live Coding + Databases',
          summary: 'API design, SQL indexing, transactions, caching, queues, concurrency, and clean architecture.',
        },
        {
          slug: 'frontend',
          title: 'Frontend & React',
          badge: 'Live Coding + Web Perf',
          summary: 'React rendering lifecycle, TypeScript, state architecture, Core Web Vitals, and accessibility.',
        },
        {
          slug: 'fullstack',
          title: 'Fullstack Engineering',
          badge: 'End-to-End Systems',
          summary: 'Full request lifecycle, authentication security, database modeling, frontend state, and live coding.',
        },
        {
          slug: 'devops',
          title: 'DevOps & Cloud',
          badge: 'Containers + Reliability',
          summary: 'Docker, Kubernetes, Linux troubleshooting, CI/CD pipelines, observability, and zero-downtime deploys.',
        },
        {
          slug: 'system-design',
          title: 'System Design',
          badge: 'Scalability + Trade-offs',
          summary: 'High-throughput architecture, sharding, distributed caching, rate limiters, and event-driven systems.',
        },
        {
          slug: 'hr',
          title: 'HR & Behavioral',
          badge: 'STAR Method + Leadership',
          summary: 'Ownership stories, conflict resolution, trade-off communication, and senior leadership scenarios.',
        },
      ],
    },
    howSection: {
      eyebrow: 'How it works',
      title: 'Realistic mock interview practice in three steps',
      steps: [
        {
          title: 'Pick your track, level & language',
          text: 'Select Backend, Frontend, Fullstack, DevOps, System Design, or HR from Easy to Senior in EN, AZ, or RU.',
        },
        {
          title: 'Answer by voice & write live code',
          text: 'The AI interviewer adapts to your answers with deep technical follow-ups and live coding problems.',
        },
        {
          title: 'Review ideal answers & share score',
          text: 'Study detailed rubric scores and model answers, download a PDF report, or share your verified card on LinkedIn.',
        },
      ],
    },
    faqSection: {
      eyebrow: 'Frequently asked questions',
      title: 'Questions about AI mock interviews',
      items: [
        {
          question: 'What makes InterviewPilot AI different from static question lists?',
          answer:
            'Instead of memorizing static flashcards, you hold a dynamic conversation with an AI technical interviewer that asks contextual follow-ups, assigns live coding exercises, and evaluates your answers across 5 rubric dimensions.',
        },
        {
          question: 'Which roles and seniority levels are supported?',
          answer:
            'You can practice Backend, Frontend, Fullstack, DevOps, System Design, and HR interviews across Easy, Medium, Hard, and Senior difficulty tiers.',
        },
        {
          question: 'Can I practice in English, Azerbaijani, or Russian?',
          answer:
            'Yes. Both text and voice interviews (speech-to-text and neural text-to-speech) support English, Azerbaijani, and Russian.',
        },
        {
          question: 'Can I share my interview score on LinkedIn?',
          answer:
            'Yes. Completed reports can generate a public verification link with a dynamic 1200x630 Open Graph score card ready for LinkedIn and X, while keeping your raw transcript and CV private.',
        },
        {
          question: 'Is there a free plan?',
          answer:
            'Yes! Every account starts on the Free tier with 2 mock interviews per month and no credit card required. Upgrade to Pro anytime for 20 monthly interviews, voice mode, CV personalization, and full feedback reports.',
        },
      ],
    },
    finalCta: {
      title: 'Ready to practice before the real interview?',
      subtitle: 'Create a free account in under a minute — no credit card required.',
      button: 'Start your first mock interview',
    },
  },
  ru: {
    locale: 'ru',
    path: '/ru',
    nav: {
      mainAriaLabel: 'Основная навигация',
      footerAriaLabel: 'Нижнее меню',
      languageSwitcherAriaLabel: 'Выбор языка',
      features: 'Возможности',
      tracks: 'Направления',
      how: 'Как это работает',
      questions: 'База вопросов',
      pricing: 'Тарифы',
      faq: 'FAQ',
      login: 'Войти',
      start: 'Начать',
      privacy: 'Конфиденциальность',
      terms: 'Условия',
      troubleshooting: 'Решение проблем',
      contact: 'Контакты и отзывы',
      copyright: 'Все права защищены',
      footerTagline:
        'InterviewPilot AI — Голосовой ИИ-интервьюер, Live Coding и подготовка к техническим собеседованиям по вашему CV.',
      footerResources: 'Ресурсы',
      footerLegal: 'Правовая информация',
      footerTrackSuffix: 'Собеседование',
    },
    hero: {
      badge: 'Голосовой ИИ-интервьюер · Live Coding · RU / EN / AZ',
      title: 'Подготовка к техническому собеседованию с ИИ-интервьюером',
      subtitle:
        'Проходите реалистичные голосовые собеседования и решайте задачи Live Coding по Backend, Frontend, Fullstack, DevOps, System Design и HR — с адаптацией под ваше резюме (CV) и подробным разбором каждого ответа.',
      primaryCta: 'Начать бесплатно',
      secondaryCta: 'Посмотреть тарифы',
      stackNote: 'Backend · Frontend · Fullstack · DevOps · System Design · HR',
    },
    heroPreview: {
      title: 'Backend-собеседование',
      difficulty: 'Уровень Medium',
      status: 'Говорит',
      interviewerLabel: 'Интервьюер',
      question: 'Объясните, как работает dependency injection в Laravel и почему это важно?',
      userLabel: 'Вы',
      answer:
        'Service container автоматически разрешает зависимости класса, благодаря чему код остаётся слабосвязанным и легко тестируется.',
      reportLabel: 'Отчёт',
      metrics: [
        { label: 'Технические знания', value: 22, max: 25 },
        { label: 'Коммуникация', value: 17, max: 20 },
        { label: 'Решение задач', value: 15, max: 20 },
      ],
    },
    featuresSection: {
      eyebrow: 'Возможности',
      title: 'Всё для уверенного прохождения технических интервью',
      items: [
        {
          iconKey: 'mic',
          title: 'Голосовое собеседование',
          text: 'Отвечайте голосом на русском, английском или азербайджанском языке — ИИ распознаёт речь и отвечает естественным голосом.',
        },
        {
          iconKey: 'code',
          title: 'Задачи Live Coding',
          text: 'Решайте практические задачи по коду прямо во время интервью по Backend, Frontend и Fullstack с разбором решения.',
        },
        {
          iconKey: 'cv',
          title: 'Вопросы по вашему CV',
          text: 'Загрузите резюме в PDF, чтобы ИИ задавал вопросы по вашему реальному опыту, стеку технологий и проектам.',
        },
        {
          iconKey: 'report',
          title: 'Детальный отчёт и эталоны',
          text: 'Оценка по 5 критериям, примеры идеальных ответов на каждый вопрос, экспорт в PDF и сертификат для LinkedIn.',
        },
        {
          iconKey: 'layers',
          title: '6 инженерных направлений',
          text: 'Сценарии от Junior (Easy) до Senior для Backend, Frontend, Fullstack, DevOps, System Design и HR.',
        },
        {
          iconKey: 'flame',
          title: 'Трекинг прогресса',
          text: 'Система XP, уровни, ежедневные серии (streaks) и радар компетенций помогают закрывать пробелы в знаниях.',
        },
      ],
    },
    tracksSection: {
      eyebrow: 'Направления собеседований',
      title: 'Выберите тренажёр под вашу специализацию',
      subtitle:
        'Каждое направление моделирует реальные технические интервью в продуктовых и IT-компаниях.',
      ctaLabel: 'Примеры вопросов и детали',
      questionBankCta: 'Открыть базу вопросов',
      items: [
        {
          slug: 'backend',
          title: 'Backend разработка',
          badge: 'Live Coding + Базы данных',
          summary: 'Проектирование API, индексы SQL, транзакции, Redis, очереди, конкурентность и архитектура.',
        },
        {
          slug: 'frontend',
          title: 'Frontend и React',
          badge: 'Live Coding + UI Perf',
          summary: 'React, TypeScript, управление состоянием, оптимизация рендера, Core Web Vitals и доступность.',
        },
        {
          slug: 'fullstack',
          title: 'Fullstack разработка',
          badge: 'End-to-End + Live Coding',
          summary: 'Полный цикл разработки от схемы БД и безопасности авторизации до клиентской архитектуры.',
        },
        {
          slug: 'devops',
          title: 'DevOps и Cloud',
          badge: 'Инфраструктура + CI/CD',
          summary: 'Docker, Kubernetes, диагностика Linux, CI/CD пайплайны, мониторинг и безотказные деплои.',
        },
        {
          slug: 'system-design',
          title: 'System Design',
          badge: 'Высокие нагрузки',
          summary: 'Масштабирование, шардирование, кэширование, брокеры сообщений, rate limiting и архитектурные компромиссы.',
        },
        {
          slug: 'hr',
          title: 'HR и Behavioral интервью',
          badge: 'Метод STAR + Soft Skills',
          summary: 'Разбор командных кейсов, сложных технических решений, лидерства и мотивации по методу STAR.',
        },
      ],
    },
    howSection: {
      eyebrow: 'Как это работает',
      title: 'Реальная практика собеседования в три шага',
      steps: [
        {
          title: 'Выберите направление, уровень и язык',
          text: 'Backend, Frontend, Fullstack, DevOps, System Design или HR — на русском, английском или азербайджанском.',
        },
        {
          title: 'Отвечайте голосом и пишите код',
          text: 'ИИ задаёт уточняющие вопросы на основе ваших ответов и предлагает практические Live Coding задания.',
        },
        {
          title: 'Изучите отчёт и поделитесь результатом',
          text: 'Получите разбор каждого ответа, скачайте PDF или опубликуйте карточку результата в LinkedIn.',
        },
      ],
    },
    faqSection: {
      eyebrow: 'Частые вопросы',
      title: 'Вопросы о тренажёре собеседований',
      items: [
        {
          question: 'Чем InterviewPilot AI отличается от обычных списков вопросов?',
          answer:
            'Это живая симуляция интервью: ИИ адаптирует следующие вопросы под ваши ответы, проверяет глубину понимания, даёт Live Coding задачи и формирует персональный отчёт с эталонными ответами.',
        },
        {
          question: 'На каких языках можно проходить собеседование?',
          answer:
            'Текстовые и голосовые собеседования полностью поддерживают русский, английский и азербайджанский языки.',
        },
        {
          question: 'Можно ли поделиться сертификатом результата в LinkedIn?',
          answer:
            'Да! После завершения интервью вы можете в один клик создать публичную ссылку с динамической Open Graph карточкой вашего балла для LinkedIn, при этом ваши ответы и CV остаются приватными.',
        },
        {
          question: 'Есть ли бесплатный тариф?',
          answer:
            'Да, бесплатный тариф включает 2 собеседования в месяц без привязки банковской карты. Для голосового режима, вопросов по CV и 20 интервью в месяц доступен тариф Pro.',
        },
      ],
    },
    finalCta: {
      title: 'Проверьте свои знания до реального собеседования',
      subtitle: 'Регистрация занимает меньше минуты. Банковская карта не требуется.',
      button: 'Начать первое интервью',
    },
  },
}
