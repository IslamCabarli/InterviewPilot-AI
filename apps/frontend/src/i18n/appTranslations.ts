import type { InterviewLanguage } from '../api/interview'
import type { VoiceGender } from '../lib/voicePreference'
import type { AppLocale } from './localeStore'

export interface AppTranslations {
  common: {
    loading: string
    skipToContent: string
    retry: string
    cancel: string
    delete: string
    back: string
    continue: string
    dashboard: string
    openSourceMit: string
    languageSelectorLabel: string
    language: string
    theme: string
    themeLight: string
    themeSystem: string
    themeDark: string
  }
  errorBoundary: {
    badge: string
    title: string
    description: string
    reload: string
    home: string
  }
  nav: {
    mainAriaLabel: string
    mobileAriaLabel: string
    newInterview: string
    dashboard: string
    dashboardMobile: string
    interview: string
    interviewMobile: string
    profile: string
    profileMobile: string
    billing: string
    billingMobile: string
    settings: string
    settingsMobile: string
    accountMenuLabel: string
    defaultUser: string
    logout: string
  }
  dashboard: {
    greeting: (firstName?: string) => string
    streakSubtitle: (streak: number) => string
    defaultSubtitle: string
    statsError: string
    statsAriaLabel: string
    todayPractice: string
    averageScore: string
    completed: string
    streak: string
    dayUnit: string
    emptyTitle: string
    emptyDescription: string
    emptyCta: string
    recentError: string
    badgesError: string
    level: (level: number) => string
    levelProgressAria: string
    levelLoadingAria: string
    achievements: string
    badgeUnlocked: string
    badgeLocked: string
    badges: Record<string, { label: string; description: string }>
    recentInterviews: string
    recentCount: (count: number) => string
    resumeTitle: string
    resumeAnswered: (count: number) => string
    resumeCta: string
    skillRadarTitle: string
    skillRadarEmptyTitle: string
    skillRadarEmptyDescription: string
    skillRadarAriaPrefix: string
    skillRadarSeriesName: string
    skillRadarFootnote: string
    skillLabels: Record<string, string>
    weeklyTitle: string
    weeklyLast7Days: string
    weeklyEmptyTitle: string
    weeklyEmptyDescription: string
    weeklyAria: (average: number) => string
    weeklyScoreName: string
  }
  interview: {
    checkingAria: string
    newInterview: string
    stepsAria: string
    stepCounter: (current: number, total: number) => string
    steps: {
      type: { label: string; title: string; description: string }
      difficulty: { label: string; title: string; description: string }
      start: { label: string; title: string; description: string }
    }
    types: Record<string, { label: string; description: string }>
    difficulties: Record<string, { label: string; description: string }>
    summaryType: string
    summaryDifficulty: string
    summaryLanguage: string
    summaryCv: string
    summaryCvTailored: string
    interviewLanguageLabel: string
    aiVoiceLabel: string
    aiVoiceAria: string
    voiceNames: Record<InterviewLanguage, Record<VoiceGender, string>>
    cvProOnly: string
    viewPlans: string
    cvTailorTitle: string
    cvTailorDescription: string
    cvMissingHint: string
    goToProfile: string
    planLimitTitle: string
    planLimitDescription: string
    startFallbackError: string
    startAiError: string
    preparingFirstQuestion: string
    startButton: string
    sessionTitle: (typeLabel: string) => string
    handsFreeAria: string
    handsFreeTitle: string
    handsFreeShort: string
    speechSpeedAria: string
    speechSpeedTitle: string
    aiVoiceToggleAria: string
    aiVoiceMuteTitle: string
    aiVoiceUnmuteTitle: string
    evaluating: string
    finishShort: string
    finishFull: string
    conversationAria: string
    answerModeAria: string
    modeText: string
    modeCode: string
    codeLanguageAria: string
    codeEditorAria: string
    codePlaceholder: string
    codeNoteAria: string
    codeNotePlaceholder: string
    sendCode: string
    listeningAuto: string
    listening: string
    answerAria: string
    transcribingPlaceholder: string
    textVoicePlaceholder: string
    textOnlyPlaceholder: string
    send: string
    codeShortcutHint: string
    textShortcutHint: string
    finishModalTitle: string
    finishModalNoAnswers: string
    finishModalDefault: string
    finishModalConfirm: string
    toastSendError: string
    toastResumeError: string
    toastCompleteError: string
    toastSpeechUnrecognized: string
    toastTranscribeError: string
    toastMicError: string
    chatInterviewer: string
    chatYou: string
    micStop: string
    micProcessing: string
    micSpeak: string
    avatarStates: Record<'idle' | 'speaking' | 'listening' | 'thinking', string>
  }
  report: {
    title: string
    downloadPdf: string
    overallResult: string
    verdictExcellent: string
    verdictGood: string
    verdictAverage: string
    verdictNeedsWork: string
    evaluationIncomplete: string
    evaluationIncompleteHint: string
    scoreBreakdown: string
    scoreLabels: Record<string, { label: string; max: number }>
    strongPoints: string
    weakPoints: string
    emptyPoints: string
    recommendedTopics: string
    questionAnalysis: string
    questionNumber: (n: number) => string
    yourAnswer: string
    feedback: string
    idealAnswer: string
    loadingAria: string
    missingText: string
    backToDashboard: string
    startNewInterview: string
    shareEyebrow: string
    shareActiveDescription: string
    shareInactiveDescription: string
    shareCreating: string
    shareCreateButton: string
    shareLinkAria: string
    shareCopied: string
    shareCopy: string
    shareLinkedIn: string
    shareX: string
    shareViewCertificate: string
    shareRevoke: string
    shareToastCreated: string
    shareToastCreateError: string
    shareToastRevoked: string
    shareToastRevokeError: string
    shareToastCopied: string
    shareToastCopyError: string
    shareXTextWithScore: (typeLabel: string, score: number) => string
    shareXTextNoScore: (typeLabel: string) => string
  }
  profile: {
    title: string
    description: string
    cvEyebrow: string
    cvActive: string
    cvIntro: string
    cvUploaded: string
    cvUploadedDate: (date: string) => string
    cvReadyFallback: string
    cvFileAria: string
    uploading: string
    replacePdf: string
    dragPdf: string
    dragPdfHint: string
    deleteModalTitle: string
    deleteModalBody: string
    toastUploaded: string
    toastUploadError: string
    toastDeleted: string
    toastDeleteError: string
    toastPdfOnly: string
    toastTooLarge: string
  }
  settings: {
    title: string
    description: string
    appearance: string
    languageRowTitle: string
    languageRowDescription: string
    themeRowTitle: string
    themeRowDescription: string
    voiceSection: string
    aiVoiceTitle: string
    aiVoiceDescription: string
    accountSection: string
    name: string
    email: string
    emailVerification: string
    emailVerifiedDesc: string
    emailUnverifiedDesc: string
    verifiedBadge: string
    resendVerification: string
    activeSessions: string
    activeSessionsDesc: string
    logoutAll: string
    deleteAccount: string
    deleteAccountDesc: string
    aboutSection: string
    aboutDesc: string
    deleteModalTitle: string
    deleteModalBody: string
    currentPassword: string
    confirmDelete: string
    toastVerificationError: string
    toastAccountDeleted: string
    toastAccountDeleteError: string
  }
  billing: {
    title: string
    description: string
    loadError: string
    currentPlan: string
    activeBadge: string
    cancelsAt: (date: string) => string
    renewsAt: (date: string, interval: 'monthly' | 'yearly') => string
    manageSubscription: string
    interviewsThisPeriod: string
    interviewsProgressAria: string
    quotaResetsAt: (date: string) => string
    upgradeEyebrow: string
    intervalAria: string
    monthly: string
    yearlySave: string
    perMonth: string
    perYear: string
    planLabels: { monthly: string; yearly: string }
    proFeatures: string[]
    buyViaWhatsApp: string
    whatsAppHint: (phone: string) => string
    whatsAppUpgradeGreeting: string
    whatsAppManageGreeting: string
    whatsAppPlanLabel: string
    whatsAppNameLabel: string
    whatsAppEmailLabel: string
    successTitle: string
    successDescription: string
    successStartInterview: string
    successViewBilling: string
    confirmingTitle: string
    confirmingSlow: string
    confirmingFast: string
  }
}

