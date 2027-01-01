import type { InterviewTrackSeoData } from './interviewTracks'

export const INTERVIEW_TRACKS_EN: InterviewTrackSeoData[] = [
  {
    slug: 'backend',
    name: 'Backend Developer Technical Interview Preparation',
    shortLabel: 'Backend',
    seoTitle: 'Backend Interview Questions & AI Simulator (Laravel, Node.js, SQL, Live Coding) · InterviewPilot AI',
    seoDescription:
      'Prepare for Backend developer technical interviews with an AI interviewer and Live Coding. Practice PHP/Laravel, Node.js, SQL indexing, Redis, REST APIs, and architecture.',
    h1: 'Backend Developer Technical Interview Simulator & Questions',
    heroSubtitle:
      'Practice real Backend interviews in AZ, EN, or RU — from database indexing and concurrency control to REST API security and hands-on Live Coding challenges.',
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
        title: 'Database & SQL performance',
        detail: 'N+1 query issues, composite indexes, ACID transactions, isolation levels, and deadlock resolution.',
      },
      {
        title: 'Live Coding & algorithmic thinking',
        detail: 'Array/hash-map operations, rate limiter logic, time/space complexity (Big-O), and edge-case handling.',
      },
      {
        title: 'API architecture & security',
        detail: 'Idempotency, pagination strategies, OAuth/Sanctum/JWT security, OWASP risks, and background queues.',
      },
    ],
    sampleQuestions: [
      {
        level: 'Easy',
        question: 'What is the difference between INNER JOIN and LEFT JOIN in SQL, and how does the N+1 query problem happen?',
        whatAiChecks: 'Checks how clearly you explain eager loading (with) in ORMs and its impact on total database queries.',
      },
      {
        level: 'Medium',
        question: 'How do you prevent double-processing (double-charge) of the same request on a payment or order creation endpoint?',
        whatAiChecks: 'Evaluates use of Idempotency-Key headers, unique DB constraints, and atomic Redis/database locks.',
      },
      {
        level: 'Medium',
        question: 'Live Coding: Write a function that allows at most N requests per user within the last 60 seconds given a stream of log lines.',
        whatAiChecks: 'Evaluates sliding window vs token bucket trade-offs, memory cleanup, and O(1) / O(log N) complexity.',
      },
      {
        level: 'Hard',
        question: 'In PostgreSQL, in what column order would you create a composite index on (user_id, status, created_at) and why?',
        whatAiChecks: 'Checks leftmost prefix rule, equality vs range filters, and index-only scan fundamentals.',
      },
      {
        level: 'Senior',
        question: 'Report generation in a monolithic Laravel/Node app is slowing down core API latency. How would you redesign the architecture?',
        whatAiChecks: 'Assesses async queue workers, read-replica offloading, backpressure, and circuit breaker decisions.',
      },
    ],
    relatedGuideSlug: 'backend-laravel-sql-musahibe-suallari',
  },
  {
    slug: 'frontend',
    name: 'Frontend & React Technical Interview Preparation',
    shortLabel: 'Frontend',
    seoTitle: 'Frontend & React Interview Questions — AI Simulator & Live Coding · InterviewPilot AI',
    seoDescription:
      'Prepare for Frontend & React technical interviews with an AI interviewer. Practice JavaScript, TypeScript, React 19, state management, Core Web Vitals, and Live Coding.',
    h1: 'Frontend & React Technical Interview Simulator',
    heroSubtitle:
      'Master the JavaScript event loop, TypeScript type safety, React render optimization, web accessibility (a11y), and hands-on UI/Live Coding challenges.',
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
        title: 'JavaScript & TypeScript depth',
        detail: 'Closures, microtask/macrotask queues, immutability, discriminated unions, and generic types.',
      },
      {
        title: 'React architecture & performance',
        detail: 'Re-render triggers, stale closures, server vs client state separation, code splitting, and virtualization.',
      },
      {
        title: 'Live Coding & Accessibility',
        detail: 'Building debounced/custom hooks, keyboard navigation, ARIA attributes, and race-condition cancellation.',
      },
    ],
    sampleQuestions: [
      {
        level: 'Easy',
        question: 'How does the JavaScript Event Loop work? In what order do Promise.then and setTimeout(fn, 0) execute?',
        whatAiChecks: 'Verifies clear explanation of the call stack, microtask queue, and macrotask queue with an example.',
      },
      {
        level: 'Medium',
        question: 'What problems arise when you store server state (e.g. TanStack Query data) together with local UI state in one global store?',
        whatAiChecks: 'Measures understanding of cache invalidation, stale data, race conditions, and unnecessary boilerplate.',
      },
      {
        level: 'Medium',
        question: 'Live Coding: Build a debounced React hook/function for search autocomplete that cancels outdated HTTP requests.',
        whatAiChecks: 'Checks AbortController usage, timer cleanup, and preventing stale responses from overwriting newer ones.',
      },
      {
        level: 'Hard',
        question: 'A page has an LCP of 4.2s and INP of 380ms. What diagnostics and optimization steps would you take?',
        whatAiChecks: 'Evaluates critical rendering path, font/image preloading, bundle splitting, long-task breakdown, and React transitions.',
      },
      {
        level: 'Senior',
        question: 'How would you standardize accessibility (a11y) and type safety when building a Design System for a large team?',
        whatAiChecks: 'Checks polymorphic component types, focus traps, automated axe testing, and design token architecture.',
      },
    ],
    relatedGuideSlug: 'react-frontend-typescript-musahibe-suallari',
  },
  {
    slug: 'fullstack',
    name: 'Fullstack Developer Technical Interview Preparation',
    shortLabel: 'Fullstack',
    seoTitle: 'Fullstack Developer Interview Questions & Live Coding Simulator · InterviewPilot AI',
    seoDescription:
      'Prepare for Fullstack engineering interviews: Frontend (React/TS), Backend APIs, SQL schema design, auth security, and Live Coding in a single session.',
    h1: 'Fullstack Developer Technical Interview Simulator',
    heroSubtitle:
      'End-to-end interview practice covering browser-to-database request flows, API contracts, real-time WebSocket architecture, and practical Live Coding challenges.',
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
        title: 'End-to-end architectural thinking',
        detail: 'Clean Frontend/Backend boundaries, type synchronization, and resilient error handling.',
      },
      {
        title: 'Secure authentication & session flows',
        detail: 'HttpOnly Secure cookies vs localStorage JWT, SameSite, CSRF, CORS, and XSS defense-in-depth.',
      },
      {
        title: 'Hands-on Live Coding',
        detail: 'Data transformation, API payload aggregation, and performance across both UI and backend layers.',
      },
    ],
    sampleQuestions: [
      {
        level: 'Medium',
        question: 'What are the security differences between storing an auth token in localStorage versus using HttpOnly cookies in a SPA?',
        whatAiChecks: 'Evaluates your comparison of XSS token theft risk, CSRF protection, and SameSite policies.',
      },
      {
        level: 'Medium',
        question: 'Live Coding: Model a cursor-paginated comments feed for both the backend query and frontend infinite-scroll state.',
        whatAiChecks: 'Checks offset vs cursor pagination (preventing duplicates when new items arrive) and ID deduplication.',
      },
      {
        level: 'Hard',
        question: 'How would you design real-time notifications or streaming AI responses over WebSockets (e.g. Reverb)?',
        whatAiChecks: 'Checks private channel authorization, reconnect/resume strategies after disconnects, and backpressure.',
      },
      {
        level: 'Senior',
        question: 'How should a database migration be executed with zero downtime while older backend containers are still running?',
        whatAiChecks: 'Evaluates expand-and-contract (parallel change) migrations and backward-compatible API versioning.',
      },
    ],
    relatedGuideSlug: 'backend-laravel-sql-musahibe-suallari',
  },
  {
    slug: 'devops',
    name: 'DevOps & Cloud Engineering Interview Preparation',
    shortLabel: 'DevOps',
    seoTitle: 'DevOps Interview Questions — Docker, Kubernetes, Linux, CI/CD Simulator · InterviewPilot AI',
    seoDescription:
      'Prepare for DevOps & Cloud interviews with AI: Docker, Kubernetes, Linux diagnostics, Nginx/Caddy, CI/CD security, and production incident scenarios.',
    h1: 'DevOps & Cloud Engineering Interview Simulator',
    heroSubtitle:
      'Practical interview scenarios covering container security, Linux resource bottlenecks, Kubernetes orchestration, CI/CD automation, and real production incidents.',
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
        title: 'Linux & network diagnostics',
        detail: 'Step-by-step troubleshooting of high CPU/IO load, OOM killer, TCP socket leaks, DNS, and TLS issues.',
      },
      {
        title: 'Container & CI/CD security',
        detail: 'Non-root images, multi-stage builds, secret management, health checks, and safe rollbacks.',
      },
      {
        title: 'Reliability (SRE) & Observability',
        detail: 'SLO/SLI metrics, structured logging, reducing alert fatigue, and regular backup restore drills.',
      },
    ],
    sampleQuestions: [
      {
        level: 'Easy',
        question: 'Why are multi-stage builds and non-root users important when preparing a production Docker image?',
        whatAiChecks: 'Checks reducing attack surface, keeping build tools out of runtime images, and limiting container escape impact.',
      },
      {
        level: 'Medium',
        question: 'On a server, `df -h` shows 100% disk usage while `du -sh` only accounts for 40%. What could cause this and how do you fix it?',
        whatAiChecks: 'Verifies knowledge of deleted files still held open by running processes (`lsof +L1`) or inode exhaustion.',
      },
      {
        level: 'Hard',
        question: 'How can misconfigured Liveness and Readiness probes in Kubernetes trigger a cascading outage?',
        whatAiChecks: 'Checks distinguishing liveness-induced restart loops during DB slowdowns vs readiness cleanly removing traffic.',
      },
      {
        level: 'Senior',
        question: 'How do you verify that database backups actually work, and how do you define RPO/RTO targets?',
        whatAiChecks: 'Evaluates encrypted off-site storage, automated restore drills, WAL archiving, and concrete recovery times.',
      },
    ],
    relatedGuideSlug: 'system-design-arxitektura-musahibe-suallari',
  },
  {
    slug: 'system-design',
    name: 'System Design & Architecture Interview Preparation',
    shortLabel: 'System Design',
    seoTitle: 'System Design Interview Questions & Architecture Simulator · InterviewPilot AI',
    seoDescription:
      'System Design interview practice for Mid and Senior engineers: high-load systems, sharding, caching, message queues, rate limiting, and CAP trade-offs.',
    h1: 'System Design & High-Load Architecture Simulator',
    heroSubtitle:
      'Realistic architecture discussions from requirements clarification and capacity estimation to data modeling, bottleneck elimination, and resilience trade-offs.',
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
        title: 'Requirements & capacity estimation',
        detail: 'Starting with functional/non-functional requirements (RPS, latency, read/write ratio, storage volume).',
      },
      {
        title: 'Storage & caching decisions',
        detail: 'Justifying SQL vs NoSQL, preventing cache stampedes, replication lag, and consistency guarantees.',
      },
      {
        title: 'Trade-off analysis & resilience',
        detail: 'Spotting single points of failure, graceful degradation, and balancing cost against complexity.',
      },
    ],
    sampleQuestions: [
      {
        level: 'Medium',
        question: 'How would you design a URL Shortener serving 50 million daily active users?',
        whatAiChecks: 'Checks read/write ratio (100:1), collision-free Base62 ID generation, and 301 vs 302 caching behavior.',
      },
      {
        level: 'Hard',
        question: 'How do you prevent a cache stampede when a popular Redis key expires and thousands of concurrent requests hit the database?',
        whatAiChecks: 'Evaluates distributed mutex/singleflight, probabilistic early expiration (jitter), and stale-while-revalidate.',
      },
      {
        level: 'Hard',
        question: 'In a distributed microservices architecture, how do you guarantee payment notifications and analytics events are never lost?',
        whatAiChecks: 'Checks Transactional Outbox pattern, at-least-once delivery, and idempotent consumer handling.',
      },
      {
        level: 'Senior',
        question: 'How would you scale a real-time AI voice interview or chat platform to 10,000+ concurrent active sessions?',
        whatAiChecks: 'Assesses stateful WebSocket pub/sub (Redis/Kafka), AI provider concurrency queuing, streaming latency, and failover.',
      },
    ],
    relatedGuideSlug: 'system-design-arxitektura-musahibe-suallari',
  },
  {
    slug: 'hr',
    name: 'HR & Behavioral Interview Preparation',
    shortLabel: 'HR & Behavioral',
    seoTitle: 'HR & Behavioral Interview Questions (STAR Method) — AI Simulator · InterviewPilot AI',
    seoDescription:
      'Prepare for tech HR and Behavioral interviews with AI. Practice the STAR method, teamwork, conflict resolution, ownership, leadership, and career motivation.',
    h1: 'HR & Behavioral Interview Simulator (STAR Method)',
    heroSubtitle:
      'Practice communication, ownership, team disagreements, and tough decision stories using the structured STAR framework — just as critical as technical depth.',
    hasLiveCoding: false,
    technologies: [
      'STAR Method (Situation, Task, Action, Result)',
      'Team Communication',
      'Conflict Resolution',
      'Ownership & Accountability',
      'Learning from Failure',
      'Prioritization',
      'Technical Leadership',
      'Career Motivation',
    ],
    evaluationFocus: [
      {
        title: 'STAR structure & specificity',
        detail: 'Concrete situations, personal ownership ("what I did" instead of "we"), and measurable outcomes.',
      },
      {
        title: 'Self-awareness & maturity',
        detail: 'Analyzing mistakes without blaming others, incorporating feedback, and improving team processes.',
      },
      {
        title: 'Clear, confident delivery',
        detail: 'Delivering structured 2–3 minute stories and answering follow-up questions consistently.',
      },
    ],
    sampleQuestions: [
      {
        level: 'Easy',
        question: 'Tell me briefly about yourself and why you are looking for a new technical role right now.',
        whatAiChecks: 'Checks a logical, positive narrative connecting recent experience, core strengths, and future goals.',
      },
      {
        level: 'Medium',
        question: 'Describe a time you had a serious technical disagreement with a teammate or tech lead.',
        whatAiChecks: 'Evaluates using data/arguments over emotion and staying aligned on shared product goals.',
      },
      {
        level: 'Medium',
        question: 'Tell me about a production mistake or missed deadline you experienced and what you learned from it.',
        whatAiChecks: 'Looks for transparency, swift recovery actions, and systems/tests added to prevent recurrence.',
      },
      {
        level: 'Senior',
        question: 'How have you balanced business urgency against technical debt under ambiguous requirements and tight deadlines?',
        whatAiChecks: 'Assesses stakeholder communication, risk documentation, and incremental delivery leadership.',
      },
    ],
    relatedGuideSlug: 'hr-behavioral-star-musahibe-suallari',
  },
]

