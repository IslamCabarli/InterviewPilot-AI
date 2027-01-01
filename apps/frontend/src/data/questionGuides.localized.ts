import type { QuestionGuide } from './questionGuides'

export const QUESTION_GUIDES_EN: QuestionGuide[] = [
  {
    slug: 'backend-laravel-sql-musahibe-suallari',
    trackSlug: 'backend',
    categoryLabel: 'Backend · Laravel · SQL',
    readingTime: '8 min read',
    updatedAt: '2026-12-30',
    title: 'Backend, Laravel & SQL Interview Questions and Ideal Answers',
    seoTitle: 'Backend, Laravel & SQL Interview Questions and Answers · InterviewPilot AI',
    seoDescription:
      'Most frequently asked PHP, Laravel, PostgreSQL/MySQL indexing, Redis, Queue, and REST API interview questions with structured ideal answers.',
    intro:
      'In Backend technical interviews, knowing syntax is not enough — interviewers evaluate how you diagnose database bottlenecks, ensure data consistency under concurrency, and justify architectural decisions.',
    items: [
      {
        question: '1. What are Laravel Service Container and Dependency Injection used for?',
        shortAnswer:
          'The Service Container is an IoC (Inversion of Control) mechanism that automatically resolves class dependencies and binds interfaces to concrete implementations.',
        keyPoints: [
          'Allows decoupling business logic from concrete classes (e.g. StripeGateway, GeminiProvider) by programming against interfaces.',
          'Makes it easy to swap real external services with Fakes/Mocks in Unit and Feature tests.',
          'Manages singleton, scoped, and transient lifecycles centrally inside AppServiceProvider.',
        ],
        pitfall:
          'Saying only "so you don\'t have to write new" is a weak answer — always highlight testability and loose coupling.',
      },
      {
        question: '2. What is the N+1 query problem and how do you detect and fix it in production?',
        shortAnswer:
          'It occurs when 1 query fetches a list of N items and then an additional N separate SQL queries run inside a loop to load a related model for each item.',
        keyPoints: [
          'Fix: Use Eager Loading (`Model::with([...])` or `loadMissing`) to load related records in a single `WHERE id IN (...)` query.',
          'Enable `Model::preventLazyLoading(! app()->isProduction())` in Laravel to catch hidden N+1 queries immediately during development.',
          'Selecting only needed columns (`with("user:id,name")`) also lowers memory overhead.',
        ],
        pitfall:
          'Blindly putting every relation in a default `$with` array adds unnecessary heavy JOIN/IN queries on every request.',
      },
      {
        question: '3. Why does column order matter when designing a SQL Composite Index?',
        shortAnswer:
          'B-Tree indexes follow the leftmost prefix rule; if the leading column is absent from the filter, the index cannot be used efficiently for trailing columns.',
        keyPoints: [
          '`INDEX(user_id, status, created_at)` speeds up queries filtering by `(user_id)`, `(user_id, status)`, and `(user_id, status, created_at)`.',
          'Equality (`=`) columns should come first, while range (`>`, `<`, `BETWEEN`) or `ORDER BY` columns belong at the end.',
          'Always verify Seq Scan vs Index Scan with `EXPLAIN ANALYZE` on realistic query plans.',
        ],
        pitfall:
          'Creating individual single-column indexes on every column and assuming the database will always combine them optimally.',
      },
      {
        question: '4. How do you prevent Race Conditions in balance updates or payment workflows?',
        shortAnswer:
          'Use pessimistic row locking (`SELECT ... FOR UPDATE`) inside a transaction, atomic SQL expressions, or a distributed Redis lock combined with an Idempotency Key.',
        keyPoints: [
          'Doing `$user->balance += 10; $user->save();` in PHP causes Lost Updates when two concurrent requests read the same old balance.',
          'Locking the row with `lockForUpdate()` inside `DB::transaction` or using atomic `increment()` preserves consistency.',
          'For external webhooks, enforce a unique `provider_event_id` column to reject duplicate deliveries idempotently.',
        ],
        pitfall: 'Assuming HTTP rate-limiting middleware alone eliminates parallel race conditions.',
      },
      {
        question: '5. How do you safely handle failed jobs in Queue Workers?',
        shortAnswer:
          'Design jobs to be idempotent, configure `$tries`, `$backoff` (exponential backoff), and `$timeout`, and implement alerts or compensation in `failed()`.',
        keyPoints: [
          'When a third-party API (AI or email) temporarily returns 429/503, exponential backoff (`[5, 30, 120]`) prevents overwhelming the system.',
          'Pass IDs or account for `SerializesModels` behavior instead of serializing stale Eloquent state.',
          'Jobs with side effects (payments, notifications) must not produce duplicates if retried after a partial failure.',
        ],
        pitfall: 'Configuring infinite retries that clog the queue with poison-pill messages.',
      },
    ],
  },
  {
    slug: 'react-frontend-typescript-musahibe-suallari',
    trackSlug: 'frontend',
    categoryLabel: 'Frontend · React · TypeScript',
    readingTime: '7 min read',
    updatedAt: '2026-12-30',
    title: 'React, TypeScript & Frontend Interview Questions and Ideal Answers',
    seoTitle: 'React & Frontend Interview Questions and Answers (TypeScript, Performance) · InterviewPilot AI',
    seoDescription:
      'Most asked React 19, JavaScript Event Loop, TypeScript, Core Web Vitals, and web security interview questions with clear answers.',
    intro:
      'Modern Frontend interviews evaluate far more than writing components — they test browser rendering internals, async state flows, TypeScript type modeling, and Core Web Vitals optimization.',
    items: [
      {
        question: '1. When does a React component re-render, and when are `useMemo`/`memo` actually needed?',
        shortAnswer:
          'A component re-renders when its own state changes, a subscribed Context updates, or its parent re-renders (unless memoized with `React.memo`).',
        keyPoints: [
          'Even if props did not change, child components re-render by default whenever their parent renders.',
          'Pushing state down (state colocation) or using `children` composition is cleaner than sprinkling `useMemo` everywhere.',
          '`useMemo` pays off for expensive computations (e.g. filtering thousands of rows) or preserving referential stability for memoized children.',
        ],
        pitfall: 'Claiming "components only re-render when props change" and forgetting parent re-renders.',
      },
      {
        question: '2. What is the Stale Closure problem inside `useEffect`?',
        shortAnswer:
          'An effect or callback captures variable values from the render in which it was created; an incomplete dependency array causes it to read outdated state.',
        keyPoints: [
          'Use functional state updates (`setCount((prev) => prev + 1)`) to avoid depending on external state variables.',
          'Cancel outdated async fetches on unmount or parameter change using `AbortController` or an `ignore` flag.',
          'Fix the effect design instead of disabling the ESLint `exhaustive-deps` rule.',
        ],
        pitfall: 'Removing a dependency from the array to dodge an infinite loop and introducing subtle stale-data bugs.',
      },
      {
        question: '3. Explain the difference between `any`, `unknown`, and Discriminated Unions in TypeScript.',
        shortAnswer:
          '`any` disables type checking completely, while `unknown` is a type-safe top type that requires type narrowing before use.',
        keyPoints: [
          'Always use `unknown` plus Zod or type guards for external API responses and `catch (err: unknown)` blocks.',
          'Model UI states as `{ status: "loading" } | { status: "success"; data: T } | { status: "error"; message: string }` instead of loose optional flags to prevent impossible states at compile time.',
        ],
        pitfall: 'Using unsafe type assertions (`as MyType`) on external JSON without runtime validation.',
      },
      {
        question: '4. What do Core Web Vitals (LCP, INP, CLS) measure and how do you improve them?',
        shortAnswer:
          'LCP measures loading speed of the main visible content, INP measures interaction responsiveness latency, and CLS measures visual layout stability.',
        keyPoints: [
          'LCP (< 2.5s): Avoid hiding hero headlines/images with `opacity: 0` JS animations, code-split routes with `lazy()`, and prerender static HTML.',
          'INP (< 200ms): Use list virtualization or `startTransition` for heavy renders and debounce search inputs.',
          'CLS (< 0.1): Set explicit `width`/`height` on images, match skeleton dimensions to real content, and use `font-display: swap`.',
        ],
        pitfall: 'Still citing the deprecated FID metric (Google replaced FID with INP).',
      },
    ],
  },
  {
    slug: 'system-design-arxitektura-musahibe-suallari',
    trackSlug: 'system-design',
    categoryLabel: 'System Design · Architecture',
    readingTime: '9 min read',
    updatedAt: '2026-12-30',
    title: 'System Design & High-Load Architecture Interview Questions',
    seoTitle: 'System Design Interview Questions & Answers (Scaling, Caching, Queues) · InterviewPilot AI',
    seoDescription:
      'System Design interview guide for Mid and Senior engineers: horizontal scaling, Redis caching strategies, DB sharding, rate limiting, and distributed systems.',
    intro:
      'There is no single "correct" answer in a System Design interview — interviewers assess how you structure an ambiguous problem, identify bottlenecks with numbers, and evaluate trade-offs.',
    items: [
      {
        question: '1. In what order should you approach a System Design interview question?',
        shortAnswer:
          'Instead of drawing boxes immediately: 1) Functional & non-functional requirements, 2) Capacity estimation (RPS/Storage), 3) API & data schema, 4) High-level design, 5) Bottlenecks & scaling.',
        keyPoints: [
          'Clarify read/write ratio (read-heavy vs write-heavy) and consistency requirements (strong vs eventual) in the first 3 minutes.',
          'Start with a simple working architecture and introduce sharding or microservices only when the scale justifies it.',
        ],
        pitfall: 'Jumping straight into Kafka and Kubernetes before clarifying requirements (over-engineering).',
      },
      {
        question: '2. When should you choose Cache-Aside, Write-Through, or Write-Back caching?',
        shortAnswer:
          'Cache-Aside (lazy loading) is the simplest and most resilient choice for most read-heavy apps; Write-Through suits strict read consistency, and Write-Back suits extreme write throughput.',
        keyPoints: [
          'With Cache-Aside, the app still works via the DB if cache fails; deleting (`DELETE`/invalidating) the key on DB updates reduces race-condition risks compared to updating in place.',
          'Adding TTL jitter (small random offset) to popular keys prevents synchronized cache misses.',
        ],
        pitfall: 'Treating cache as the primary source of truth and overlooking data-loss risks.',
      },
      {
        question: '3. When should you scale a database with Read Replicas versus Sharding?',
        shortAnswer:
          'If reads are the bottleneck, Read Replicas (plus indexes and caching) suffice; Sharding is needed when a single primary node can no longer handle write IOPS or storage capacity.',
        keyPoints: [
          'Always consider index tuning, connection pooling (PgBouncer), caching, and time-based table partitioning before sharding.',
          'When choosing a shard key, explicitly discuss hot partitions ("celebrity problem") and cross-shard JOIN limitations.',
        ],
        pitfall: 'Proposing database sharding as step one for a 100 RPS system.',
      },
      {
        question: '4. How do you design an API Rate Limiter (Token Bucket vs Sliding Window)?',
        shortAnswer:
          'Token Bucket permits short bursts while keeping an average rate; a Sliding Window Counter built with a Redis Lua script prevents double-burst spikes at window boundaries.',
        keyPoints: [
          'In distributed API gateways, execute counter updates atomically in Redis via a Lua script in a single round-trip.',
          'Return HTTP `429 Too Many Requests` along with `Retry-After` and `X-RateLimit-Remaining` headers.',
        ],
        pitfall: 'Storing rate limits in single-server RAM and forgetting that 5 containers multiply the effective limit by 5.',
      },
    ],
  },
  {
    slug: 'hr-behavioral-star-musahibe-suallari',
    trackSlug: 'hr',
    categoryLabel: 'HR · Behavioral · STAR',
    readingTime: '6 min read',
    updatedAt: '2026-12-30',
    title: 'Most Asked HR & Behavioral Interview Questions (STAR Method)',
    seoTitle: 'HR & Behavioral Interview Questions and Answers (STAR Method) · InterviewPilot AI',
    seoDescription:
      'HR and Behavioral interview questions for developers and tech professionals: STAR method structure, team conflict, learning from mistakes, and career goals.',
    intro:
      'Many candidates with strong technical scores get rejected at the Behavioral stage due to vague or defensive answers. The STAR method is the clearest way to present your experience with concrete facts.',
    items: [
      {
        question: '1. What is the STAR method and how should you allocate your time?',
        shortAnswer:
          'Situation (15%), Task (15%), Action (concrete steps YOU took — 50%), and Result (measurable outcome and lesson learned — 20%).',
        keyPoints: [
          'Keep your story to 2–2.5 minutes so there is room for interviewer follow-up questions.',
          'While respecting your team, make your personal contribution clear ("I diagnosed...", "I proposed...") rather than saying only "we".',
        ],
        pitfall: 'Spending 80% of the time describing the backstory and rushing through your own actions in one sentence.',
      },
      {
        question: '2. How should you answer "What was your biggest technical mistake or failure?"',
        shortAnswer:
          'Choose a real incident you own transparently, explain how you recovered from it, and show what process or automated check you built so it cannot happen again.',
        keyPoints: [
          'Interviewers look for engineers who stay calm during incidents and learn systematically — not people who claim to never make mistakes.',
          'End with a concrete improvement, such as adding an automated CI check that prevented similar incidents for the next year.',
        ],
        pitfall: 'Giving fake cliché answers like "I am too much of a perfectionist and work too hard."',
      },
      {
        question: '3. "Tell me about a time you disagreed with a team decision. What did you do?"',
        shortAnswer:
          'Show that you presented your perspective using data or prototypes, listened genuinely to others, and followed "disagree and commit" once the final decision was made.',
        keyPoints: [
          'Frame disagreements around objective criteria — performance, security, or delivery speed — rather than personalities.',
          'Demonstrate that product success and team trust matter more than winning an argument.',
        ],
        pitfall: 'Badmouthing a former manager or colleagues ("They just didn\'t understand anything").',
      },
    ],
  },
]