export const APP_TRANSLATIONS: Record<AppLocale, AppTranslations> = {
  az: {
    common: {
      loading: 'Yüklənir',
      skipToContent: 'Məzmuna keç',
      retry: 'Yenidən yoxla',
      cancel: 'Ləğv et',
      delete: 'Sil',
      back: 'Geri',
      continue: 'Davam et',
      dashboard: 'Dashboard',
      openSourceMit: 'Açıq mənbə · MIT',
      languageSelectorLabel: 'Dil seçimi',
      language: 'Dil',
      theme: 'Tema',
      themeLight: 'İşıqlı',
      themeSystem: 'Sistem',
      themeDark: 'Tünd',
    },
    errorBoundary: {
      badge: 'Xəta',
      title: 'Nəsə düzgün getmədi',
      description: 'Gözlənilməz xəta baş verdi. Səhifəni yeniləməyi sına, problem davam edərsə GitHub-da bildir.',
      reload: 'Səhifəni yenilə',
      home: 'Ana səhifə',
    },
    nav: {
      mainAriaLabel: 'Əsas naviqasiya',
      mobileAriaLabel: 'Mobil naviqasiya',
      newInterview: 'Yeni müsahibə',
      dashboard: 'Dashboard',
      dashboardMobile: 'Əsas',
      interview: 'Müsahibə',
      interviewMobile: 'Müsahibə',
      profile: 'Profil',
      profileMobile: 'Profil',
      billing: 'Billing',
      billingMobile: 'Plan',
      settings: 'Tənzimləmələr',
      settingsMobile: 'Ayarlar',
      accountMenuLabel: 'Hesab menyusu',
      defaultUser: 'İstifadəçi',
      logout: 'Çıxış',
    },
    dashboard: {
      greeting: (firstName) => (firstName ? `Salam, ${firstName}` : 'Salam'),
      streakSubtitle: (streak) => `${streak} gündür ardıcıl təcrübə edirsən. Belə davam et.`,
      defaultSubtitle: 'Bugünkü tərəqqinə nəzər sal.',
      statsError: 'Statistikanı yükləmək mümkün olmadı.',
      statsAriaLabel: 'Statistika',
      todayPractice: 'Bugünkü təcrübə',
      averageScore: 'Ortalama bal',
      completed: 'Tamamlanmış',
      streak: 'Seriya',
      dayUnit: 'gün',
      emptyTitle: 'Hələ müsahibə keçirməmisən',
      emptyDescription: 'İlk müsahibəni tamamla: statistikan, bal qrafikin və bacarıq xəritən burada görünəcək.',
      emptyCta: 'İlk müsahibəni başlat',
      recentError: 'Son müsahibələri yükləmək mümkün olmadı.',
      badgesError: 'Nailiyyətləri yükləmək mümkün olmadı.',
      level: (level) => `Səviyyə ${level}`,
      levelProgressAria: 'Növbəti səviyyəyə irəliləyiş',
      levelLoadingAria: 'Səviyyə yüklənir',
      achievements: 'Nailiyyətlər',
      badgeUnlocked: 'Qazanılıb',
      badgeLocked: 'Kilidli',
      badges: {
        first_interview: { label: 'İlk addım', description: 'İlk müsahibəni tamamla' },
        five_interviews: { label: 'Davamlılıq', description: '5 müsahibə tamamla' },
        twenty_interviews: { label: 'Sadiq namizəd', description: '20 müsahibə tamamla' },
        high_score: { label: 'Güclü nəticə', description: 'Bir müsahibədə 80+ bal al' },
        streak_3: { label: 'İsti başlanğıc', description: '3 gün ardıcıl təcrübə et' },
        streak_7: { label: 'Dəmir intizam', description: '7 gün ardıcıl təcrübə et' },
      },
      recentInterviews: 'Son müsahibələr',
      recentCount: (count) => `Son ${count}`,
      resumeTitle: 'Bitirilməmiş müsahibən var',
      resumeAnswered: (count) => `${count} cavab verilib`,
      resumeCta: 'Davam et',
      skillRadarTitle: 'Bacarıq xəritəsi',
      skillRadarEmptyTitle: 'Hələ bacarıq məlumatı yoxdur',
      skillRadarEmptyDescription: 'Müsahibə tamamlandıqdan sonra bacarıq xəritən burada yaranacaq.',
      skillRadarAriaPrefix: 'Bacarıq xəritəsi',
      skillRadarSeriesName: 'Səviyyə',
      skillRadarFootnote: 'Hər ox maksimal balın faizini göstərir.',
      skillLabels: {
        technical: 'Texniki',
        Texniki: 'Texniki',
        communication: 'Kommunikasiya',
        Kommunikasiya: 'Kommunikasiya',
        confidence: 'Özünəinam',
        Özünəinam: 'Özünəinam',
        problem_solving: 'Problem həlli',
        'Problem həlli': 'Problem həlli',
        best_practices: 'Best Practices',
        'Best Practices': 'Best Practices',
      },
      weeklyTitle: 'Həftəlik tərəqqi',
      weeklyLast7Days: 'Son 7 gün',
      weeklyEmptyTitle: 'Son 7 gündə müsahibə yoxdur',
      weeklyEmptyDescription: 'Bu həftə müsahibə keçdikcə balların burada görünəcək.',
      weeklyAria: (average) => `Son 7 gündə orta bal ${average} / 100`,
      weeklyScoreName: 'Bal',
    },
    interview: {
      checkingAria: 'Müsahibə yoxlanılır',
      newInterview: 'Yeni müsahibə',
      stepsAria: 'Addımlar',
      stepCounter: (current, total) => `Addım ${current} / ${total}`,
      steps: {
        type: {
          label: 'Növ',
          title: 'Müsahibə növünü seç',
          description: 'AI sualları seçdiyin sahəyə uyğun verəcək.',
        },
        difficulty: {
          label: 'Çətinlik',
          title: 'Çətinlik səviyyəsini seç',
          description: 'Hazırlıq səviyyənə uyğun olanı seç.',
        },
        start: {
          label: 'Başla',
          title: 'Hər şey hazırdır',
          description: 'Seçimlərini yoxla və müsahibəni başlat.',
        },
      },
      types: {
        backend: { label: 'Backend', description: 'API, verilənlər bazası, arxitektura' },
        frontend: { label: 'Frontend', description: 'React, TypeScript, istifadəçi interfeysi' },
        fullstack: { label: 'Full Stack', description: 'Frontend və backend birlikdə' },
        devops: { label: 'DevOps', description: 'Docker, CI/CD, serverlər' },
        'system-design': { label: 'System Design', description: 'Miqyaslanma və dizayn qərarları' },
        hr: { label: 'HR', description: 'Davranış və motivasiya sualları' },
      },
      difficulties: {
        easy: { label: 'Easy', description: 'Əsas anlayışlar. Yeni başlayanlar üçün.' },
        medium: { label: 'Medium', description: 'Orta səviyyəli suallar və praktik ssenarilər.' },
        hard: { label: 'Hard', description: 'Dərin texniki suallar və mürəkkəb problemlər.' },
        senior: { label: 'Senior', description: 'Arxitektura, trade-off-lar və liderlik.' },
      },
      summaryType: 'Növ',
      summaryDifficulty: 'Çətinlik',
      summaryLanguage: 'Dil',
      summaryCv: 'CV',
      summaryCvTailored: 'Suallar CV-yə uyğunlaşdırılır',
      interviewLanguageLabel: 'Müsahibə dili',
      aiVoiceLabel: 'AI səsi',
      aiVoiceAria: 'AI səsi seçimi',
      voiceNames: {
        az: { female: 'Qadın (Banu)', male: 'Kişi (Babək)' },
        en: { female: 'Qadın (Aria)', male: 'Kişi (Guy)' },
        ru: { female: 'Qadın (Ava)', male: 'Kişi (Andrew)' },
      },
      cvProOnly: 'Sualların CV-yə uyğunlaşdırılması Pro plana daxildir.',
      viewPlans: 'Planlara bax',
      cvTailorTitle: 'Sualları CV-mə uyğunlaşdır',
      cvTailorDescription: 'AI təcrübən və layihələrin əsasında suallar verəcək.',
      cvMissingHint: 'CV yükləsən, suallar təcrübənə uyğunlaşdırıla bilər.',
      goToProfile: 'Profilə keç',
      planLimitTitle: 'Bu dövr üçün müsahibə limitinə çatdın.',
      planLimitDescription: 'Daha çox müsahibə, səsli rejim və CV-yə uyğun suallar üçün Pro plana keç.',
      startFallbackError: 'Müsahibəni başlatmaq mümkün olmadı.',
      startAiError: 'AI servisi cavab vermir. Bir az sonra yenidən cəhd et.',
      preparingFirstQuestion: 'İnterviewer ilk sualı hazırlayır. Bu bir neçə saniyə çəkə bilər.',
      startButton: 'Müsahibəyə başla',
      sessionTitle: (typeLabel) => `${typeLabel} müsahibəsi`,
      handsFreeAria: 'Hands-free səsli rejim',
      handsFreeTitle: 'Hands-free: AI bitirən kimi mikrofon avtomatik dinləyir və göndərir',
      handsFreeShort: 'Avto',
      speechSpeedAria: 'Danışıq sürəti',
      speechSpeedTitle: 'AI danışıq sürətini dəyiş',
      aiVoiceToggleAria: 'AI səsi',
      aiVoiceMuteTitle: 'AI səsini söndür',
      aiVoiceUnmuteTitle: 'AI səsini aç',
      evaluating: 'Qiymətləndirilir...',
      finishShort: 'Bitir',
      finishFull: 'Müsahibəni bitir',
      conversationAria: 'Müsahibə söhbəti',
      answerModeAria: 'Cavab rejimi',
      modeText: 'Mətn',
      modeCode: 'Kod',
      codeLanguageAria: 'Proqramlaşdırma dili',
      codeEditorAria: 'Kod redaktoru',
      codePlaceholder: '// Kodunuzu bura yazın (Tab = 2 boşluq, Ctrl+Enter = göndər)...',
      codeNoteAria: 'Kod üçün qısa qeyd',
      codeNotePlaceholder: 'İstəyə bağlı qısa izah...',
      sendCode: 'Kodu göndər',
      listeningAuto: 'Dinləyir (Avto)',
      listening: 'Dinləyir',
      answerAria: 'Cavabın',
      transcribingPlaceholder: 'Mətnə çevrilir...',
      textVoicePlaceholder: 'Cavabını yaz və ya mikrofonla danış...',
      textOnlyPlaceholder: 'Cavabını yaz...',
      send: 'Göndər',
      codeShortcutHint: 'Tab boşluq artırır · Ctrl+Enter kodu göndərir',
      textShortcutHint: 'Enter göndərir · Shift+Enter yeni sətir',
      finishModalTitle: 'Müsahibəni bitirmək?',
      finishModalNoAnswers: 'Hələ heç bir suala cavab verməmisən, ona görə hesabat mənalı olmaya bilər.',
      finishModalDefault: 'AI cavablarını qiymətləndirib hesabat hazırlayacaq. Bu bir neçə saniyə çəkə bilər.',
      finishModalConfirm: 'Bitir və hesabat al',
      toastSendError: 'Cavab göndərilə bilmədi. Yenidən cəhd et.',
      toastResumeError: 'AI cavabını davam etdirmək mümkün olmadı. Səhifəni yeniləyin.',
      toastCompleteError: 'Müsahibəni bitirmək mümkün olmadı. Yenidən cəhd et.',
      toastSpeechUnrecognized: 'Səs tanınmadı. Yenidən cəhd et.',
      toastTranscribeError: 'Səs mətnə çevrilə bilmədi. Cavabı yaza bilərsən.',
      toastMicError: 'Mikrofona çıxış mümkün olmadı. Brauzer icazəsini yoxla.',
      chatInterviewer: 'İnterviewer',
      chatYou: 'Sən',
      micStop: 'Yazını dayandır',
      micProcessing: 'Mətnə çevrilir',
      micSpeak: 'Mikrofonla danış',
      avatarStates: {
        idle: 'Gözləyir',
        speaking: 'Danışır',
        listening: 'Dinləyir',
        thinking: 'Düşünür',
      },
    },
    report: {
      title: 'Müsahibə hesabatı',
      downloadPdf: 'PDF yüklə',
      overallResult: 'Ümumi nəticə',
      verdictExcellent: 'Əla nəticə',
      verdictGood: 'Yaxşı nəticə',
      verdictAverage: 'Orta nəticə',
      verdictNeedsWork: 'İnkişaf etməlisən',
      evaluationIncomplete: 'Qiymətləndirmə tamamlanmadı',
      evaluationIncompleteHint: 'AI bu müsahibə üçün bal hesablaya bilmədi. Yenidən müsahibə keçməyi sına.',
      scoreBreakdown: 'Bal bölgüsü',
      scoreLabels: {
        technical: { label: 'Texniki bilik', max: 25 },
        communication: { label: 'Kommunikasiya', max: 20 },
        confidence: { label: 'Özünəinam', max: 15 },
        problem_solving: { label: 'Problem həlli', max: 20 },
        best_practices: { label: 'Best practices', max: 20 },
      },
      strongPoints: 'Güclü tərəflər',
      weakPoints: 'İnkişaf nöqtələri',
      emptyPoints: 'Qeyd olunmayıb.',
      recommendedTopics: 'Öyrənməli mövzular',
      questionAnalysis: 'Sual-sual detallı təhlil',
      questionNumber: (n) => `Sual #${n}`,
      yourAnswer: 'Sənin cavabın',
      feedback: 'Təhlil',
      idealAnswer: 'İdeal cavab nümunəsi',
      loadingAria: 'Hesabat yüklənir',
      missingText: 'Hesabat tapılmadı.',
      backToDashboard: 'Dashboard-a qayıt',
      startNewInterview: 'Yeni müsahibə başlat',
      shareEyebrow: 'LinkedIn & Sertifikat Paylaşımı',
      shareActiveDescription:
        'Açıq sertifikat linkin aktivdir. LinkedIn-də paylaşdıqda balın və kateqoriya qrafikin olan rəsmi kart avtomatik göstərilir (cavabların və CV-n məxfi qalır).',
      shareInactiveDescription:
        'Nəticəni LinkedIn və ya CV-ndə paylaşmaq üçün dinamik nəticə kartı olan açıq sertifikat linki yarat (şəxsi cavab mətnlərin gizli saxlanılır).',
      shareCreating: 'Yaradılır...',
      shareCreateButton: 'Paylaşım linki yarat',
      shareLinkAria: 'Paylaşım linki',
      shareCopied: 'Kopyalandı',
      shareCopy: 'Kopyala',
      shareLinkedIn: 'LinkedIn-də paylaş',
      shareX: 'X-də paylaş',
      shareViewCertificate: 'Sertifikata bax',
      shareRevoke: 'Paylaşımı dayandır',
      shareToastCreated: 'Açıq paylaşım linki və LinkedIn kartı yaradıldı!',
      shareToastCreateError: 'Paylaşım linki yaradıla bilmədi.',
      shareToastRevoked: 'Açıq paylaşım linki deaktiv edildi.',
      shareToastRevokeError: 'Paylaşımı dayandırmaq mümkün olmadı.',
      shareToastCopied: 'Link kopyalandı!',
      shareToastCopyError: 'Linki kopyalamaq mümkün olmadı.',
      shareXTextWithScore: (typeLabel, score) =>
        `InterviewPilot AI ilə ${typeLabel} texniki müsahibəsində ${score}/100 bal topladım!`,
      shareXTextNoScore: (typeLabel) =>
        `InterviewPilot AI ilə ${typeLabel} texniki müsahibəsini tamamladım!`,
    },
    profile: {
      title: 'Profil',
      description: 'Hesab məlumatların və CV-n.',
      cvEyebrow: 'CV',
      cvActive: 'Aktiv',
      cvIntro: 'CV-ni yüklə, AI müsahibə sualları təcrübənə və layihələrinə uyğun olsun.',
      cvUploaded: 'CV yüklənib',
      cvUploadedDate: (date) => `Yükləmə tarixi: ${date}`,
      cvReadyFallback: 'Suallar CV-yə uyğunlaşdırıla bilər',
      cvFileAria: 'CV faylı (PDF)',
      uploading: 'Yüklənir...',
      replacePdf: 'Yeni PDF ilə əvəz et',
      dragPdf: 'PDF-i buraya sürüklə',
      dragPdfHint: 'və ya klikləyib seç · maksimum 5 MB',
      deleteModalTitle: 'CV-ni silmək?',
      deleteModalBody:
        'CV silinəcək və suallar artıq təcrübənə uyğunlaşdırılmayacaq. İstədiyin vaxt yenisini yükləyə bilərsən.',
      toastUploaded: 'CV yükləndi. Suallar indi təcrübənə uyğunlaşdırıla bilər.',
      toastUploadError: 'CV yüklənə bilmədi. Faylın PDF və 5 MB-dan kiçik olduğunu yoxla.',
      toastDeleted: 'CV silindi.',
      toastDeleteError: 'CV silinə bilmədi. Yenidən cəhd et.',
      toastPdfOnly: 'Yalnız PDF faylı yükləmək olar.',
      toastTooLarge: 'Fayl 5 MB-dan böyük ola bilməz.',
    },
    settings: {
      title: 'Tənzimləmələr',
      description: 'Görünüş, səs və hesab təhlükəsizliyi seçimlərini idarə et.',
      appearance: 'Görünüş',
      languageRowTitle: 'Dil',
      languageRowDescription: 'İnterfeys dilini seç (Azərbaycan, English, Русский).',
      themeRowTitle: 'Tema',
      themeRowDescription: 'İşıqlı, tünd və ya sistem seçiminə uyğun.',
      voiceSection: 'Səs',
      aiVoiceTitle: 'AI səsi',
      aiVoiceDescription: 'İnterviewer suallarını səslə oxusun.',
      accountSection: 'Hesab',
      name: 'Ad',
      email: 'Email',
      emailVerification: 'Email təsdiqi',
      emailVerifiedDesc: 'Email ünvanınız təsdiqlənib.',
      emailUnverifiedDesc: 'Hesab təhlükəsizliyi üçün emailinizi təsdiqləyin.',
      verifiedBadge: 'Təsdiqlənib',
      resendVerification: 'Təsdiq linki göndər',
      activeSessions: 'Aktiv sessiyalar',
      activeSessionsDesc: 'Bütün cihazlardan və API token-lərindən çıxış et.',
      logoutAll: 'Hamısından çıxış',
      deleteAccount: 'Hesabı sil',
      deleteAccountDesc: 'Hesabın, CV faylın və bütün müsahibə tarixçən daimi silinəcək.',
      aboutSection: 'Haqqında',
      aboutDesc: 'Açıq mənbə · MIT lisenziyası',
      deleteModalTitle: 'Hesabı daimi sil',
      deleteModalBody: 'Bu əməliyyat geri qaytarıla bilməz. Davam etmək üçün şifrəni daxil et.',
      currentPassword: 'Cari şifrə',
      confirmDelete: 'Bəli, hesabı sil',
      toastVerificationError: 'Təsdiq emaili göndərilə bilmədi.',
      toastAccountDeleted: 'Hesabınız silindi.',
      toastAccountDeleteError: 'Hesab silinə bilmədi.',
    },
    billing: {
      title: 'Abunəlik',
      description: 'Mövcud planınız, istifadə limitiniz və Pro keçid.',
      loadError: 'Abunəlik məlumatları yüklənə bilmədi. Zəhmət olmasa yenidən cəhd edin.',
      currentPlan: 'Mövcud plan',
      activeBadge: 'Aktiv',
      cancelsAt: (date) =>
        `Abunəliyiniz ${date} tarixində bitəcək. Həmin vaxta qədər Pro aktiv qalacaq.`,
      renewsAt: (date, interval) =>
        `Növbəti yenilənmə: ${date} (${interval === 'yearly' ? 'illik' : 'aylıq'} plan).`,
      manageSubscription: 'Abunəliyi idarə et',
      interviewsThisPeriod: 'Bu dövrdəki müsahibələr',
      interviewsProgressAria: 'Bu dövrdə istifadə olunan müsahibələr',
      quotaResetsAt: (date) => `Aylıq limit yenilənir: ${date}`,
      upgradeEyebrow: 'Pro plana keç',
      intervalAria: 'Ödəniş dövrü',
      monthly: 'Aylıq',
      yearlySave: 'İllik · 27% qənaət',
      perMonth: '/ay',
      perYear: '/il',
      planLabels: {
        monthly: 'Pro (Aylıq - $2.99/ay)',
        yearly: 'Pro (İllik - $25.99/il)',
      },
      proFeatures: [
        'Ayda 20 müsahibə',
        'Səsli müsahibələr (STT + TTS)',
        'CV-yə uyğunlaşdırılmış suallar',
        'Tam qiymətləndirmə hesabatları',
      ],
      buyViaWhatsApp: 'WhatsApp ilə Pro al',
      whatsAppHint: (phone) =>
        `Ödəniş və aktivləşdirmə WhatsApp (${phone}) üzərindən həyata keçirilir.`,
      whatsAppUpgradeGreeting: 'Salam! InterviewPilot AI Pro abunəliyi almaq istəyirəm.',
      whatsAppManageGreeting: 'Salam! InterviewPilot AI Pro abunəliyimlə bağlı müraciət edirəm.',
      whatsAppPlanLabel: 'Plan',
      whatsAppNameLabel: 'Ad',
      whatsAppEmailLabel: 'Email',
      successTitle: 'Artıq Pro planındasan',
      successDescription: 'Ödənişin təsdiqləndi. Bütün Pro imkanları aktivdir.',
      successStartInterview: 'Müsahibəyə başla',
      successViewBilling: 'Abunəliyə bax',
      confirmingTitle: 'Ödəniş təsdiqlənir…',
      confirmingSlow:
        'Bu adətən olduğundan bir az uzun çəkir. Səhifədən çıxa bilərsən: ödəniş təsdiqlənən kimi Pro avtomatik aktivləşəcək.',
      confirmingFast: 'Bu adətən bir neçə saniyə çəkir.',
    },
  },

  en: {
    common: {
      loading: 'Loading',
      skipToContent: 'Skip to content',
      retry: 'Try again',
      cancel: 'Cancel',
      delete: 'Delete',
      back: 'Back',
      continue: 'Continue',
      dashboard: 'Dashboard',
      openSourceMit: 'Open source · MIT',
      languageSelectorLabel: 'Language selector',
      language: 'Language',
      theme: 'Theme',
      themeLight: 'Light',
      themeSystem: 'System',
      themeDark: 'Dark',
    },
    errorBoundary: {
      badge: 'Error',
      title: 'Something went wrong',
      description: 'An unexpected error occurred. Try reloading the page, or report it on GitHub if it persists.',
      reload: 'Reload page',
      home: 'Home',
    },
    nav: {
      mainAriaLabel: 'Main navigation',
      mobileAriaLabel: 'Mobile navigation',
      newInterview: 'New interview',
      dashboard: 'Dashboard',
      dashboardMobile: 'Home',
      interview: 'Interview',
      interviewMobile: 'Interview',
      profile: 'Profile',
      profileMobile: 'Profile',
      billing: 'Billing',
      billingMobile: 'Plan',
      settings: 'Settings',
      settingsMobile: 'Settings',
      accountMenuLabel: 'Account menu',
      defaultUser: 'User',
      logout: 'Sign out',
    },
    dashboard: {
      greeting: (firstName) => (firstName ? `Welcome, ${firstName}` : 'Welcome'),
      streakSubtitle: (streak) => `${streak}-day practice streak. Keep it going!`,
      defaultSubtitle: "Here's an overview of your progress today.",
      statsError: 'Failed to load statistics.',
      statsAriaLabel: 'Statistics',
      todayPractice: "Today's practice",
      averageScore: 'Average score',
      completed: 'Completed',
      streak: 'Streak',
      dayUnit: 'days',
      emptyTitle: "You haven't taken an interview yet",
      emptyDescription: 'Complete your first mock interview to see your stats, score trend, and skill radar here.',
      emptyCta: 'Start first interview',
      recentError: 'Failed to load recent interviews.',
      badgesError: 'Failed to load achievements.',
      level: (level) => `Level ${level}`,
      levelProgressAria: 'Progress to next level',
      levelLoadingAria: 'Loading level',
      achievements: 'Achievements',
      badgeUnlocked: 'Unlocked',
      badgeLocked: 'Locked',
      badges: {
        first_interview: { label: 'First step', description: 'Complete your first interview' },
        five_interviews: { label: 'Consistency', description: 'Complete 5 interviews' },
        twenty_interviews: { label: 'Dedicated candidate', description: 'Complete 20 interviews' },
        high_score: { label: 'Strong result', description: 'Score 80+ in an interview' },
        streak_3: { label: 'Warm start', description: 'Practice 3 days in a row' },
        streak_7: { label: 'Iron discipline', description: 'Practice 7 days in a row' },
      },
      recentInterviews: 'Recent interviews',
      recentCount: (count) => `Last ${count}`,
      resumeTitle: 'You have an unfinished interview',
      resumeAnswered: (count) => `${count} answered`,
      resumeCta: 'Resume',
      skillRadarTitle: 'Skill radar',
      skillRadarEmptyTitle: 'No skill data yet',
      skillRadarEmptyDescription: 'Your skill radar will appear here once you complete an interview.',
      skillRadarAriaPrefix: 'Skill radar',
      skillRadarSeriesName: 'Level',
      skillRadarFootnote: 'Each axis shows percentage of maximum score.',
      skillLabels: {
        technical: 'Technical',
        Texniki: 'Technical',
        communication: 'Communication',
        Kommunikasiya: 'Communication',
        confidence: 'Confidence',
        Özünəinam: 'Confidence',
        problem_solving: 'Problem solving',
        'Problem həlli': 'Problem solving',
        best_practices: 'Best Practices',
        'Best Practices': 'Best Practices',
      },
      weeklyTitle: 'Weekly progress',
      weeklyLast7Days: 'Last 7 days',
      weeklyEmptyTitle: 'No interviews in the last 7 days',
      weeklyEmptyDescription: 'Your scores will appear here as you practice this week.',
      weeklyAria: (average) => `Last 7 days average score ${average} / 100`,
      weeklyScoreName: 'Score',
    },
    interview: {
      checkingAria: 'Checking active interview',
      newInterview: 'New interview',
      stepsAria: 'Steps',
      stepCounter: (current, total) => `Step ${current} / ${total}`,
      steps: {
        type: {
          label: 'Track',
          title: 'Choose interview track',
          description: 'The AI will tailor questions to your chosen discipline.',
        },
        difficulty: {
          label: 'Difficulty',
          title: 'Select difficulty level',
          description: 'Pick the level that matches your preparation.',
        },
        start: {
          label: 'Start',
          title: 'Everything is ready',
          description: 'Review your selections and start the interview.',
        },
      },
      types: {
        backend: { label: 'Backend', description: 'APIs, databases, architecture' },
        frontend: { label: 'Frontend', description: 'React, TypeScript, user interfaces' },
        fullstack: { label: 'Full Stack', description: 'Frontend and backend together' },
        devops: { label: 'DevOps', description: 'Docker, CI/CD, servers' },
        'system-design': { label: 'System Design', description: 'Scalability and design trade-offs' },
        hr: { label: 'HR', description: 'Behavioral and motivation questions' },
      },
      difficulties: {
        easy: { label: 'Easy', description: 'Core fundamentals. Great for beginners.' },
        medium: { label: 'Medium', description: 'Mid-level questions and practical scenarios.' },
        hard: { label: 'Hard', description: 'Deep technical questions and complex problems.' },
        senior: { label: 'Senior', description: 'Architecture, trade-offs, and leadership.' },
      },
      summaryType: 'Track',
      summaryDifficulty: 'Difficulty',
      summaryLanguage: 'Language',
      summaryCv: 'CV',
      summaryCvTailored: 'Questions tailored to your CV',
      interviewLanguageLabel: 'Interview language',
      aiVoiceLabel: 'AI voice',
      aiVoiceAria: 'AI voice selection',
      voiceNames: {
        az: { female: 'Female (Banu)', male: 'Male (Babek)' },
        en: { female: 'Female (Aria)', male: 'Male (Guy)' },
        ru: { female: 'Female (Ava)', male: 'Male (Andrew)' },
      },
      cvProOnly: 'CV-tailored questions are included in the Pro plan.',
      viewPlans: 'View plans',
      cvTailorTitle: 'Tailor questions to my CV',
      cvTailorDescription: 'The AI will ask questions based on your experience and projects.',
      cvMissingHint: 'Upload your CV to personalize questions to your experience.',
      goToProfile: 'Go to profile',
      planLimitTitle: 'You have reached your interview limit for this period.',
      planLimitDescription: 'Upgrade to Pro for more interviews, voice mode, and CV-tailored questions.',
      startFallbackError: 'Could not start the interview.',
      startAiError: 'AI service is not responding. Please try again shortly.',
      preparingFirstQuestion: 'The interviewer is preparing your first question. This may take a few seconds.',
      startButton: 'Start interview',
      sessionTitle: (typeLabel) => `${typeLabel} interview`,
      handsFreeAria: 'Hands-free voice mode',
      handsFreeTitle: 'Hands-free: automatically listens and submits after AI finishes speaking',
      handsFreeShort: 'Auto',
      speechSpeedAria: 'Speech speed',
      speechSpeedTitle: 'Change AI speech speed',
      aiVoiceToggleAria: 'AI voice',
      aiVoiceMuteTitle: 'Mute AI voice',
      aiVoiceUnmuteTitle: 'Unmute AI voice',
      evaluating: 'Evaluating...',
      finishShort: 'Finish',
      finishFull: 'Finish interview',
      conversationAria: 'Interview conversation',
      answerModeAria: 'Answer mode',
      modeText: 'Text',
      modeCode: 'Code',
      codeLanguageAria: 'Programming language',
      codeEditorAria: 'Code editor',
      codePlaceholder: '// Write your code here (Tab = 2 spaces, Ctrl+Enter = send)...',
      codeNoteAria: 'Short note for code',
      codeNotePlaceholder: 'Optional brief explanation...',
      sendCode: 'Send code',
      listeningAuto: 'Listening (Auto)',
      listening: 'Listening',
      answerAria: 'Your answer',
      transcribingPlaceholder: 'Transcribing...',
      textVoicePlaceholder: 'Type your answer or speak with the microphone...',
      textOnlyPlaceholder: 'Type your answer...',
      send: 'Send',
      codeShortcutHint: 'Tab inserts spaces · Ctrl+Enter sends code',
      textShortcutHint: 'Enter sends · Shift+Enter adds a new line',
      finishModalTitle: 'Finish interview?',
      finishModalNoAnswers: "You haven't answered any questions yet, so the report may not be meaningful.",
      finishModalDefault: 'The AI will evaluate your answers and generate a report. This may take a few seconds.',
      finishModalConfirm: 'Finish & get report',
      toastSendError: 'Could not send your answer. Please try again.',
      toastResumeError: 'Could not resume AI response. Please refresh the page.',
      toastCompleteError: 'Could not finish the interview. Please try again.',
      toastSpeechUnrecognized: 'Speech not recognized. Please try again.',
      toastTranscribeError: 'Could not transcribe audio. You can type your answer instead.',
      toastMicError: 'Microphone access failed. Check browser permissions.',
      chatInterviewer: 'Interviewer',
      chatYou: 'You',
      micStop: 'Stop recording',
      micProcessing: 'Transcribing',
      micSpeak: 'Speak with microphone',
      avatarStates: {
        idle: 'Idle',
        speaking: 'Speaking',
        listening: 'Listening',
        thinking: 'Thinking',
      },
    },
    report: {
      title: 'Interview report',
      downloadPdf: 'Download PDF',
      overallResult: 'Overall result',
      verdictExcellent: 'Excellent result',
      verdictGood: 'Good result',
      verdictAverage: 'Average result',
      verdictNeedsWork: 'Needs improvement',
      evaluationIncomplete: 'Evaluation incomplete',
      evaluationIncompleteHint: 'The AI could not calculate a score for this interview. Try running another session.',
      scoreBreakdown: 'Score breakdown',
      scoreLabels: {
        technical: { label: 'Technical depth', max: 25 },
        communication: { label: 'Communication', max: 20 },
        confidence: { label: 'Confidence', max: 15 },
        problem_solving: { label: 'Problem solving', max: 20 },
        best_practices: { label: 'Best practices', max: 20 },
      },
      strongPoints: 'Strengths',
      weakPoints: 'Areas to improve',
      emptyPoints: 'None noted.',
      recommendedTopics: 'Recommended topics',
      questionAnalysis: 'Question-by-question breakdown',
      questionNumber: (n) => `Question #${n}`,
      yourAnswer: 'Your answer',
      feedback: 'Feedback',
      idealAnswer: 'Ideal model answer',
      loadingAria: 'Loading report',
      missingText: 'Report not found.',
      backToDashboard: 'Back to Dashboard',
      startNewInterview: 'Start new interview',
      shareEyebrow: 'LinkedIn & Certificate Sharing',
      shareActiveDescription:
        'Your public certificate link is active. Sharing on LinkedIn automatically renders an official score card with your breakdown (your answers and CV stay private).',
      shareInactiveDescription:
        'Create a public certificate link with a dynamic score card to share on LinkedIn or your CV (your personal answers stay private).',
      shareCreating: 'Creating...',
      shareCreateButton: 'Create share link',
      shareLinkAria: 'Share link',
      shareCopied: 'Copied',
      shareCopy: 'Copy',
      shareLinkedIn: 'Share on LinkedIn',
      shareX: 'Share on X',
      shareViewCertificate: 'View certificate',
      shareRevoke: 'Stop sharing',
      shareToastCreated: 'Public share link and LinkedIn card created!',
      shareToastCreateError: 'Could not create share link.',
      shareToastRevoked: 'Public share link deactivated.',
      shareToastRevokeError: 'Could not revoke sharing.',
      shareToastCopied: 'Link copied!',
      shareToastCopyError: 'Could not copy link.',
      shareXTextWithScore: (typeLabel, score) =>
        `I scored ${score}/100 on my ${typeLabel} technical mock interview with InterviewPilot AI!`,
      shareXTextNoScore: (typeLabel) =>
        `I completed a ${typeLabel} technical mock interview with InterviewPilot AI!`,
    },
    profile: {
      title: 'Profile',
      description: 'Your account details and CV.',
      cvEyebrow: 'CV',
      cvActive: 'Active',
      cvIntro: 'Upload your CV so the AI tailors interview questions to your experience and projects.',
      cvUploaded: 'CV uploaded',
      cvUploadedDate: (date) => `Uploaded on: ${date}`,
      cvReadyFallback: 'Questions can be tailored to your CV',
      cvFileAria: 'CV file (PDF)',
      uploading: 'Uploading...',
      replacePdf: 'Replace with a new PDF',
      dragPdf: 'Drag & drop PDF here',
      dragPdfHint: 'or click to browse · max 5 MB',
      deleteModalTitle: 'Delete CV?',
      deleteModalBody:
        'Your CV will be removed and questions will no longer be tailored to your experience. You can upload a new one anytime.',
      toastUploaded: 'CV uploaded. Questions can now be tailored to your experience.',
      toastUploadError: 'Could not upload CV. Make sure the file is a PDF under 5 MB.',
      toastDeleted: 'CV deleted.',
      toastDeleteError: 'Could not delete CV. Please try again.',
      toastPdfOnly: 'Only PDF files are allowed.',
      toastTooLarge: 'File cannot exceed 5 MB.',
    },
    settings: {
      title: 'Settings',
      description: 'Manage appearance, voice, and account security preferences.',
      appearance: 'Appearance',
      languageRowTitle: 'Language',
      languageRowDescription: 'Choose interface language (Azərbaycan, English, Русский).',
      themeRowTitle: 'Theme',
      themeRowDescription: 'Match light, dark, or system preference.',
      voiceSection: 'Voice',
      aiVoiceTitle: 'AI voice',
      aiVoiceDescription: 'Read interviewer questions aloud.',
      accountSection: 'Account',
      name: 'Name',
      email: 'Email',
      emailVerification: 'Email verification',
      emailVerifiedDesc: 'Your email address is verified.',
      emailUnverifiedDesc: 'Verify your email for account security.',
      verifiedBadge: 'Verified',
      resendVerification: 'Send verification link',
      activeSessions: 'Active sessions',
      activeSessionsDesc: 'Sign out from all devices and revoke API tokens.',
      logoutAll: 'Sign out everywhere',
      deleteAccount: 'Delete account',
      deleteAccountDesc: 'Your account, CV file, and all interview history will be permanently deleted.',
      aboutSection: 'About',
      aboutDesc: 'Open source · MIT license',
      deleteModalTitle: 'Permanently delete account',
      deleteModalBody: 'This action cannot be undone. Enter your password to confirm.',
      currentPassword: 'Current password',
      confirmDelete: 'Yes, delete account',
      toastVerificationError: 'Could not send verification email.',
      toastAccountDeleted: 'Your account has been deleted.',
      toastAccountDeleteError: 'Could not delete account.',
    },
    billing: {
      title: 'Subscription',
      description: 'Your current plan, usage limits, and Pro upgrade.',
      loadError: 'Could not load subscription details. Please try again.',
      currentPlan: 'Current plan',
      activeBadge: 'Active',
      cancelsAt: (date) =>
        `Your subscription will end on ${date}. Pro access remains active until then.`,
      renewsAt: (date, interval) =>
        `Next renewal: ${date} (${interval === 'yearly' ? 'yearly' : 'monthly'} plan).`,
      manageSubscription: 'Manage subscription',
      interviewsThisPeriod: 'Interviews this period',
      interviewsProgressAria: 'Interviews used this period',
      quotaResetsAt: (date) => `Monthly quota resets on ${date}`,
      upgradeEyebrow: 'Upgrade to Pro',
      intervalAria: 'Billing interval',
      monthly: 'Monthly',
      yearlySave: 'Yearly · Save 27%',
      perMonth: '/mo',
      perYear: '/yr',
      planLabels: {
        monthly: 'Pro (Monthly - $2.99/mo)',
        yearly: 'Pro (Yearly - $25.99/yr)',
      },
      proFeatures: [
        '20 interviews per month',
        'Voice interviews (STT + TTS)',
        'CV-tailored questions',
        'Full evaluation reports',
      ],
      buyViaWhatsApp: 'Get Pro via WhatsApp',
      whatsAppHint: (phone) =>
        `Payment and activation are handled via WhatsApp (${phone}).`,
      whatsAppUpgradeGreeting: 'Hello! I would like to subscribe to InterviewPilot AI Pro.',
      whatsAppManageGreeting: 'Hello! I am reaching out regarding my InterviewPilot AI Pro subscription.',
      whatsAppPlanLabel: 'Plan',
      whatsAppNameLabel: 'Name',
      whatsAppEmailLabel: 'Email',
      successTitle: 'You are now on Pro',
      successDescription: 'Your payment went through. All Pro features are unlocked.',
      successStartInterview: 'Start an interview',
      successViewBilling: 'View billing',
      confirmingTitle: 'Confirming your payment…',
      confirmingSlow:
        'This is taking longer than usual. You can leave this page: Pro unlocks automatically as soon as the payment is confirmed.',
      confirmingFast: 'This usually takes a few seconds.',
    },
  },

  ru: {
    common: {
      loading: 'Загрузка',
      skipToContent: 'Перейти к содержанию',
      retry: 'Повторить',
      cancel: 'Отмена',
      delete: 'Удалить',
      back: 'Назад',
      continue: 'Продолжить',
      dashboard: 'Панель',
      openSourceMit: 'Открытый код · MIT',
      languageSelectorLabel: 'Выбор языка',
      language: 'Язык',
      theme: 'Тема',
      themeLight: 'Светлая',
      themeSystem: 'Системная',
      themeDark: 'Тёмная',
    },
    errorBoundary: {
      badge: 'Ошибка',
      title: 'Что-то пошло не так',
      description: 'Произошла непредвиденная ошибка. Попробуйте обновить страницу или сообщите о проблеме на GitHub.',
      reload: 'Обновить страницу',
      home: 'На главную',
    },
    nav: {
      mainAriaLabel: 'Основная навигация',
      mobileAriaLabel: 'Мобильная навигация',
      newInterview: 'Новое интервью',
      dashboard: 'Панель',
      dashboardMobile: 'Главная',
      interview: 'Интервью',
      interviewMobile: 'Интервью',
      profile: 'Профиль',
      profileMobile: 'Профиль',
      billing: 'Подписка',
      billingMobile: 'Тариф',
      settings: 'Настройки',
      settingsMobile: 'Настройки',
      accountMenuLabel: 'Меню аккаунта',
      defaultUser: 'Пользователь',
      logout: 'Выйти',
    },
    dashboard: {
      greeting: (firstName) => (firstName ? `Привет, ${firstName}` : 'Привет'),
      streakSubtitle: (streak) => `Серия практики: ${streak} дн. подряд. Так держать!`,
      defaultSubtitle: 'Взгляните на ваш прогресс за сегодня.',
      statsError: 'Не удалось загрузить статистику.',
      statsAriaLabel: 'Статистика',
      todayPractice: 'Практика сегодня',
      averageScore: 'Средний балл',
      completed: 'Завершено',
      streak: 'Серия',
      dayUnit: 'дн.',
      emptyTitle: 'Вы ещё не проходили интервью',
      emptyDescription: 'Завершите первое собеседование — здесь появятся статистика, график баллов и радар навыков.',
      emptyCta: 'Начать первое интервью',
      recentError: 'Не удалось загрузить последние интервью.',
      badgesError: 'Не удалось загрузить достижения.',
      level: (level) => `Уровень ${level}`,
      levelProgressAria: 'Прогресс до следующего уровня',
      levelLoadingAria: 'Загрузка уровня',
      achievements: 'Достижения',
      badgeUnlocked: 'Получено',
      badgeLocked: 'Заблокировано',
      badges: {
        first_interview: { label: 'Первый шаг', description: 'Завершите первое интервью' },
        five_interviews: { label: 'Регулярность', description: 'Завершите 5 интервью' },
        twenty_interviews: { label: 'Упорный кандидат', description: 'Завершите 20 интервью' },
        high_score: { label: 'Сильный результат', description: 'Наберите 80+ баллов за интервью' },
        streak_3: { label: 'Хороший старт', description: 'Занимайтесь 3 дня подряд' },
        streak_7: { label: 'Железная дисциплина', description: 'Занимайтесь 7 дней подряд' },
      },
      recentInterviews: 'Последние интервью',
      recentCount: (count) => `Последние ${count}`,
      resumeTitle: 'У вас есть незавершённое интервью',
      resumeAnswered: (count) => `Ответов: ${count}`,
      resumeCta: 'Продолжить',
      skillRadarTitle: 'Радар навыков',
      skillRadarEmptyTitle: 'Данных о навыках пока нет',
      skillRadarEmptyDescription: 'Радар навыков появится здесь после завершения собеседования.',
      skillRadarAriaPrefix: 'Радар навыков',
      skillRadarSeriesName: 'Уровень',
      skillRadarFootnote: 'Каждая ось показывает процент от максимального балла.',
      skillLabels: {
        technical: 'Технические',
        Texniki: 'Технические',
        communication: 'Коммуникация',
        Kommunikasiya: 'Коммуникация',
        confidence: 'Уверенность',
        Özünəinam: 'Уверенность',
        problem_solving: 'Решение задач',
        'Problem həlli': 'Решение задач',
        best_practices: 'Best Practices',
        'Best Practices': 'Best Practices',
      },
      weeklyTitle: 'Прогресс за неделю',
      weeklyLast7Days: 'Последние 7 дней',
      weeklyEmptyTitle: 'Нет интервью за последние 7 дней',
      weeklyEmptyDescription: 'Ваши баллы появятся здесь по мере прохождения интервью на этой неделе.',
      weeklyAria: (average) => `Средний балл за последние 7 дней: ${average} / 100`,
      weeklyScoreName: 'Балл',
    },
    interview: {
      checkingAria: 'Проверка активного интервью',
      newInterview: 'Новое интервью',
      stepsAria: 'Шаги',
      stepCounter: (current, total) => `Шаг ${current} / ${total}`,
      steps: {
        type: {
          label: 'Направление',
          title: 'Выберите направление интервью',
          description: 'ИИ подберёт вопросы в соответствии с выбранной специализацией.',
        },
        difficulty: {
          label: 'Сложность',
          title: 'Выберите уровень сложности',
          description: 'Выберите уровень, соответствующий вашей подготовке.',
        },
        start: {
          label: 'Старт',
          title: 'Всё готово',
          description: 'Проверьте параметры и начните собеседование.',
        },
      },
      types: {
        backend: { label: 'Backend', description: 'API, базы данных, архитектура' },
        frontend: { label: 'Frontend', description: 'React, TypeScript, интерфейсы' },
        fullstack: { label: 'Full Stack', description: 'Frontend и backend вместе' },
        devops: { label: 'DevOps', description: 'Docker, CI/CD, серверы' },
        'system-design': { label: 'System Design', description: 'Масштабирование и архитектура' },
        hr: { label: 'HR', description: 'Поведенческие и мотивационные вопросы' },
      },
      difficulties: {
        easy: { label: 'Easy', description: 'Базовые концепции. Для начинающих.' },
        medium: { label: 'Medium', description: 'Вопросы среднего уровня и практические кейсы.' },
        hard: { label: 'Hard', description: 'Глубокие технические вопросы и сложные задачи.' },
        senior: { label: 'Senior', description: 'Архитектура, компромиссы и лидерство.' },
      },
      summaryType: 'Направление',
      summaryDifficulty: 'Сложность',
      summaryLanguage: 'Язык',
      summaryCv: 'Резюме',
      summaryCvTailored: 'Вопросы адаптируются под резюме',
      interviewLanguageLabel: 'Язык интервью',
      aiVoiceLabel: 'Голос ИИ',
      aiVoiceAria: 'Выбор голоса ИИ',
      voiceNames: {
        az: { female: 'Женский (Banu)', male: 'Мужской (Babek)' },
        en: { female: 'Женский (Aria)', male: 'Мужской (Guy)' },
        ru: { female: 'Женский (Ava)', male: 'Мужской (Andrew)' },
      },
      cvProOnly: 'Адаптация вопросов под CV доступна в тарифе Pro.',
      viewPlans: 'Посмотреть тарифы',
      cvTailorTitle: 'Адаптировать вопросы под моё CV',
      cvTailorDescription: 'ИИ будет задавать вопросы на основе вашего опыта и проектов.',
      cvMissingHint: 'Загрузите CV, чтобы вопросы подстраивались под ваш опыт.',
      goToProfile: 'Перейти в профиль',
      planLimitTitle: 'Вы достигли лимита интервью на этот период.',
      planLimitDescription: 'Перейдите на Pro, чтобы получить больше интервью, голосовой режим и вопросы по CV.',
      startFallbackError: 'Не удалось начать интервью.',
      startAiError: 'Сервис ИИ не отвечает. Попробуйте чуть позже.',
      preparingFirstQuestion: 'Интервьюер готовит первый вопрос. Это может занять несколько секунд.',
      startButton: 'Начать интервью',
      sessionTitle: (typeLabel) => `${typeLabel}-интервью`,
      handsFreeAria: 'Голосовой режим Hands-free',
      handsFreeTitle: 'Hands-free: микрофон включается автоматически после ответа ИИ и сам отправляет речь',
      handsFreeShort: 'Авто',
      speechSpeedAria: 'Скорость речи',
      speechSpeedTitle: 'Изменить скорость речи ИИ',
      aiVoiceToggleAria: 'Голос ИИ',
      aiVoiceMuteTitle: 'Выключить голос ИИ',
      aiVoiceUnmuteTitle: 'Включить голос ИИ',
      evaluating: 'Оцениваем...',
      finishShort: 'Завершить',
      finishFull: 'Завершить интервью',
      conversationAria: 'Диалог интервью',
      answerModeAria: 'Режим ответа',
      modeText: 'Текст',
      modeCode: 'Код',
      codeLanguageAria: 'Язык программирования',
      codeEditorAria: 'Редактор кода',
      codePlaceholder: '// Напишите код здесь (Tab = 2 пробела, Ctrl+Enter = отправить)...',
      codeNoteAria: 'Короткий комментарий к коду',
      codeNotePlaceholder: 'Необязательное краткое пояснение...',
      sendCode: 'Отправить код',
      listeningAuto: 'Слушает (Авто)',
      listening: 'Слушает',
      answerAria: 'Ваш ответ',
      transcribingPlaceholder: 'Распознавание речи...',
      textVoicePlaceholder: 'Напишите ответ или ответьте голосом...',
      textOnlyPlaceholder: 'Напишите ваш ответ...',
      send: 'Отправить',
      codeShortcutHint: 'Tab добавляет отступ · Ctrl+Enter отправляет код',
      textShortcutHint: 'Enter отправляет · Shift+Enter новая строка',
      finishModalTitle: 'Завершить интервью?',
      finishModalNoAnswers: 'Вы ещё не ответили ни на один вопрос, поэтому отчёт может быть неполным.',
      finishModalDefault: 'ИИ оценит ваши ответы и подготовит отчёт. Это может занять несколько секунд.',
      finishModalConfirm: 'Завершить и получить отчёт',
      toastSendError: 'Не удалось отправить ответ. Попробуйте ещё раз.',
      toastResumeError: 'Не удалось продолжить ответ ИИ. Обновите страницу.',
      toastCompleteError: 'Не удалось завершить интервью. Попробуйте ещё раз.',
      toastSpeechUnrecognized: 'Речь не распознана. Попробуйте ещё раз.',
      toastTranscribeError: 'Не удалось распознать аудио. Вы можете ввести ответ текстом.',
      toastMicError: 'Нет доступа к микрофону. Проверьте разрешения браузера.',
      chatInterviewer: 'Интервьюер',
      chatYou: 'Вы',
      micStop: 'Остановить запись',
      micProcessing: 'Распознавание',
      micSpeak: 'Ответить голосом',
      avatarStates: {
        idle: 'Ожидает',
        speaking: 'Говорит',
        listening: 'Слушает',
        thinking: 'Думает',
      },
    },
    report: {
      title: 'Отчёт по интервью',
      downloadPdf: 'Скачать PDF',
      overallResult: 'Общий результат',
      verdictExcellent: 'Отличный результат',
      verdictGood: 'Хороший результат',
      verdictAverage: 'Средний результат',
      verdictNeedsWork: 'Есть над чем поработать',
      evaluationIncomplete: 'Оценка не завершена',
      evaluationIncompleteHint: 'ИИ не смог рассчитать балл для этого интервью. Попробуйте пройти новое.',
      scoreBreakdown: 'Разбивка по критериям',
      scoreLabels: {
        technical: { label: 'Технические знания', max: 25 },
        communication: { label: 'Коммуникация', max: 20 },
        confidence: { label: 'Уверенность', max: 15 },
        problem_solving: { label: 'Решение задач', max: 20 },
        best_practices: { label: 'Best practices', max: 20 },
      },
      strongPoints: 'Сильные стороны',
      weakPoints: 'Точки роста',
      emptyPoints: 'Не указано.',
      recommendedTopics: 'Рекомендуемые темы',
      questionAnalysis: 'Подробный разбор по вопросам',
      questionNumber: (n) => `Вопрос #${n}`,
      yourAnswer: 'Ваш ответ',
      feedback: 'Разбор',
      idealAnswer: 'Пример идеального ответа',
      loadingAria: 'Загрузка отчёта',
      missingText: 'Отчёт не найден.',
      backToDashboard: 'Вернуться на панель',
      startNewInterview: 'Начать новое интервью',
      shareEyebrow: 'LinkedIn и сертификат',
      shareActiveDescription:
        'Публичная ссылка на сертификат активна. При публикации в LinkedIn автоматически отображается официальная карточка с баллами (ваши ответы и CV остаются приватными).',
      shareInactiveDescription:
        'Создайте публичную ссылку с динамической карточкой результата для LinkedIn или резюме (тексты ваших ответов останутся скрыты).',
      shareCreating: 'Создание...',
      shareCreateButton: 'Создать ссылку',
      shareLinkAria: 'Ссылка для публикации',
      shareCopied: 'Скопировано',
      shareCopy: 'Копировать',
      shareLinkedIn: 'Поделиться в LinkedIn',
      shareX: 'Поделиться в X',
      shareViewCertificate: 'Открыть сертификат',
      shareRevoke: 'Отключить доступ',
      shareToastCreated: 'Публичная ссылка и карточка LinkedIn созданы!',
      shareToastCreateError: 'Не удалось создать ссылку.',
      shareToastRevoked: 'Публичная ссылка отключена.',
      shareToastRevokeError: 'Не удалось отключить доступ.',
      shareToastCopied: 'Ссылка скопирована!',
      shareToastCopyError: 'Не удалось скопировать ссылку.',
      shareXTextWithScore: (typeLabel, score) =>
        `Я набрал(а) ${score}/100 на техническом собеседовании по ${typeLabel} в InterviewPilot AI!`,
      shareXTextNoScore: (typeLabel) =>
        `Я прошёл(ла) техническое собеседование по ${typeLabel} в InterviewPilot AI!`,
    },
    profile: {
      title: 'Профиль',
      description: 'Данные аккаунта и ваше резюме (CV).',
      cvEyebrow: 'CV',
      cvActive: 'Активно',
      cvIntro: 'Загрузите резюме, чтобы ИИ подбирал вопросы интервью под ваш опыт и проекты.',
      cvUploaded: 'Резюме загружено',
      cvUploadedDate: (date) => `Дата загрузки: ${date}`,
      cvReadyFallback: 'Вопросы можно адаптировать под резюме',
      cvFileAria: 'Файл резюме (PDF)',
      uploading: 'Загрузка...',
      replacePdf: 'Заменить новым PDF',
      dragPdf: 'Перетащите PDF сюда',
      dragPdfHint: 'или нажмите для выбора · максимум 5 МБ',
      deleteModalTitle: 'Удалить резюме?',
      deleteModalBody:
        'Резюме будет удалено, и вопросы больше не будут адаптироваться под ваш опыт. Вы можете загрузить новое в любой момент.',
      toastUploaded: 'Резюме загружено. Теперь вопросы можно адаптировать под ваш опыт.',
      toastUploadError: 'Не удалось загрузить CV. Убедитесь, что файл в формате PDF и меньше 5 МБ.',
      toastDeleted: 'Резюме удалено.',
      toastDeleteError: 'Не удалось удалить CV. Попробуйте ещё раз.',
      toastPdfOnly: 'Допускаются только файлы PDF.',
      toastTooLarge: 'Размер файла не может превышать 5 МБ.',
    },
    settings: {
      title: 'Настройки',
      description: 'Управляйте внешним видом, голосом и безопасностью аккаунта.',
      appearance: 'Внешний вид',
      languageRowTitle: 'Язык',
      languageRowDescription: 'Выберите язык интерфейса (Azərbaycan, English, Русский).',
      themeRowTitle: 'Тема',
      themeRowDescription: 'Светлая, тёмная или как в системе.',
      voiceSection: 'Голос',
      aiVoiceTitle: 'Голос ИИ',
      aiVoiceDescription: 'Озвучивать вопросы интервьюера.',
      accountSection: 'Аккаунт',
      name: 'Имя',
      email: 'Email',
      emailVerification: 'Подтверждение email',
      emailVerifiedDesc: 'Ваш email подтверждён.',
      emailUnverifiedDesc: 'Подтвердите email для безопасности аккаунта.',
      verifiedBadge: 'Подтверждён',
      resendVerification: 'Отправить ссылку',
      activeSessions: 'Активные сессии',
      activeSessionsDesc: 'Выйти на всех устройствах и отозвать API-токены.',
      logoutAll: 'Выйти везде',
      deleteAccount: 'Удалить аккаунт',
      deleteAccountDesc: 'Аккаунт, файл CV и вся история интервью будут удалены безвозвратно.',
      aboutSection: 'О приложении',
      aboutDesc: 'Открытый код · лицензия MIT',
      deleteModalTitle: 'Удалить аккаунт навсегда',
      deleteModalBody: 'Это действие необратимо. Введите текущий пароль для подтверждения.',
      currentPassword: 'Текущий пароль',
      confirmDelete: 'Да, удалить аккаунт',
      toastVerificationError: 'Не удалось отправить письмо подтверждения.',
      toastAccountDeleted: 'Ваш аккаунт удалён.',
      toastAccountDeleteError: 'Не удалось удалить аккаунт.',
    },
    billing: {
      title: 'Подписка',
      description: 'Ваш текущий тариф, лимиты и переход на Pro.',
      loadError: 'Не удалось загрузить данные подписки. Попробуйте ещё раз.',
      currentPlan: 'Текущий тариф',
      activeBadge: 'Активен',
      cancelsAt: (date) =>
        `Подписка завершится ${date}. До этой даты Pro останется активным.`,
      renewsAt: (date, interval) =>
        `Следующее продление: ${date} (${interval === 'yearly' ? 'годовой' : 'месячный'} тариф).`,
      manageSubscription: 'Управлять подпиской',
      interviewsThisPeriod: 'Интервью за этот период',
      interviewsProgressAria: 'Использовано интервью за период',
      quotaResetsAt: (date) => `Месячный лимит обновится: ${date}`,
      upgradeEyebrow: 'Перейти на Pro',
      intervalAria: 'Период оплаты',
      monthly: 'Месяц',
      yearlySave: 'Год · скидка 27%',
      perMonth: '/мес',
      perYear: '/год',
      planLabels: {
        monthly: 'Pro (Месячный - $2.99/мес)',
        yearly: 'Pro (Годовой - $25.99/год)',
      },
      proFeatures: [
        '20 интервью в месяц',
        'Голосовые интервью (STT + TTS)',
        'Вопросы на основе вашего CV',
        'Полные отчёты с оценкой',
      ],
      buyViaWhatsApp: 'Оформить Pro через WhatsApp',
      whatsAppHint: (phone) =>
        `Оплата и активация выполняются через WhatsApp (${phone}).`,
      whatsAppUpgradeGreeting: 'Здравствуйте! Хочу оформить подписку InterviewPilot AI Pro.',
      whatsAppManageGreeting: 'Здравствуйте! Обращаюсь по поводу моей подписки InterviewPilot AI Pro.',
      whatsAppPlanLabel: 'Тариф',
      whatsAppNameLabel: 'Имя',
      whatsAppEmailLabel: 'Email',
      successTitle: 'Теперь у вас тариф Pro',
      successDescription: 'Оплата прошла успешно. Все возможности Pro разблокированы.',
      successStartInterview: 'Начать интервью',
      successViewBilling: 'Открыть подписку',
      confirmingTitle: 'Подтверждаем оплату…',
      confirmingSlow:
        'Это занимает немного больше времени, чем обычно. Вы можете закрыть страницу: Pro активируется автоматически сразу после подтверждения оплаты.',
      confirmingFast: 'Обычно это занимает несколько секунд.',
    },
  },
}