export const INTERVIEW_TRACKS_RU: InterviewTrackSeoData[] = [
  {
    slug: 'backend',
    name: 'Подготовка к техническому собеседованию Backend-разработчика',
    shortLabel: 'Backend',
    seoTitle: 'Вопросы на собеседование Backend и ИИ-симулятор (Laravel, Node.js, SQL, Live Coding) · InterviewPilot AI',
    seoDescription:
      'Готовьтесь к техническому собеседованию Backend с ИИ-интервьюером и Live Coding: PHP/Laravel, Node.js, индексы SQL, Redis, REST API и архитектура.',
    h1: 'Симулятор технического собеседования Backend-разработчика',
    heroSubtitle:
      'Пройдите реалистичное Backend-собеседование на AZ, EN или RU — от индексации БД и конкурентных запросов до безопасности REST API и задач Live Coding.',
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
        title: 'Базы данных и производительность SQL',
        detail: 'Проблема N+1, составные индексы, ACID-транзакции, уровни изоляции и разбор deadlock.',
      },
      {
        title: 'Live Coding и алгоритмическое мышление',
        detail: 'Операции с массивами и хеш-таблицами, логика rate limiter, оценка Big-O и крайние случаи.',
      },
      {
        title: 'Архитектура API и безопасность',
        detail: 'Идемпотентность, пагинация, безопасность OAuth/Sanctum/JWT, риски OWASP и очереди задач.',
      },
    ],
    sampleQuestions: [
      {
        level: 'Easy',
        question: 'В чём разница между INNER JOIN и LEFT JOIN в SQL, и как возникает проблема N+1 запросов?',
        whatAiChecks: 'Проверяет понимание eager loading (with) в ORM и его влияния на количество SQL-запросов.',
      },
      {
        level: 'Medium',
        question: 'Как предотвратить повторную обработку (двойное списание) одного и того же запроса в endpoint создания оплаты или заказа?',
        whatAiChecks: 'Оценивает использование Idempotency-Key, уникальных ограничений БД и атомарных блокировок Redis/DB.',
      },
      {
        level: 'Medium',
        question: 'Live Coding: Напишите функцию, разрешающую не более N запросов на пользователя за последние 60 секунд по потоку логов.',
        whatAiChecks: 'Проверяет выбор sliding window или token bucket, очистку памяти и сложность O(1) / O(log N).',
      },
      {
        level: 'Hard',
        question: 'В каком порядке столбцов вы создадите составной индекс в PostgreSQL по (user_id, status, created_at) и почему?',
        whatAiChecks: 'Проверяет правило левого префикса, фильтры равенства vs диапазона и index-only scan.',
      },
      {
        level: 'Senior',
        question: 'Генерация отчётов в монолитном приложении Laravel/Node замедляет основной API. Как вы перестроите архитектуру?',
        whatAiChecks: 'Оценивает асинхронные воркеры очередей, read-replica, backpressure и circuit breaker.',
      },
    ],
    relatedGuideSlug: 'backend-laravel-sql-musahibe-suallari',
  },
  {
    slug: 'frontend',
    name: 'Подготовка к техническому собеседованию Frontend & React',
    shortLabel: 'Frontend',
    seoTitle: 'Вопросы на собеседование Frontend и React — ИИ-симулятор и Live Coding · InterviewPilot AI',
    seoDescription:
      'Готовьтесь к собеседованию Frontend и React с ИИ-интервьюером: JavaScript, TypeScript, React 19, управление состоянием, Core Web Vitals и Live Coding.',
    h1: 'Симулятор технического собеседования Frontend и React',
    heroSubtitle:
      'Отработайте Event Loop в JavaScript, типобезопасность TypeScript, оптимизацию рендера React, доступность (a11y) и практические задачи UI / Live Coding.',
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
        title: 'Глубина знаний JavaScript и TypeScript',
        detail: 'Замыкания, очереди microtask/macrotask, иммутабельность, discriminated unions и дженерики.',
      },
      {
        title: 'Архитектура и производительность React',
        detail: 'Причины ре-рендеров, stale closure, разделение server и client state, code splitting и виртуализация.',
      },
      {
        title: 'Live Coding и доступность (a11y)',
        detail: 'Написание debounce/кастомных хуков, навигация с клавиатуры, ARIA-атрибуты и отмена гонок запросов.',
      },
    ],
    sampleQuestions: [
      {
        level: 'Easy',
        question: 'Как работает Event Loop в JavaScript? В каком порядке выполнятся Promise.then и setTimeout(fn, 0)?',
        whatAiChecks: 'Проверяет точное объяснение call stack, очереди микрозадач и макрозадач на примере.',
      },
      {
        level: 'Medium',
        question: 'Какие проблемы возникают при хранении серверного состояния (как в TanStack Query) и локального UI-состояния в одном глобальном сторе?',
        whatAiChecks: 'Оценивает понимание инвалидации кеша, устаревших данных, race conditions и лишнего бойлерплейта.',
      },
      {
        level: 'Medium',
        question: 'Live Coding: Напишите React-хук с debounce для автодополнения поиска, отменяющий устаревшие HTTP-запросы.',
        whatAiChecks: 'Проверяет использование AbortController, очистку таймеров и защиту от перезаписи свежих данных.',
      },
      {
        level: 'Hard',
        question: 'У страницы LCP 4.2 секунды, а INP — 380 мс. Какие шаги диагностики и оптимизации вы предпримете?',
        whatAiChecks: 'Оценивает critical rendering path, preload шрифтов/изображений, разбиение бандла и React transitions.',
      },
      {
        level: 'Senior',
        question: 'Как вы стандартизируете доступность (a11y) и типобезопасность при создании Design System для большой команды?',
        whatAiChecks: 'Проверяет полиморфные типы, focus trap, автотесты axe и архитектуру дизайн-токенов.',
      },
    ],
    relatedGuideSlug: 'react-frontend-typescript-musahibe-suallari',
  },
  {
    slug: 'fullstack',
    name: 'Подготовка к собеседованию Fullstack-разработчика',
    shortLabel: 'Fullstack',
    seoTitle: 'Вопросы на собеседование Fullstack и симулятор Live Coding · InterviewPilot AI',
    seoDescription:
      'Готовьтесь к собеседованию Fullstack-инженера: Frontend (React/TS), Backend API, проектирование SQL-схем, безопасность аутентификации и Live Coding.',
    h1: 'Симулятор технического собеседования Fullstack-разработчика',
    heroSubtitle:
      'Комплексная тренировка: путь запроса от браузера до базы данных, контракты API, архитектура WebSocket в реальном времени и задачи Live Coding.',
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
        title: 'Сквозное (end-to-end) архитектурное мышление',
        detail: 'Чёткие границы между Frontend и Backend, синхронизация типов и надёжная обработка ошибок.',
      },
      {
        title: 'Безопасная аутентификация и сессии',
        detail: 'HttpOnly Secure cookie vs localStorage JWT, SameSite, CSRF, CORS и защита от XSS.',
      },
      {
        title: 'Практический Live Coding',
        detail: 'Трансформация данных, агрегация ответов API и производительность на клиенте и сервере.',
      },
    ],
    sampleQuestions: [
      {
        level: 'Medium',
        question: 'В чём отличия по безопасности между хранением токена в localStorage и использованием HttpOnly cookie в SPA?',
        whatAiChecks: 'Проверяет сравнение риска кражи токена при XSS, защиты от CSRF и политики SameSite.',
      },
      {
        level: 'Medium',
        question: 'Live Coding: Спроектируйте курсорную пагинацию ленты комментариев для запроса на бэкенде и infinite-scroll на фронтенде.',
        whatAiChecks: 'Проверяет отличие offset от cursor (отсутствие дублей при добавлении записей) и дедупликацию ID.',
      },
      {
        level: 'Hard',
        question: 'Как спроектировать систему real-time уведомлений или стриминга ИИ-ответов через WebSocket (например, Reverb)?',
        whatAiChecks: 'Оценивает авторизацию приватных каналов, стратегию reconnect/resume и backpressure.',
      },
      {
        level: 'Senior',
        question: 'Как провести миграцию БД без простоя (zero-downtime), пока старые контейнеры бэкенда ещё обрабатывают трафик?',
        whatAiChecks: 'Проверяет подход expand-and-contract и обратно совместимое версионирование API.',
      },
    ],
    relatedGuideSlug: 'backend-laravel-sql-musahibe-suallari',
  },
  {
    slug: 'devops',
    name: 'Подготовка к собеседованию DevOps & Cloud',
    shortLabel: 'DevOps',
    seoTitle: 'Вопросы на собеседование DevOps — Docker, Kubernetes, Linux, CI/CD · InterviewPilot AI',
    seoDescription:
      'Готовьтесь к собеседованию DevOps и Cloud с ИИ: Docker, Kubernetes, диагностика Linux, Nginx/Caddy, безопасность CI/CD и разбор инцидентов.',
    h1: 'Симулятор собеседования DevOps и Cloud-инженера',
    heroSubtitle:
      'Практические вопросы и сценарии: безопасность контейнеров, диагностика Linux, оркестрация Kubernetes, автоматизация CI/CD и реальные продакшн-инциденты.',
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
        title: 'Диагностика Linux и сети',
        detail: 'Пошаговый поиск причин высокого CPU/IO, OOM killer, утечек TCP-соединений, проблем DNS и TLS.',
      },
      {
        title: 'Безопасность контейнеров и CI/CD',
        detail: 'Non-root образы, multi-stage сборки, управление секретами, healthcheck и безопасный rollback.',
      },
      {
        title: 'Надёжность (SRE) и Observability',
        detail: 'Метрики SLO/SLI, структурированное логирование, борьба с alert fatigue и регулярные тесты восстановления.',
      },
    ],
    sampleQuestions: [
      {
        level: 'Easy',
        question: 'Зачем при сборке продакшн Docker-образа использовать multi-stage build и non-root пользователя?',
        whatAiChecks: 'Проверяет снижение поверхности атаки, удаление сборочных утилит из runtime и ограничение рисков.',
      },
      {
        level: 'Medium',
        question: 'На сервере `df -h` показывает 100% заполнения диска, а `du -sh` — всего 40%. В чём может быть причина и как решить?',
        whatAiChecks: 'Проверяет знание удалённых файлов, удерживаемых открытыми процессами (`lsof +L1`), и исчерпания inode.',
      },
      {
        level: 'Hard',
        question: 'Как неверная настройка Liveness и Readiness probe в Kubernetes может вызвать каскадное падение сервиса?',
        whatAiChecks: 'Проверяет разницу между бесконечными рестартами подов от liveness при тормозах БД и снятием трафика через readiness.',
      },
      {
        level: 'Senior',
        question: 'Как вы гарантируете работоспособность бэкапов БД и как определяете целевые показатели RPO/RTO?',
        whatAiChecks: 'Оценивает шифрованное off-site хранение, автоматизированные restore drills, архивацию WAL и время восстановления.',
      },
    ],
    relatedGuideSlug: 'system-design-arxitektura-musahibe-suallari',
  },
  {
    slug: 'system-design',
    name: 'Подготовка к собеседованию System Design',
    shortLabel: 'System Design',
    seoTitle: 'Вопросы System Design и симулятор системной архитектуры · InterviewPilot AI',
    seoDescription:
      'Практика System Design для Middle и Senior инженеров: высоконагруженные системы, шардирование, кеширование, очереди сообщений, rate limiting и CAP.',
    h1: 'Симулятор System Design и высоконагруженной архитектуры',
    heroSubtitle:
      'Реалистичное обсуждение архитектуры: от уточнения требований и расчёта нагрузки до модели данных, устранения узких мест и анализа компромиссов.',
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
        title: 'Сбор требований и оценка нагрузки',
        detail: 'Начало с функциональных и нефункциональных требований (RPS, latency, чтение/запись, объём данных).',
      },
      {
        title: 'Выбор хранилищ и стратегий кеширования',
        detail: 'Обоснование SQL vs NoSQL, защита от cache stampede, лаг репликации и модель согласованности.',
      },
      {
        title: 'Анализ компромиссов и отказоустойчивость',
        detail: 'Поиск единых точек отказа (SPOF), graceful degradation и баланс стоимости со сложностью.',
      },
    ],
    sampleQuestions: [
      {
        level: 'Medium',
        question: 'Как бы вы спроектировали сервис сокращения ссылок (URL Shortener) для 50 млн активных пользователей в день?',
        whatAiChecks: 'Проверяет соотношение чтение/запись (100:1), генерацию Base62 ID без коллизий и влияние редиректов 301 vs 302.',
      },
      {
        level: 'Hard',
        question: 'Как предотвратить cache stampede, когда истекает TTL популярного ключа в Redis и тысячи запросов одновременно бьют в БД?',
        whatAiChecks: 'Оценивает распределённый mutex/singleflight, раннее обновление с jitter и stale-while-revalidate.',
      },
      {
        level: 'Hard',
        question: 'Как в микросервисной архитектуре гарантировать доставку событий уведомлений и аналитики после успешной оплаты без потерь?',
        whatAiChecks: 'Проверяет паттерн Transactional Outbox, at-least-once доставку и идемпотентность консьюмера.',
      },
      {
        level: 'Senior',
        question: 'Какой архитектурой вы масштабируете real-time платформу голосовых ИИ-интервью на 10 000+ одновременных сессий?',
        whatAiChecks: 'Оценивает WebSocket pub/sub (Redis/Kafka), очереди к ИИ-провайдерам, задержку стриминга и failover.',
      },
    ],
    relatedGuideSlug: 'system-design-arxitektura-musahibe-suallari',
  },
  {
    slug: 'hr',
    name: 'Подготовка к HR и Behavioral собеседованию',
    shortLabel: 'HR & Behavioral',
    seoTitle: 'Вопросы HR и Behavioral (метод STAR) — ИИ-симулятор · InterviewPilot AI',
    seoDescription:
      'Готовьтесь к HR и Behavioral интервью в ИТ-компаниях с ИИ: метод STAR, командная работа, разрешение конфликтов, лидерство и карьерная мотивация.',
    h1: 'Симулятор HR и Behavioral собеседования (метод STAR)',
    heroSubtitle:
      'Отработайте коммуникацию, ответственность (ownership), разрешение командных разногласий и сложные решения с помощью структурированного метода STAR.',
    hasLiveCoding: false,
    technologies: [
      'Метод STAR (Situation, Task, Action, Result)',
      'Командная коммуникация',
      'Разрешение конфликтов',
      'Ownership и ответственность',
      'Выводы из ошибок',
      'Приоритизация',
      'Техническое лидерство',
      'Карьерная мотивация',
    ],
    evaluationFocus: [
      {
        title: 'Структура STAR и конкретика',
        detail: 'Конкретная ситуация, ваш личный вклад («что сделал я» вместо «мы») и измеримый результат.',
      },
      {
        title: 'Саморефлексия и зрелость',
        detail: 'Анализ ошибок без перекладывания вины, принятие обратной связи и улучшение процессов.',
      },
      {
        title: 'Ясная и уверенная подача',
        detail: 'Структурированный рассказ за 2–3 минуты и последовательные ответы на уточняющие вопросы.',
      },
    ],
    sampleQuestions: [
      {
        level: 'Easy',
        question: 'Расскажите кратко о себе и почему вы сейчас рассматриваете новую техническую позицию?',
        whatAiChecks: 'Проверяет логичную и позитивную связку между прошлым опытом, сильными сторонами и целями.',
      },
      {
        level: 'Medium',
        question: 'Расскажите о ситуации, когда у вас было серьёзное техническое разногласие с коллегой или тимлидом.',
        whatAiChecks: 'Оценивает аргументацию через данные вместо эмоций и фокус на общей цели продукта.',
      },
      {
        level: 'Medium',
        question: 'Опишите случай ошибки в продакшне или срыва дедлайна и чему эта ситуация вас научила.',
        whatAiChecks: 'Ищет прозрачность, быстрые действия по восстановлению и системные меры против повторения.',
      },
      {
        level: 'Senior',
        question: 'Как вы принимали решения между бизнес-задачами и техдолгом при нечётких требованиях и жёстких сроках?',
        whatAiChecks: 'Оценивает коммуникацию со стейкхолдерами, фиксацию рисков и поэтапную поставку.',
      },
    ],
    relatedGuideSlug: 'hr-behavioral-star-musahibe-suallari',
  },
]