export const QUESTION_GUIDES_RU: QuestionGuide[] = [
  {
    slug: 'backend-laravel-sql-musahibe-suallari',
    trackSlug: 'backend',
    categoryLabel: 'Backend · Laravel · SQL',
    readingTime: '8 мин чтения',
    updatedAt: '2026-12-30',
    title: 'Вопросы на собеседование по Backend, Laravel и SQL с идеальными ответами',
    seoTitle: 'Вопросы и ответы на собеседование Backend, Laravel и SQL · InterviewPilot AI',
    seoDescription:
      'Самые частые вопросы по PHP, Laravel, индексам PostgreSQL/MySQL, Redis, очередям и REST API с чёткими примерами идеальных ответов.',
    intro:
      'На техническом собеседовании Backend недостаточно знать синтаксис — интервьюер проверяет, как вы находите узкие места БД, обеспечиваете консистентность при конкурентных запросах и аргументируете архитектуру.',
    items: [
      {
        question: '1. Зачем нужны Laravel Service Container и Dependency Injection?',
        shortAnswer:
          'Service Container — это механизм IoC (Inversion of Control), который автоматически разрешает зависимости классов и связывает интерфейсы с конкретными реализациями.',
        keyPoints: [
          'Позволяет отделить бизнес-логику от конкретных классов (например, StripeGateway, GeminiProvider) через интерфейсы.',
          'Упрощает подмену реальных внешних сервисов на Fake/Mock в Unit и Feature тестах.',
          'Централизованно управляет жизненным циклом (singleton, scoped, transient) в AppServiceProvider.',
        ],
        pitfall:
          'Ответ «чтобы не писать new» считается слабым — обязательно подчеркните тестируемость и слабую связанность (loose coupling).',
      },
      {
        question: '2. Что такое проблема N+1 запросов и как её обнаружить и устранить в продакшне?',
        shortAnswer:
          'Это ситуация, когда 1 запрос загружает список из N записей, а затем в цикле выполняется ещё N отдельных SQL-запросов для связанной модели каждого элемента.',
        keyPoints: [
          'Решение: использовать Eager Loading (`Model::with([...])` или `loadMissing`), загружая связи одним запросом `WHERE id IN (...)`.',
          'Включение `Model::preventLazyLoading(! app()->isProduction())` в Laravel сразу выявляет скрытые N+1 на этапе разработки.',
          'Выбор только нужных колонок (`with("user:id,name")`) дополнительно снижает расход памяти.',
        ],
        pitfall:
          'Слепо добавлять все связи в `$with` по умолчанию — это создаёт лишние тяжёлые JOIN/IN запросы везде.',
      },
      {
        question: '3. Почему порядок столбцов важен при создании составного индекса (Composite Index) в SQL?',
        shortAnswer:
          'B-Tree индексы работают по правилу левого префикса (leftmost prefix); если первого столбца нет в условии фильтрации, индекс по остальным столбцам не работает эффективно.',
        keyPoints: [
          '`INDEX(user_id, status, created_at)` ускоряет запросы по `(user_id)`, `(user_id, status)` и `(user_id, status, created_at)`.',
          'Столбцы с проверкой на равенство (`=`) ставят в начало, а диапазоны (`>`, `<`, `BETWEEN`) или `ORDER BY` — в конец.',
          'Всегда проверяйте Seq Scan vs Index Scan через `EXPLAIN ANALYZE` на реальном плане запроса.',
        ],
        pitfall:
          'Создавать отдельные индексы на каждый столбец в надежде, что СУБД всегда оптимально их объединит.',
      },
      {
        question: '4. Как предотвратить Race Condition при обновлении баланса или проведении платежей?',
        shortAnswer:
          'С помощью пессимистичной блокировки строк (`SELECT ... FOR UPDATE`) внутри транзакции, атомарных SQL-выражений или распределённого Redis lock + Idempotency Key.',
        keyPoints: [
          'Конструкция `$user->balance += 10; $user->save();` в PHP приводит к Lost Update при двух параллельных запросах.',
          'Блокировка `lockForUpdate()` в `DB::transaction` или атомарный `increment()` сохраняют согласованность.',
          'Для внешних webhook-ов обязательна уникальная колонка `provider_event_id` для идемпотентной защиты от дублей.',
        ],
        pitfall: 'Думать, что один HTTP rate-limit полностью решает параллельные гонки (race conditions).',
      },
      {
        question: '5. Как безопасно обрабатывать упавшие задачи (failed jobs) в Queue Worker-ах?',
        shortAnswer:
          'Проектировать job-ы идемпотентными, задавать `$tries`, `$backoff` (экспоненциальную задержку) и `$timeout`, а в методе `failed()` реализовать алертинг или компенсацию.',
        keyPoints: [
          'При временных ответах 429/503 от внешнего API (ИИ или почты) экспоненциальный backoff (`[5, 30, 120]`) защищает систему от перегрузки.',
          'Передавайте ID или учитывайте поведение `SerializesModels`, чтобы не работать с устаревшим состоянием модели.',
          'Задачи с побочными эффектами (оплата, уведомления) не должны создавать дубликаты при повторном запуске.',
        ],
        pitfall: 'Ставить бесконечные ретраи, забивая очередь «ядовитыми» сообщениями (poison pill).',
      },
    ],
  },
  {
    slug: 'react-frontend-typescript-musahibe-suallari',
    trackSlug: 'frontend',
    categoryLabel: 'Frontend · React · TypeScript',
    readingTime: '7 мин чтения',
    updatedAt: '2026-12-30',
    title: 'Вопросы на собеседование по React, TypeScript и Frontend с ответами',
    seoTitle: 'Вопросы и ответы на собеседование React и Frontend (TypeScript, производительность) · InterviewPilot AI',
    seoDescription:
      'Самые популярные вопросы на собеседованиях Frontend: React 19, JavaScript Event Loop, TypeScript, Core Web Vitals и веб-безопасность.',
    intro:
      'Современные Frontend-интервью проверяют не только умение писать компоненты, но и понимание рендера браузера, асинхронных потоков, типизации TypeScript и оптимизации Core Web Vitals.',
    items: [
      {
        question: '1. Когда компонент React перерисовывается (re-render) и когда действительно нужны `useMemo`/`memo`?',
        shortAnswer:
          'Компонент ре-рендерится при изменении собственного state, обновлении Context, на который он подписан, или при ре-рендере родителя (если не обёрнут в `React.memo`).',
        keyPoints: [
          'Даже если props не изменились, дочерние компоненты по умолчанию ре-рендерятся вместе с родителем.',
          'Опустить state ниже (state colocation) или использовать композицию через `children` чище, чем везде расставлять `useMemo`.',
          '`useMemo` оправдан для тяжёлых вычислений (например, фильтрации тысяч строк) или стабильности ссылок для мемоизированных детей.',
        ],
        pitfall: 'Сказать «ре-рендер происходит при смене props» и забыть о ре-рендере родителя.',
      },
      {
        question: '2. В чём заключается проблема Stale Closure (устаревшего замыкания) в `useEffect`?',
        shortAnswer:
          'Эффект или колбэк запоминает значения переменных из того рендера, в котором был создан; при неполном массиве зависимостей читается старый state.',
        keyPoints: [
          'Функциональное обновление (`setCount((prev) => prev + 1)`) убирает зависимость от внешнего значения state.',
          'В асинхронных запросах внутри эффекта отменяйте устаревшие ответы через `AbortController` или флаг `ignore`.',
          'Вместо отключения правила ESLint `exhaustive-deps` перепроектируйте сам эффект.',
        ],
        pitfall: 'Удалять переменную из dependency array ради избежания цикла и создавать скрытый баг.',
      },
      {
        question: '3. Объясните разницу между `any`, `unknown` и Discriminated Union в TypeScript.',
        shortAnswer:
          '`any` полностью отключает проверку типов, а `unknown` — безопасный верхний тип, требующий сужения типа (type narrowing) перед использованием.',
        keyPoints: [
          'Для внешних API и блоков `catch (err: unknown)` всегда используйте `unknown` + Zod или type guards.',
          'Моделируйте состояния UI как `{ status: "loading" } | { status: "success"; data: T } | { status: "error"; message: string }` вместо разрозненных булевых флагов, чтобы исключить невозможные состояния на этапе компиляции.',
        ],
        pitfall: 'Слепо доверять внешнему JSON через `as MyType` без проверки в runtime.',
      },
      {
        question: '4. Что измеряют Core Web Vitals (LCP, INP, CLS) и как их улучшить?',
        shortAnswer:
          'LCP измеряет скорость загрузки основного контента, INP — отзывчивость интерфейса на действия пользователя, а CLS — визуальную стабильность вёрстки.',
        keyPoints: [
          'LCP (< 2.5s): не скрывайте hero-заголовок анимацией `opacity: 0`, делите маршруты через `lazy()` и используйте пререндеринг HTML.',
          'INP (< 200ms): применяйте виртуализацию списков или `startTransition`, а для полей поиска — debounce.',
          'CLS (< 0.1): задавайте явные `width`/`height` картинкам, подгоняйте размеры скелетонов и используйте `font-display: swap`.',
        ],
        pitfall: 'Продолжать ссылаться на устаревшую метрику FID (Google заменил её на INP).',
      },
    ],
  },
  {
    slug: 'system-design-arxitektura-musahibe-suallari',
    trackSlug: 'system-design',
    categoryLabel: 'System Design · Архитектура',
    readingTime: '9 мин чтения',
    updatedAt: '2026-12-30',
    title: 'Вопросы по System Design и высоконагруженным системам',
    seoTitle: 'Вопросы на собеседование System Design (масштабирование, кеш, очереди) · InterviewPilot AI',
    seoDescription:
      'Гайд по System Design для Middle и Senior разработчиков: горизонтальное масштабирование, стратегии кеширования Redis, шардирование БД, rate limiting.',
    intro:
      'В задачах System Design нет единственно верного ответа — интервьюер оценивает, как вы структурируете нечёткую задачу, находите узкие места с расчётами и взвешиваете компромиссы.',
    items: [
      {
        question: '1. В какой последовательности подходить к задаче System Design на интервью?',
        shortAnswer:
          'Вместо мгновенного рисования квадратов: 1) Функциональные и нефункциональные требования, 2) Расчёт нагрузки (RPS/Storage), 3) API и схема данных, 4) High-level дизайн, 5) Узкие места и масштабирование.',
        keyPoints: [
          'В первые 3 минуты уточните соотношение чтения/записи (read-heavy vs write-heavy) и требования к согласованности (strong vs eventual).',
          'Начинайте с простой рабочей архитектуры и добавляйте шардирование или микросервисы только при реальной необходимости.',
        ],
        pitfall: 'Сразу начинать с Kafka и Kubernetes, не уточнив требования (over-engineering).',
      },
      {
        question: '2. Когда выбирать Cache-Aside, Write-Through и Write-Back?',
        shortAnswer:
          'Cache-Aside (ленивая загрузка) — самый простой и отказоустойчивый вариант для большинства read-heavy систем; Write-Through — для строгой консистентности чтения, Write-Back — для экстремальной записи.',
        keyPoints: [
          'При Cache-Aside система продолжает работать через БД даже при падении кеша; при обновлении БД надёжнее делать `DELETE` (инвалидацию) ключа вместо перезаписи.',
          'Добавление случайного jitter к TTL популярных ключей защищает от одновременного массового cache miss.',
        ],
        pitfall: 'Использовать кеш как единственный источник правды (source of truth) без учёта потери данных.',
      },
      {
        question: '3. Когда масштабировать БД через Read Replica, а когда через Sharding?',
        shortAnswer:
          'Если узкое место — чтение, достаточно Read Replica (плюс индексы и кеш); Sharding нужен, когда один мастер не выдерживает IOPS на запись или объём диска.',
        keyPoints: [
          'До шардирования всегда оценивайте тюнинг индексов, connection pooling (PgBouncer), кеширование и партиционирование таблиц по дате.',
          'При выборе shard key обязательно упомяните проблему «горячих шардов» (celebrity problem) и ограничение cross-shard JOIN.',
        ],
        pitfall: 'Предлагать шардирование БД первым шагом для системы на 100 RPS.',
      },
      {
        question: '4. Как спроектировать API Rate Limiter (Token Bucket vs Sliding Window)?',
        shortAnswer:
          'Token Bucket допускает короткие всплески (burst) при сохранении средней скорости; Sliding Window Counter на Lua-скрипте Redis защищает от двойного всплеска на границе окна.',
        keyPoints: [
          'В распределённых API gateway счётчик должен обновляться атомарно в Redis через Lua-скрипт за один сетевой вызов.',
          'Возвращайте клиенту HTTP `429 Too Many Requests` с заголовками `Retry-After` и `X-RateLimit-Remaining`.',
        ],
        pitfall: 'Хранить лимиты в RAM одного сервера и забыть, что 5 контейнеров умножают лимит в 5 раз.',
      },
    ],
  },
  {
    slug: 'hr-behavioral-star-musahibe-suallari',
    trackSlug: 'hr',
    categoryLabel: 'HR · Behavioral · STAR',
    readingTime: '6 мин чтения',
    updatedAt: '2026-12-30',
    title: 'Самые частые вопросы на HR и Behavioral собеседованиях (метод STAR)',
    seoTitle: 'Вопросы и ответы HR и Behavioral (метод STAR) · InterviewPilot AI',
    seoDescription:
      'Вопросы HR и Behavioral для разработчиков и ИТ-специалистов: структура ответа по STAR, командные конфликты, разбор ошибок и карьерная мотивация.',
    intro:
      'Многие сильные технические кандидаты получают отказ именно на этапе Behavioral из-за расплывчатых или защитных ответов. Метод STAR помогает подавать опыт чётко и с конкретными фактами.',
    items: [
      {
        question: '1. Что такое метод STAR и как распределять время в ответе?',
        shortAnswer:
          'Situation (Ситуация — 15%), Task (Задача — 15%), Action (Ваши конкретные шаги — 50%) и Result (Измеримый результат и вывод — 20%).',
        keyPoints: [
          'Укладывайте историю в 2–2.5 минуты, чтобы оставить время для уточняющих вопросов интервьюера.',
          'С уважением к команде чётко обозначайте личный вклад («Я провёл диагностику...», «Я предложил...») вместо обезличенного «мы».',
        ],
        pitfall: 'Потратить 80% времени на предысторию проблемы и проскочить свои действия за одно предложение.',
      },
      {
        question: '2. Как отвечать на вопрос «Какая была ваша самая большая техническая ошибка или неудача?»',
        shortAnswer:
          'Выберите реальный инцидент, открыто возьмите ответственность, покажите, как устранили последствия и какой процесс или тест внедрили против повторения.',
        keyPoints: [
          'Интервьюер ищет не «безошибочных» людей, а инженеров, которые сохраняют хладнокровие при сбое и системно учатся.',
          'В результате приведите конкретное улучшение, например: «После этого я добавил автопроверку в CI, и за следующий год подобных инцидентов не было».',
        ],
        pitfall: 'Давать клише-ответы вроде «Я слишком большой перфекционист и много работаю».',
      },
      {
        question: '3. «Расскажите о ситуации, когда вы были не согласны с решением команды. Что вы сделали?»',
        shortAnswer:
          'Покажите, что аргументировали позицию данными или прототипом, выслушали коллег и после принятия итогового решения поддержали его по принципу «disagree and commit».',
        keyPoints: [
          'Привязывайте разногласия к объективным критериям — производительности, безопасности или срокам, — а не к личностям.',
          'Покажите, что успех продукта и доверие в команде важнее желания «оказаться правым».',
        ],
        pitfall: 'Критиковать бывшего руководителя или коллег («Они вообще ничего не понимали»).',
      },
    ],
  },
]
