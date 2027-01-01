import type { PublicLocale } from '../data/landingContent'

export interface PublicPageTranslations {
  pricing: {
    eyebrow: string
    title: string
    subtitle: string
    intervalAriaLabel: string
    monthlyBtn: string
    yearlyBtn: string
    perMonth: string
    perYear: string
    free: {
      name: string
      badge: string
      description: string
      included: string[]
      excluded: string[]
      cta: string
    }
    pro: {
      name: string
      badge: string
      description: string
      features: string[]
      primaryCta: string
      whatsappCta: string
      whatsappMessage: (interval: 'monthly' | 'yearly') => string
    }
  }
  terms: {
    eyebrow: string
    title: string
    lastUpdated: string
    sections: {
      heading: string
      body: string
    }[]
    contactHeading: string
    contactIntro: string
    contactEmail: string
  }
  privacy: {
    eyebrow: string
    title: string
    lastUpdated: string
    section1Heading: string
    section1Body: string
    section2Heading: string
    section2Items: { label: string; text: string }[]
    section3Heading: string
    section3Body: string
    section4Heading: string
    section4Body: string
    section5Heading: string
    section5Body: string
    section6Heading: string
    section6BeforeStrong: string
    section6Strong: string
    section6AfterStrong: string
  }
  auth: {
    layout: {
      tagline: string
      points: string[]
      license: string
    }
    login: {
      title: string
      subtitle: string
      noAccount: string
      registerLink: string
      emailLabel: string
      emailPlaceholder: string
      passwordLabel: string
      forgotPassword: string
      submit: string
      invalidCredentials: string
    }
    register: {
      title: string
      subtitle: string
      hasAccount: string
      loginLink: string
      nameLabel: string
      emailLabel: string
      emailPlaceholder: string
      passwordLabel: string
      passwordHint: string
      confirmPasswordLabel: string
      submit: string
      emailTaken: string
      failedFallback: string
    }
    forgotPassword: {
      title: string
      subtitle: string
      rememberPassword: string
      loginLink: string
      backToLogin: string
      emailLabel: string
      emailPlaceholder: string
      submit: string
      failedFallback: string
    }
    resetPassword: {
      title: string
      subtitle: string
      backToLogin: string
      missingToken: string
      emailLabel: string
      newPasswordLabel: string
      passwordHint: string
      confirmNewPasswordLabel: string
      submit: string
      successToast: string
      failedFallback: string
    }
    validation: {
      passwordMin: string
      passwordUpper: string
      passwordLower: string
      passwordDigit: string
      passwordSpecial: string
      nameMin: string
      invalidEmail: string
      confirmPasswordRequired: string
      passwordsMismatch: string
      passwordRequired: string
    }
  }
  notFound: {
    title: string
    description: string
    backToDashboard: string
    backToHome: string
  }
  sharedReport: {
    loadingAria: string
    notFoundTitle: string
    notFoundDescription: string
    homeCta: string
    verifiedBadge: string
    shareLinkedIn: string
    summaryEyebrow: string
    completedFallback: string
    completedShort: string
    breakdownEyebrow: string
    strongPointsEyebrow: string
    recommendedTopicsEyebrow: string
    selfCheckEyebrow: string
    selfCheckTitle: string
    selfCheckDescription: string
    startFreeCta: string
    trackQuestionsCta: (typeLabel: string) => string
    scoreLabels: Record<string, { label: string; max: number }>
    languageLabels: Record<string, string>
    verdicts: {
      excellent: string
      good: string
      average: string
      completed: string
    }
  }
  trackPage: {
    breadcrumbHome: string
    breadcrumbSuffix: string
    simulatorBadge: (shortLabel: string) => string
    voiceBadge: string
    liveCodingBadge: string
    startCta: (shortLabel: string) => string
    readGuideCta: string
    focusEyebrow: string
    focusHeading: (shortLabel: string) => string
    samplesEyebrow: string
    samplesHeading: (shortLabel: string) => string
    samplesSubtitle: string
    sampleLabel: (index: number) => string
    whatAiChecksLabel: string
    rubricEyebrow: string
    rubricHeading: string
    maxScoreLabel: (max: number) => string
    rubricDimensions: { name: string; max: number; desc: string }[]
    otherTracksEyebrow: string
    otherTracksHeading: string
    otherTrackCardSubtitle: string
    ctaTitle: (shortLabel: string) => string
    ctaDescription: string
    ctaButton: string
  }
  questionsHub: {
    eyebrow: string
    title: string
    subtitle: string
    topicsCount: (count: number) => string
    readQaCta: string
    goToSimulatorCta: string
    liveSimEyebrow: string
    liveSimHeading: string
    trackCardSuffix: string
    voiceAndLiveCoding: string
    voiceAndScenario: string
    startFreeCta: string
  }
  questionGuidePage: {
    backToHub: string
    shortAnswerHeading: string
    keyPointsHeading: string
    pitfallLabel: string
    practiceEyebrow: string
    simulatorHeading: (shortLabel?: string) => string
    simulatorDescription: string
    startPracticeCta: string
    aboutSimulatorCta: string
    otherGuidesEyebrow: string
  }
  errors: {
    serverDefault: string
    networkUnavailable: string
    tooManyRequests: string
  }
  a11y: {
    notifications: string
    close: string
    overallScore: (score: number) => string
    loadingStats: string
    loadingCharts: string
    loadingBadges: string
    loadingRecentInterviews: string
  }
}

const CONTACT_EMAIL = 'aipilotinterview@gmail.com'

export const PUBLIC_TRANSLATIONS: Record<PublicLocale, PublicPageTranslations> = {
  az: {
    pricing: {
      eyebrow: 'Qiymət planları',
      title: 'Şəffaf qiymətlər — pulsuz başla, hazır olanda yüksəlt',
      subtitle:
        'Kart məlumatı daxil etmədən Free planla AI texniki müsahibəni sına. Daha çox müsahibə, səsli rejim və CV əsasında fərdi suallar üçün Pro plana keç.',
      intervalAriaLabel: 'Ödəniş dövrü seçimi',
      monthlyBtn: 'Aylıq ödəniş',
      yearlyBtn: 'İllik · 27% qənaət',
      perMonth: '/ay',
      perYear: '/il',
      free: {
        name: 'Free',
        badge: 'Həmişə pulsuz',
        description: 'Platformanı yoxlamaq və ilk texniki müsahibə təcrübəsini qazanmaq üçün.',
        included: [
          'Ayda 2 tam AI müsahibə sessiyası',
          '6 istiqamət (Backend, Frontend, Fullstack, DevOps, System Design, HR)',
          'Yazılı müsahibə + Live Coding tapşırıqları',
          'AZ, EN və RU dil seçimi + XP və səviyyə izləmə',
        ],
        excluded: [
          'Səsli müsahibə (STT + Neural TTS)',
          'CV (PDF) əsasında fərdiləşdirilmiş suallar',
        ],
        cta: 'Pulsuz qeydiyyatdan keç',
      },
      pro: {
        name: 'Pro',
        badge: 'Ən çox seçilən',
        description:
          'Aktiv iş axtarışında olan və real səsli müsahibə mühitində tam hazırlaşmaq istəyənlər üçün.',
        features: [
          'Ayda 20 tam AI müsahibə sessiyası',
          'Real vaxtda səsli müsahibə (AZ, EN, RU STT + Neural TTS)',
          'CV yükləmə və təcrübənə uyğun fərdi suallar',
          'Live Coding tapşırıqları və kod keyfiyyəti təhlili',
          'Sual-sual ideal cavab nümunələri ilə tam hesabat',
          'PDF hesabat çıxarışı + LinkedIn paylaşım sertifikatı',
        ],
        primaryCta: 'Hesab yarat və Pro-ya keç',
        whatsappCta: 'WhatsApp dəstək ilə sual ver',
        whatsappMessage: (interval) =>
          `Salam! InterviewPilot AI Pro (${interval === 'monthly' ? 'Aylıq $2.99' : 'İllik $25.99'}) planı haqqında məlumat almaq istəyirəm.`,
      },
    },
    terms: {
      eyebrow: 'Hüquqi sənəd',
      title: 'İstifadə Şərtləri (Terms of Service)',
      lastUpdated: 'Son yenilənmə tarixi: 1 Yanvar 2027',
      sections: [
        {
          heading: '1. Xidmətin təyinatı',
          body: 'InterviewPilot AI proqramçılar və texnologiya mütəxəssisləri üçün süni intellekt əsaslı texniki müsahibə hazırlığı və özünüqiymətləndirmə platformasıdır. Platformada təqdim olunan ballar və rəylər tədris və məşq məqsədi daşıyır.',
        },
        {
          heading: '2. Hesab təhlükəsizliyi və ədalətli istifadə',
          body: 'İstifadəçi öz hesab məlumatlarının qorunmasına görə məsuliyyət daşıyır. Avtomatlaşdırılmış botlar vasitəsilə API limitlərini sui-istifadə etmək, sistemin normal işinə mane olmaq və ya qanunsuz məzmun yükləmək qadağandır.',
        },
        {
          heading: '3. Planlar və abunəliklər',
          body: 'Free plan aylıq müəyyən edilmiş pulsuz müsahibə kvotası təqdim edir. Pro abunəlik aktiv dövr ərzində artırılmış aylıq müsahibə limiti, səsli rejim, CV fərdiləşdirməsi və tam hesabat imkanlarını açır.',
        },
        {
          heading: '4. Əqli mülkiyyət',
          body: 'İstifadəçinin müsahibə zamanı yazdığı kodlar, cavablar və yüklədiyi CV istifadəçinin özünə məxsusdur. Platformanın proqram təminatı açıq mənbəli komponentlər və müvafiq lisenziya şərtləri əsasında qorunur.',
        },
        {
          heading: '5. Geri qaytarma siyasəti (Refund Policy)',
          body: 'Pro abunəlik üzrə ödəniş edildikdən sonra 7 gün ərzində 3-dən çox Pro müsahibə keçirilməyibsə, ödənilmiş məbləğ tam şəkildə geri qaytarılır. Geri qaytarma müraciəti üçün abunəliyin aktivləşdirildiyi hesabın e-poçt ünvanını qeyd edərək aşağıdakı əlaqə ünvanına yazmağınız kifayətdir.',
        },
      ],
      contactHeading: '6. Əlaqə',
      contactIntro:
        'İstifadə şərtləri, abunəlik, geri qaytarma müraciətləri və ya texniki dəstək ilə bağlı bizimlə e-poçt vasitəsilə əlaqə saxlaya bilərsiniz:',
      contactEmail: CONTACT_EMAIL,
    },
    privacy: {
      eyebrow: 'Hüquqi sənəd',
      title: 'Məxfilik Siyasəti (Privacy Policy)',
      lastUpdated: 'Son yenilənmə tarixi: 1 Yanvar 2027',
      section1Heading: '1. Ümumi məlumat',
      section1Body:
        'InterviewPilot AI (`interviewpilotai.tech`) istifadəçilərin şəxsi məlumatlarının təhlükəsizliyinə və məxfiliyinə ciddi yanaşır. Bu sənəd platformadan istifadə zamanı hansı məlumatların toplandığını, necə emal edildiyini və istifadəçi hüquqlarını izah edir.',
      section2Heading: '2. Toplanan məlumatlar',
      section2Items: [
        {
          label: 'Hesab məlumatları:',
          text: 'Qeydiyyat zamanı təqdim etdiyiniz ad, e-poçt ünvanı və şifrələnmiş (hash olunmuş) parol.',
        },
        {
          label: 'Müsahibə və səs məlumatları:',
          text: 'Səsli müsahibə zamanı göndərdiyiniz səs yazıları nitqin mətnə çevrilməsi (STT) üçün emal edilir, cavab mətnləri və qiymətləndirmə hesabatları şəxsi hesabınızda saxlanılır.',
        },
        {
          label: 'CV faylları:',
          text: 'Könüllü olaraq yüklədiyiniz PDF CV faylından çıxarılan mətn yalnız sizin müsahibə suallarınızı fərdiləşdirmək məqsədilə istifadə olunur və istənilən vaxt Profil bölməsindən silinə bilər.',
        },
      ],
      section3Heading: '3. Açıq paylaşım linkləri (/share)',
      section3Body:
        'Müsahibə hesabatları standart olaraq tam məxfidir. Yalnız siz hesabat səhifəsində "Paylaşım linki yarat" düyməsini sıxdıqda ümumi balınız, adınız və xülasə hesabatınız üçün açıq sertifikat linki yaradılır. Sual-cavab transkriptiniz və CV məlumatlarınız açıq linkdə paylaşılmır və paylaşımı istənilən an dayandıra bilərsiniz.',
      section4Heading: '4. Kukilər (Cookies) və təhlükəsizlik',
      section4Body:
        'Platforma təhlükəsiz sessiya idarəetməsi üçün `HttpOnly`, `Secure` və `SameSite` kukilərdən və TLS (HTTPS) şifrələməsindən istifadə edir. Üçüncü tərəf reklam izləmə kukilərindən istifadə edilmir.',
      section5Heading: '5. Məlumatların silinməsi hüququ',
      section5Body:
        'Tənzimləmələr (`/settings`) səhifəsindən hesabınızı və onunla əlaqəli bütün müsahibə, CV və hesabat məlumatlarını birdəfəlik silə bilərsiniz.',
      section6Heading: '6. Üçüncü tərəf xidmətləri',
      section6BeforeStrong:
        'Müsahibə suallarının hazırlanması, cavabların qiymətləndirilməsi və CV əsasında fərdiləşdirmə məqsədilə müsahibə məlumatlarınız və CV mətniniz',
      section6Strong: 'Google Gemini API',
      section6AfterStrong:
        'xidmətinə göndərilir. Bu məlumatlar yalnız müsahibə sessiyasının aparılması və qiymətləndirmə hesabatının yaradılması üçün emal olunur.',
    },
    auth: {
      layout: {
        tagline: 'Hər müsahibə səni bir addım irəli aparır.',
        points: [
          'Səslə real müsahibə təcrübəsi',
          'Hər müsahibədən sonra ətraflı AI hesabatı',
          'CV-yə uyğunlaşdırılmış texniki və Live Coding sualları',
        ],
        license: 'Açıq mənbə · MIT',
      },
      login: {
        title: 'Yenidən xoş gəldin',
        subtitle: 'Hesabına daxil ol və təcrübəni davam etdir.',
        noAccount: 'Hesabın yoxdur?',
        registerLink: 'Qeydiyyatdan keç',
        emailLabel: 'Email',
        emailPlaceholder: 'ad@example.com',
        passwordLabel: 'Şifrə',
        forgotPassword: 'Şifrəni unutdun?',
        submit: 'Daxil ol',
        invalidCredentials: 'Email və ya şifrə yanlışdır.',
      },
      register: {
        title: 'Hesab yarat',
        subtitle: 'Bir dəqiqəyə qeydiyyatdan keç və ilk müsahibəni başlat.',
        hasAccount: 'Artıq hesabın var?',
        loginLink: 'Daxil ol',
        nameLabel: 'Ad Soyad',
        emailLabel: 'Email',
        emailPlaceholder: 'ad@example.com',
        passwordLabel: 'Şifrə',
        passwordHint: 'Ən azı 8 simvol, böyük və kiçik hərf, rəqəm və xüsusi simvol',
        confirmPasswordLabel: 'Şifrəni təsdiqlə',
        submit: 'Qeydiyyatdan keç',
        emailTaken: 'Bu email ilə hesab artıq mövcuddur',
        failedFallback: 'Qeydiyyat uğursuz oldu. Yenidən cəhd et.',
      },
      forgotPassword: {
        title: 'Şifrəni bərpa et',
        subtitle: 'Email ünvanını daxil et, bərpa linki göndərək.',
        rememberPassword: 'Şifrəni xatırlayırsan?',
        loginLink: 'Daxil ol',
        backToLogin: 'Giriş səhifəsinə qayıt',
        emailLabel: 'Email',
        emailPlaceholder: 'ad@example.com',
        submit: 'Bərpa linki göndər',
        failedFallback: 'Bərpa linki göndərilə bilmədi.',
      },
      resetPassword: {
        title: 'Yeni şifrə təyin et',
        subtitle: 'Hesabın üçün güclü yeni şifrə seç.',
        backToLogin: 'Giriş səhifəsinə qayıt',
        missingToken: 'Şifrə bərpa token-i tapılmadı. Zəhmət olmasa yeni bərpa linki tələb et.',
        emailLabel: 'Email',
        newPasswordLabel: 'Yeni şifrə',
        passwordHint: 'Ən azı 8 simvol, böyük və kiçik hərf, rəqəm və xüsusi simvol',
        confirmNewPasswordLabel: 'Yeni şifrə (təkrar)',
        submit: 'Şifrəni yenilə',
        successToast: 'Şifrəniz uğurla yeniləndi. İndi daxil ola bilərsiniz.',
        failedFallback: 'Şifrə yenilənə bilmədi.',
      },
      validation: {
        passwordMin: 'Şifrə ən azı 8 simvol olmalıdır',
        passwordUpper: 'Şifrədə ən azı 1 böyük hərf olmalıdır',
        passwordLower: 'Şifrədə ən azı 1 kiçik hərf olmalıdır',
        passwordDigit: 'Şifrədə ən azı 1 rəqəm olmalıdır',
        passwordSpecial: 'Şifrədə ən azı 1 xüsusi simvol olmalıdır (məs. !@#$%)',
        nameMin: 'Ad ən azı 2 simvol olmalıdır',
        invalidEmail: 'Düzgün email daxil edin',
        confirmPasswordRequired: 'Şifrəni təsdiqləyin',
        passwordsMismatch: 'Şifrələr uyğun gəlmir',
        passwordRequired: 'Şifrə tələb olunur',
      },
    },
    notFound: {
      title: 'Səhifə tapılmadı',
      description: 'Axtardığın səhifə mövcud deyil, köçürülüb və ya ünvan səhv yazılıb.',
      backToDashboard: 'Dashboard-a qayıt',
      backToHome: 'Ana səhifəyə qayıt',
    },
    sharedReport: {
      loadingAria: 'Nəticə yüklənir',
      notFoundTitle: 'Sertifikat tapılmadı',
      notFoundDescription:
        'Bu paylaşım linki mövcud deyil və ya sahibi tərəfindən deaktiv edilib.',
      homeCta: 'InterviewPilot AI ana səhifəsi',
      verifiedBadge: 'Təsdiqlənmiş AI Texniki Müsahibə Nəticəsi',
      shareLinkedIn: 'LinkedIn-də paylaş',
      summaryEyebrow: 'AI Müsahibəçi Xülasəsi',
      completedFallback: 'Müsahibə tamamlandı',
      completedShort: 'Tamamlandı',
      breakdownEyebrow: '5 meyar üzrə bal bölgüsü',
      strongPointsEyebrow: 'Önə çıxan güclü tərəflər',
      recommendedTopicsEyebrow: 'Müzakirə və tövsiyə mövzuları',
      selfCheckEyebrow: 'Özünü yoxla',
      selfCheckTitle: 'Bəs sən bu müsahibədən neçə bal toplayardın?',
      selfCheckDescription:
        'InterviewPilot AI ilə səsli və ya Live Coding texniki müsahibədən pulsuz keç, real səviyyəni öyrən.',
      startFreeCta: 'Pulsuz başla',
      trackQuestionsCta: (typeLabel) => `${typeLabel} sualları`,
      scoreLabels: {
        technical: { label: 'Texniki bilik', max: 25 },
        communication: { label: 'Kommunikasiya', max: 20 },
        confidence: { label: 'Özünəinam', max: 15 },
        problem_solving: { label: 'Problem həlli', max: 20 },
        best_practices: { label: 'Best practices', max: 20 },
      },
      languageLabels: {
        az: 'Azərbaycan',
        en: 'English',
        ru: 'Русский',
      },
      verdicts: {
        excellent: 'Əla nəticə',
        good: 'Yaxşı nəticə',
        average: 'Orta nəticə',
        completed: 'Məşq tamamlandı',
      },
    },
    trackPage: {
      breadcrumbHome: 'Ana səhifə',
      breadcrumbSuffix: 'Müsahibə',
      simulatorBadge: (shortLabel) => `${shortLabel} Simulyatoru`,
      voiceBadge: 'AZ · EN · RU Səsli Müsahibə',
      liveCodingBadge: 'Live Coding Daxildir',
      startCta: (shortLabel) => `${shortLabel} müsahibəsinə pulsuz başla`,
      readGuideCta: 'İdeal cavab bələdçisini oxu',
      focusEyebrow: 'Nələr yoxlanılır?',
      focusHeading: (shortLabel) => `AI müsahibəçinin ${shortLabel} üzrə əsas fokus sahələri`,
      samplesEyebrow: 'Nümunə müsahibə sualları',
      samplesHeading: (shortLabel) => `Real ${shortLabel} sessiyalarında qarşılaşacağın sual tipləri`,
      samplesSubtitle:
        'Canlı müsahibədə AI sizin cavabınıza əsasən əlavə dərinləşdirici suallar verir və CV-nizdəki layihələrə uyğunlaşır.',
      sampleLabel: (index) => `Nümunə sual #${index}`,
      whatAiChecksLabel: 'AI nəyi qiymətləndirir: ',
      rubricEyebrow: '100 ballıq qiymətləndirmə',
      rubricHeading: 'Müsahibə sonunda 5 meyar üzrə şəffaf hesabat',
      maxScoreLabel: (max) => `Maks. ${max} bal`,
      rubricDimensions: [
        { name: 'Texniki bilik', max: 25, desc: 'Arxitektura, dilin daxili mexanizmləri və dəqiqlik' },
        { name: 'Problem həlli', max: 20, desc: 'Alqoritmik yanaşma, Live Coding və edge-case təhlili' },
        { name: 'Kommunikasiya', max: 20, desc: 'Fikri strukturlaşdırılmış və aydın izah etmək' },
        { name: 'Best practices', max: 20, desc: 'Təhlükəsizlik, testləşdirmə və təmiz kod standartları' },
        { name: 'Özünəinam', max: 15, desc: 'Dərinləşdirici follow-up suallarda tutarlılıq' },
      ],
      otherTracksEyebrow: 'Digər istiqamətlər',
      otherTracksHeading: 'Başqa texniki müsahibə istiqamətlərini də araşdır',
      otherTrackCardSubtitle: 'Simulyator və suallar →',
      ctaTitle: (shortLabel) => `Öz ${shortLabel} səviyyəni indi yoxla`,
      ctaDescription:
        'Pulsuz qeydiyyatdan keç, 1 dəqiqəyə ilk AI müsahibəni başlat və 100 üzərindən balını öyrən.',
      ctaButton: 'Pulsuz məşqə başla',
    },
    questionsHub: {
      eyebrow: 'Müsahibə Sualları Bankı',
      title: 'Texniki və HR müsahibə sualları, ideal cavablar və tələlər',
      subtitle:
        'Proqramçı müsahibələrində ən çox soruşulan Backend, Frontend/React, System Design və HR suallarının strukturlaşdırılmış izahları. Oxuduqdan sonra AI müsahibəçi ilə canlı məşq et.',
      topicsCount: (count) => `${count} əsas mövzu`,
      readQaCta: 'Sualları və cavabları oxu',
      goToSimulatorCta: 'AI simulyatora keç →',
      liveSimEyebrow: 'Canlı simulyasiya',
      liveSimHeading: 'Oxumaqla kifayətlənmə — səslə cavab ver və balını öyrən',
      trackCardSuffix: 'Müsahibə',
      voiceAndLiveCoding: 'Səsli + Live Coding',
      voiceAndScenario: 'Səsli + Ssenari',
      startFreeCta: 'Pulsuz AI müsahibəyə başla',
    },
    questionGuidePage: {
      backToHub: 'Bütün sual bankı',
      shortAnswerHeading: 'Qısa ideal cavab',
      keyPointsHeading: 'Cavabda vurğulanmalı əsas məqamlar',
      pitfallLabel: 'Tez-tez edilən səhv: ',
      practiceEyebrow: 'İndi praktikada yoxla',
      simulatorHeading: (shortLabel) =>
        shortLabel ? `${shortLabel} AI Müsahibə Simulyatoru` : 'AI Müsahibə Simulyatoru',
      simulatorDescription:
        'Bu suallara öz sözlərinlə (səslə və ya yazılı) cavab ver, AI müsahibəçi səni 100 bal üzərindən qiymətləndirsin.',
      startPracticeCta: 'Pulsuz məşqə başla',
      aboutSimulatorCta: 'Simulyator haqqında',
      otherGuidesEyebrow: 'Digər bələdçilər',
    },
    errors: {
      serverDefault: 'Serverdə xəta baş verdi. Bir az sonra yenidən yoxla.',
      networkUnavailable: 'Serverə qoşulmaq mümkün olmadı. Bağlantını yoxla.',
      tooManyRequests: 'Çox sayda cəhd edildi. Bir az gözləyib yenidən yoxla.',
    },
    a11y: {
      notifications: 'Bildirişlər',
      close: 'Bağla',
      overallScore: (score) => `Ümumi bal: ${score} / 100`,
      loadingStats: 'Statistikalar yüklənir',
      loadingCharts: 'Qrafiklər yüklənir',
      loadingBadges: 'Nailiyyətlər yüklənir',
      loadingRecentInterviews: 'Son müsahibələr yüklənir',
    },
  },

  en: {
    pricing: {
      eyebrow: 'Pricing plans',
      title: 'Transparent pricing — start free, upgrade when ready',
      subtitle:
        'Try AI technical mock interviews on the Free plan with no credit card required. Upgrade to Pro for more monthly interviews, voice mode, and CV-tailored questions.',
      intervalAriaLabel: 'Select billing interval',
      monthlyBtn: 'Monthly billing',
      yearlyBtn: 'Yearly · Save 27%',
      perMonth: '/mo',
      perYear: '/yr',
      free: {
        name: 'Free',
        badge: 'Always free',
        description: 'Explore the platform and run your first AI technical mock interviews.',
        included: [
          '2 full AI interview sessions per month',
          '6 tracks (Backend, Frontend, Fullstack, DevOps, System Design, HR)',
          'Written interviews + Live Coding challenges',
          'AZ, EN & RU interview languages + XP and level tracking',
        ],
        excluded: [
          'Voice interview mode (STT + Neural TTS)',
          'Personalized questions from your CV (PDF)',
        ],
        cta: 'Create free account',
      },
      pro: {
        name: 'Pro',
        badge: 'Most popular',
        description:
          'Built for active job seekers preparing in realistic voice and Live Coding interview environments.',
        features: [
          '20 full AI interview sessions per month',
          'Real-time voice interviews (AZ, EN, RU STT + Neural TTS)',
          'PDF CV upload with tailored project-specific questions',
          'Live Coding challenges with code quality evaluation',
          'Full 100-point report with per-question ideal answers',
          'PDF report export + shareable LinkedIn certificate',
        ],
        primaryCta: 'Create account & go Pro',
        whatsappCta: 'Ask via WhatsApp support',
        whatsappMessage: (interval) =>
          `Hello! I would like to learn more about the InterviewPilot AI Pro (${interval === 'monthly' ? 'Monthly $2.99' : 'Yearly $25.99'}) plan.`,
      },
    },
    terms: {
      eyebrow: 'Legal document',
      title: 'Terms of Service',
      lastUpdated: 'Last updated: January 1, 2027',
      sections: [
        {
          heading: '1. Purpose of the service',
          body: 'InterviewPilot AI is an AI-powered technical interview preparation and self-assessment platform for software engineers and technology professionals. Scores and feedback provided on the platform are intended for learning and practice purposes.',
        },
        {
          heading: '2. Account security and fair use',
          body: 'Users are responsible for protecting their account credentials. Abusing API limits via automated bots, disrupting normal system operation, or uploading unlawful content is prohibited.',
        },
        {
          heading: '3. Plans and subscriptions',
          body: 'The Free plan includes a set monthly quota of free mock interviews. A Pro subscription unlocks a higher monthly interview allowance, voice mode, CV personalization, and full detailed reports during the active subscription period.',
        },
        {
          heading: '4. Intellectual property',
          body: 'Code, interview responses, and uploaded CVs belong solely to the user. The platform software is protected under open-source components and its applicable license terms.',
        },
        {
          heading: '5. Refund Policy',
          body: 'For Pro subscriptions, a full refund is provided within 7 days of payment if no more than 3 Pro interviews have been conducted. To request a refund, simply write to the contact email below specifying the email address of the account with the active subscription.',
        },
      ],
      contactHeading: '6. Contact',
      contactIntro:
        'For questions regarding these terms, subscriptions, refund requests, or technical support, please contact us by email:',
      contactEmail: CONTACT_EMAIL,
    },
    privacy: {
      eyebrow: 'Legal document',
      title: 'Privacy Policy',
      lastUpdated: 'Last updated: January 1, 2027',
      section1Heading: '1. General information',
      section1Body:
        'InterviewPilot AI (`interviewpilotai.tech`) takes the security and privacy of user personal data seriously. This policy explains what data is collected when using the platform, how it is processed, and your rights as a user.',
      section2Heading: '2. Data we collect',
      section2Items: [
        {
          label: 'Account information:',
          text: 'Your name, email address, and securely hashed password provided during registration.',
        },
        {
          label: 'Interview and voice data:',
          text: 'Audio recordings submitted during voice interviews are processed for speech-to-text (STT) transcription, while answer transcripts and evaluation reports are stored in your private account.',
        },
        {
          label: 'CV files:',
          text: 'Text extracted from a PDF CV you voluntarily upload is used solely to personalize your interview questions and can be deleted at any time from the Profile section.',
        },
      ],
      section3Heading: '3. Public share links (/share)',
      section3Body:
        'Interview reports are completely private by default. Only when you click "Create share link" on a report page is a public certificate link generated showing your overall score, name, and summary. Your Q&A transcript and CV data are never exposed on public links, and you can revoke sharing at any time.',
      section4Heading: '4. Cookies and security',
      section4Body:
        'The platform uses `HttpOnly`, `Secure`, and `SameSite` cookies along with TLS (HTTPS) encryption for secure session management. No third-party advertising tracking cookies are used.',
      section5Heading: '5. Right to data deletion',
      section5Body:
        'From the Settings (`/settings`) page, you can permanently delete your account along with all associated interviews, CV files, and reports.',
      section6Heading: '6. Third-party services',
      section6BeforeStrong:
        'To generate interview questions, evaluate answers, and personalize sessions based on your CV, your interview data and extracted CV text are sent to the',
      section6Strong: 'Google Gemini API',
      section6AfterStrong:
        'for processing. This data is used solely to conduct your interview session and generate your evaluation report.',
    },
    auth: {
      layout: {
        tagline: 'Every mock interview moves you one step closer.',
        points: [
          'Realistic voice interview experience',
          'Detailed 100-point AI report after every session',
          'Technical & Live Coding questions tailored to your CV',
        ],
        license: 'Open source · MIT',
      },
      login: {
        title: 'Welcome back',
        subtitle: 'Sign in to your account and continue practicing.',
        noAccount: "Don't have an account?",
        registerLink: 'Sign up',
        emailLabel: 'Email',
        emailPlaceholder: 'name@example.com',
        passwordLabel: 'Password',
        forgotPassword: 'Forgot password?',
        submit: 'Sign in',
        invalidCredentials: 'Invalid email or password.',
      },
      register: {
        title: 'Create account',
        subtitle: 'Sign up in a minute and start your first mock interview.',
        hasAccount: 'Already have an account?',
        loginLink: 'Sign in',
        nameLabel: 'Full name',
        emailLabel: 'Email',
        emailPlaceholder: 'name@example.com',
        passwordLabel: 'Password',
        passwordHint: 'At least 8 characters with uppercase, lowercase, number, and symbol',
        confirmPasswordLabel: 'Confirm password',
        submit: 'Sign up',
        emailTaken: 'An account with this email already exists',
        failedFallback: 'Registration failed. Please try again.',
      },
      forgotPassword: {
        title: 'Reset password',
        subtitle: 'Enter your email address and we will send you a reset link.',
        rememberPassword: 'Remember your password?',
        loginLink: 'Sign in',
        backToLogin: 'Back to sign in',
        emailLabel: 'Email',
        emailPlaceholder: 'name@example.com',
        submit: 'Send reset link',
        failedFallback: 'Could not send reset link.',
      },
      resetPassword: {
        title: 'Set a new password',
        subtitle: 'Choose a strong new password for your account.',
        backToLogin: 'Back to sign in',
        missingToken: 'Password reset token is missing. Please request a new reset link.',
        emailLabel: 'Email',
        newPasswordLabel: 'New password',
        passwordHint: 'At least 8 characters with uppercase, lowercase, number, and symbol',
        confirmNewPasswordLabel: 'Confirm new password',
        submit: 'Update password',
        successToast: 'Your password has been updated. You can sign in now.',
        failedFallback: 'Could not update password.',
      },
      validation: {
        passwordMin: 'Password must be at least 8 characters',
        passwordUpper: 'Password must contain at least 1 uppercase letter',
        passwordLower: 'Password must contain at least 1 lowercase letter',
        passwordDigit: 'Password must contain at least 1 number',
        passwordSpecial: 'Password must contain at least 1 special character (e.g. !@#$%)',
        nameMin: 'Name must be at least 2 characters',
        invalidEmail: 'Enter a valid email address',
        confirmPasswordRequired: 'Confirm your password',
        passwordsMismatch: 'Passwords do not match',
        passwordRequired: 'Password is required',
      },
    },
    notFound: {
      title: 'Page not found',
      description: 'The page you are looking for does not exist, was moved, or the URL is incorrect.',
      backToDashboard: 'Back to Dashboard',
      backToHome: 'Back to Home',
    },
    sharedReport: {
      loadingAria: 'Loading result',
      notFoundTitle: 'Certificate not found',
      notFoundDescription: 'This share link does not exist or has been revoked by its owner.',
      homeCta: 'InterviewPilot AI Home',
      verifiedBadge: 'Verified AI Technical Interview Result',
      shareLinkedIn: 'Share on LinkedIn',
      summaryEyebrow: 'AI Interviewer Summary',
      completedFallback: 'Interview completed',
      completedShort: 'Completed',
      breakdownEyebrow: 'Score breakdown across 5 criteria',
      strongPointsEyebrow: 'Key strengths',
      recommendedTopicsEyebrow: 'Recommended topics to review',
      selfCheckEyebrow: 'Test yourself',
      selfCheckTitle: 'How would you score on this interview?',
      selfCheckDescription:
        'Take a free voice or Live Coding technical interview with InterviewPilot AI and discover your true level.',
      startFreeCta: 'Start free',
      trackQuestionsCta: (typeLabel) => `${typeLabel} questions`,
      scoreLabels: {
        technical: { label: 'Technical depth', max: 25 },
        communication: { label: 'Communication', max: 20 },
        confidence: { label: 'Confidence', max: 15 },
        problem_solving: { label: 'Problem solving', max: 20 },
        best_practices: { label: 'Best practices', max: 20 },
      },
      languageLabels: {
        az: 'Azerbaijani',
        en: 'English',
        ru: 'Russian',
      },
      verdicts: {
        excellent: 'Excellent result',
        good: 'Good result',
        average: 'Solid progress',
        completed: 'Practice completed',
      },
    },
    trackPage: {
      breadcrumbHome: 'Home',
      breadcrumbSuffix: 'Interview',
      simulatorBadge: (shortLabel) => `${shortLabel} Simulator`,
      voiceBadge: 'AZ · EN · RU Voice Interview',
      liveCodingBadge: 'Live Coding Included',
      startCta: (shortLabel) => `Start free ${shortLabel} interview`,
      readGuideCta: 'Read ideal answers guide',
      focusEyebrow: 'What gets evaluated?',
      focusHeading: (shortLabel) => `Core ${shortLabel} areas tested by the AI interviewer`,
      samplesEyebrow: 'Sample interview questions',
      samplesHeading: (shortLabel) => `Question types you will face in real ${shortLabel} sessions`,
      samplesSubtitle:
        'During live sessions, the AI asks deep follow-up questions based on your answers and adapts to the projects in your CV.',
      sampleLabel: (index) => `Sample question #${index}`,
      whatAiChecksLabel: 'What the AI evaluates: ',
      rubricEyebrow: '100-point rubric',
      rubricHeading: 'Transparent 5-criteria report after every session',
      maxScoreLabel: (max) => `Max ${max} pts`,
      rubricDimensions: [
        { name: 'Technical depth', max: 25, desc: 'Architecture, language internals, and technical accuracy' },
        { name: 'Problem solving', max: 20, desc: 'Algorithmic thinking, Live Coding, and edge cases' },
        { name: 'Communication', max: 20, desc: 'Explaining complex ideas clearly and concisely' },
        { name: 'Best practices', max: 20, desc: 'Security, testing, maintainability, and clean code' },
        { name: 'Confidence', max: 15, desc: 'Consistency and composure under deep follow-ups' },
      ],
      otherTracksEyebrow: 'Other tracks',
      otherTracksHeading: 'Explore more technical interview tracks',
      otherTrackCardSubtitle: 'Simulator & questions →',
      ctaTitle: (shortLabel) => `Benchmark your ${shortLabel} level today`,
      ctaDescription:
        'Sign up for free, launch your first AI interview in 1 minute, and get your 100-point score.',
      ctaButton: 'Start free practice',
    },
    questionsHub: {
      eyebrow: 'Interview Question Bank',
      title: 'Technical & HR interview questions, ideal answers, and pitfalls',
      subtitle:
        'Structured guides covering the most frequently asked Backend, Frontend/React, System Design, and HR questions. Practice live with the AI interviewer right after reading.',
      topicsCount: (count) => `${count} core topics`,
      readQaCta: 'Read questions & answers',
      goToSimulatorCta: 'Open AI simulator →',
      liveSimEyebrow: 'Live simulation',
      liveSimHeading: "Don't just read — answer by voice and see your score",
      trackCardSuffix: 'Interview',
      voiceAndLiveCoding: 'Voice + Live Coding',
      voiceAndScenario: 'Voice + Scenarios',
      startFreeCta: 'Start free AI interview',
    },
    questionGuidePage: {
      backToHub: 'All question guides',
      shortAnswerHeading: 'Concise ideal answer',
      keyPointsHeading: 'Key points to highlight',
      pitfallLabel: 'Common pitfall: ',
      practiceEyebrow: 'Put it into practice',
      simulatorHeading: (shortLabel) =>
        shortLabel ? `${shortLabel} AI Interview Simulator` : 'AI Interview Simulator',
      simulatorDescription:
        'Answer these questions in your own words (by voice or text) and let the AI interviewer grade you out of 100.',
      startPracticeCta: 'Start free practice',
      aboutSimulatorCta: 'About this simulator',
      otherGuidesEyebrow: 'Other guides',
    },
    errors: {
      serverDefault: 'A server error occurred. Please try again later.',
      networkUnavailable: 'Unable to reach the server. Check your connection.',
      tooManyRequests: 'Too many attempts. Please wait a moment and try again.',
    },
    a11y: {
      notifications: 'Notifications',
      close: 'Close',
      overallScore: (score) => `Overall score: ${score} / 100`,
      loadingStats: 'Loading statistics',
      loadingCharts: 'Loading charts',
      loadingBadges: 'Loading badges',
      loadingRecentInterviews: 'Loading recent interviews',
    },
  },

  ru: {
    pricing: {
      eyebrow: 'Тарифные планы',
      title: 'Прозрачные цены — начните бесплатно, обновитесь когда будете готовы',
      subtitle:
        'Попробуйте технические ИИ-собеседования на бесплатном тарифе без банковской карты. Перейдите на Pro ради большего лимита, голосового режима и вопросов по резюме.',
      intervalAriaLabel: 'Выбор периода оплаты',
      monthlyBtn: 'Помесячно',
      yearlyBtn: 'Ежегодно · выгода 27%',
      perMonth: '/мес',
      perYear: '/год',
      free: {
        name: 'Free',
        badge: 'Всегда бесплатно',
        description: 'Чтобы протестировать платформу и пройти первые технические интервью.',
        included: [
          '2 полные ИИ-сессии собеседований в месяц',
          '6 направлений (Backend, Frontend, Fullstack, DevOps, System Design, HR)',
          'Текстовые интервью + задачи Live Coding',
          'Выбор языка AZ, EN и RU + отслеживание XP и уровней',
        ],
        excluded: [
          'Голосовое собеседование (STT + Neural TTS)',
          'Персонализированные вопросы по вашему CV (PDF)',
        ],
        cta: 'Зарегистрироваться бесплатно',
      },
      pro: {
        name: 'Pro',
        badge: 'Популярный выбор',
        description:
          'Для тех, кто активно ищет работу и хочет тренироваться в реалистичном голосовом формате.',
        features: [
          '20 полных ИИ-сессий собеседований в месяц',
          'Голосовое интервью в реальном времени (AZ, EN, RU STT + Neural TTS)',
          'Загрузка PDF-резюме и вопросы по вашему опыту и проектам',
          'Задачи Live Coding и оценка качества кода',
          'Полный 100-балльный отчёт с эталонными ответами на каждый вопрос',
          'Экспорт отчёта в PDF + публичный сертификат для LinkedIn',
        ],
        primaryCta: 'Создать аккаунт и перейти на Pro',
        whatsappCta: 'Задать вопрос в WhatsApp',
        whatsappMessage: (interval) =>
          `Здравствуйте! Хочу узнать подробнее о тарифе InterviewPilot AI Pro (${interval === 'monthly' ? 'Месячный $2.99' : 'Годовой $25.99'}).`,
      },
    },
    terms: {
      eyebrow: 'Правовой документ',
      title: 'Условия использования (Terms of Service)',
      lastUpdated: 'Последнее обновление: 1 января 2027',
      sections: [
        {
          heading: '1. Назначение сервиса',
          body: 'InterviewPilot AI — это платформа на базе искусственного интеллекта для подготовки к техническим собеседованиям и самооценки разработчиков и ИТ-специалистов. Оценки и рекомендации на платформе предназначены для обучения и практики.',
        },
        {
          heading: '2. Безопасность аккаунта и добросовестное использование',
          body: 'Пользователь несёт ответственность за сохранность учётных данных. Запрещено обходить лимиты API с помощью автоматизированных ботов, нарушать работу системы или загружать незаконный контент.',
        },
        {
          heading: '3. Тарифы и подписки',
          body: 'Тариф Free предоставляет фиксированную ежемесячную квоту бесплатных собеседований. Подписка Pro открывает расширенный ежемесячный лимит интервью, голосовой режим, персонализацию по CV и полные отчёты на весь активный период.',
        },
        {
          heading: '4. Интеллектуальная собственность',
          body: 'Код, ответы на интервью и загруженное резюме принадлежат исключительно пользователю. Программное обеспечение платформы защищено лицензиями используемых компонентов с открытым исходным кодом и соответствующими условиями.',
        },
        {
          heading: '5. Политика возврата средств (Refund Policy)',
          body: 'По подписке Pro оплаченная сумма возвращается в полном объёме в течение 7 дней после оплаты, если было проведено не более 3 Pro-собеседований. Для оформления возврата достаточно написать на указанный ниже адрес электронной почты, указав email аккаунта с активированной подпиской.',
        },
      ],
      contactHeading: '6. Контакты',
      contactIntro:
        'По вопросам условий использования, подписок, возврата средств или технической поддержки свяжитесь с нами по электронной почте:',
      contactEmail: CONTACT_EMAIL,
    },
    privacy: {
      eyebrow: 'Правовой документ',
      title: 'Политика конфиденциальности (Privacy Policy)',
      lastUpdated: 'Последнее обновление: 1 января 2027',
      section1Heading: '1. Общие положения',
      section1Body:
        'InterviewPilot AI (`interviewpilotai.tech`) серьёзно относится к безопасности и конфиденциальности персональных данных пользователей. Этот документ объясняет, какие данные собираются, как они обрабатываются и какими правами вы обладаете.',
      section2Heading: '2. Собираемые данные',
      section2Items: [
        {
          label: 'Данные аккаунта:',
          text: 'Имя, адрес электронной почты и зашифрованный (хешированный) пароль, указанные при регистрации.',
        },
        {
          label: 'Данные собеседований и голоса:',
          text: 'Аудиозаписи во время голосовых интервью обрабатываются для распознавания речи (STT), а текстовые ответы и отчёты с оценками хранятся в вашем личном аккаунте.',
        },
        {
          label: 'Файлы резюме (CV):',
          text: 'Текст, извлечённый из добровольно загруженного PDF-резюме, используется исключительно для персонализации вопросов и может быть удалён в любой момент в разделе Профиль.',
        },
      ],
      section3Heading: '3. Публичные ссылки (/share)',
      section3Body:
        'Отчёты о собеседованиях по умолчанию полностью приватны. Только после нажатия кнопки «Создать ссылку» формируется публичный сертификат с вашим общим баллом, именем и резюме отчёта. Полная переписка и данные CV никогда не публикуются, а доступ можно отозвать в любой момент.',
      section4Heading: '4. Файлы cookie и безопасность',
      section4Body:
        'Для безопасного управления сессиями платформа использует `HttpOnly`, `Secure` и `SameSite` cookie, а также шифрование TLS (HTTPS). Сторонние рекламные трекеры и cookie не используются.',
      section5Heading: '5. Право на удаление данных',
      section5Body:
        'На странице Настройки (`/settings`) вы можете навсегда удалить свой аккаунт вместе со всеми связанными собеседованиями, CV и отчётами.',
      section6Heading: '6. Сторонние сервисы',
      section6BeforeStrong:
        'Для генерации вопросов собеседования, оценки ответов и персонализации по резюме ваши данные интервью и текст CV передаются для обработки в',
      section6Strong: 'Google Gemini API',
      section6AfterStrong:
        '. Эти данные используются исключительно для проведения сессии собеседования и формирования отчёта с оценкой.',
    },
    auth: {
      layout: {
        tagline: 'Каждое интервью приближает вас к офферу.',
        points: [
          'Реалистичная практика голосовых собеседований',
          'Подробный 100-балльный ИИ-отчёт после каждой сессии',
          'Технические вопросы и Live Coding под ваше резюме (CV)',
        ],
        license: 'Открытый код · MIT',
      },
      login: {
        title: 'С возвращением',
        subtitle: 'Войдите в аккаунт и продолжите подготовку.',
        noAccount: 'Нет аккаунта?',
        registerLink: 'Зарегистрироваться',
        emailLabel: 'Email',
        emailPlaceholder: 'name@example.com',
        passwordLabel: 'Пароль',
        forgotPassword: 'Забыли пароль?',
        submit: 'Войти',
        invalidCredentials: 'Неверный email или пароль.',
      },
      register: {
        title: 'Создать аккаунт',
        subtitle: 'Зарегистрируйтесь за минуту и начните первое интервью.',
        hasAccount: 'Уже есть аккаунт?',
        loginLink: 'Войти',
        nameLabel: 'Имя и фамилия',
        emailLabel: 'Email',
        emailPlaceholder: 'name@example.com',
        passwordLabel: 'Пароль',
        passwordHint: 'Минимум 8 символов, заглавная и строчная буквы, цифра и спецсимвол',
        confirmPasswordLabel: 'Подтвердите пароль',
        submit: 'Зарегистрироваться',
        emailTaken: 'Аккаунт с таким email уже существует',
        failedFallback: 'Не удалось зарегистрироваться. Попробуйте ещё раз.',
      },
      forgotPassword: {
        title: 'Восстановление пароля',
        subtitle: 'Введите ваш email, и мы отправим ссылку для сброса пароля.',
        rememberPassword: 'Вспомнили пароль?',
        loginLink: 'Войти',
        backToLogin: 'Вернуться ко входу',
        emailLabel: 'Email',
        emailPlaceholder: 'name@example.com',
        submit: 'Отправить ссылку',
        failedFallback: 'Не удалось отправить ссылку для сброса.',
      },
      resetPassword: {
        title: 'Новый пароль',
        subtitle: 'Придумайте надёжный новый пароль для аккаунта.',
        backToLogin: 'Вернуться ко входу',
        missingToken: 'Токен сброса пароля не найден. Запросите новую ссылку.',
        emailLabel: 'Email',
        newPasswordLabel: 'Новый пароль',
        passwordHint: 'Минимум 8 символов, заглавная и строчная буквы, цифра и спецсимвол',
        confirmNewPasswordLabel: 'Повторите новый пароль',
        submit: 'Обновить пароль',
        successToast: 'Пароль успешно обновлён. Теперь вы можете войти.',
        failedFallback: 'Не удалось обновить пароль.',
      },
      validation: {
        passwordMin: 'Пароль должен содержать минимум 8 символов',
        passwordUpper: 'Пароль должен содержать минимум 1 заглавную букву',
        passwordLower: 'Пароль должен содержать минимум 1 строчную букву',
        passwordDigit: 'Пароль должен содержать минимум 1 цифру',
        passwordSpecial: 'Пароль должен содержать минимум 1 спецсимвол (напр. !@#$%)',
        nameMin: 'Имя должно содержать минимум 2 символа',
        invalidEmail: 'Введите корректный email',
        confirmPasswordRequired: 'Подтвердите пароль',
        passwordsMismatch: 'Пароли не совпадают',
        passwordRequired: 'Введите пароль',
      },
    },
    notFound: {
      title: 'Страница не найдена',
      description: 'Запрошенная страница не существует, была перемещена или адрес указан неверно.',
      backToDashboard: 'Вернуться в Dashboard',
      backToHome: 'На главную',
    },
    sharedReport: {
      loadingAria: 'Загрузка результата',
      notFoundTitle: 'Сертификат не найден',
      notFoundDescription: 'Эта ссылка не существует или была отозвана владельцем.',
      homeCta: 'Главная InterviewPilot AI',
      verifiedBadge: 'Подтверждённый результат ИИ-собеседования',
      shareLinkedIn: 'Поделиться в LinkedIn',
      summaryEyebrow: 'Резюме ИИ-интервьюера',
      completedFallback: 'Собеседование завершено',
      completedShort: 'Завершено',
      breakdownEyebrow: 'Разбор баллов по 5 критериям',
      strongPointsEyebrow: 'Сильные стороны',
      recommendedTopicsEyebrow: 'Рекомендуемые темы для изучения',
      selfCheckEyebrow: 'Проверьте себя',
      selfCheckTitle: 'А сколько баллов набрали бы вы на этом интервью?',
      selfCheckDescription:
        'Пройдите бесплатное голосовое или Live Coding собеседование с InterviewPilot AI и узнайте свой реальный уровень.',
      startFreeCta: 'Начать бесплатно',
      trackQuestionsCta: (typeLabel) => `Вопросы: ${typeLabel}`,
      scoreLabels: {
        technical: { label: 'Технические знания', max: 25 },
        communication: { label: 'Коммуникация', max: 20 },
        confidence: { label: 'Уверенность', max: 15 },
        problem_solving: { label: 'Решение задач', max: 20 },
        best_practices: { label: 'Best practices', max: 20 },
      },
      languageLabels: {
        az: 'Азербайджанский',
        en: 'English',
        ru: 'Русский',
      },
      verdicts: {
        excellent: 'Отличный результат',
        good: 'Хороший результат',
        average: 'Средний результат',
        completed: 'Практика завершена',
      },
    },
    trackPage: {
      breadcrumbHome: 'Главная',
      breadcrumbSuffix: 'Собеседование',
      simulatorBadge: (shortLabel) => `Симулятор ${shortLabel}`,
      voiceBadge: 'AZ · EN · RU Голосовое интервью',
      liveCodingBadge: 'С задачами Live Coding',
      startCta: (shortLabel) => `Начать ${shortLabel}-интервью бесплатно`,
      readGuideCta: 'Читать разбор идеальных ответов',
      focusEyebrow: 'Что проверяется?',
      focusHeading: (shortLabel) => `Ключевые темы ${shortLabel}, которые проверяет ИИ-интервьюер`,
      samplesEyebrow: 'Примеры вопросов',
      samplesHeading: (shortLabel) => `Типы вопросов на реальных ${shortLabel}-сессиях`,
      samplesSubtitle:
        'Во время живого интервью ИИ задаёт уточняющие вопросы по вашим ответам и подстраивается под проекты из вашего резюме.',
      sampleLabel: (index) => `Пример вопроса #${index}`,
      whatAiChecksLabel: 'Что оценивает ИИ: ',
      rubricEyebrow: '100-балльная оценка',
      rubricHeading: 'Прозрачный отчёт по 5 критериям после каждой сессии',
      maxScoreLabel: (max) => `Макс. ${max} б.`,
      rubricDimensions: [
        { name: 'Технические знания', max: 25, desc: 'Архитектура, внутреннее устройство языка и точность' },
        { name: 'Решение задач', max: 20, desc: 'Алгоритмы, Live Coding и обработка крайних случаев' },
        { name: 'Коммуникация', max: 20, desc: 'Структурированное и понятное объяснение мыслей' },
        { name: 'Best practices', max: 20, desc: 'Безопасность, тестирование и чистота кода' },
        { name: 'Уверенность', max: 15, desc: 'Последовательность и глубина в follow-up вопросах' },
      ],
      otherTracksEyebrow: 'Другие направления',
      otherTracksHeading: 'Изучите другие технические направления собеседований',
      otherTrackCardSubtitle: 'Симулятор и вопросы →',
      ctaTitle: (shortLabel) => `Проверьте свой уровень ${shortLabel} прямо сейчас`,
      ctaDescription:
        'Зарегистрируйтесь бесплатно, запустите первое ИИ-собеседование за 1 минуту и получите оценку из 100 баллов.',
      ctaButton: 'Начать бесплатную практику',
    },
    questionsHub: {
      eyebrow: 'Банк вопросов для собеседований',
      title: 'Вопросы на технических и HR-интервью, идеальные ответы и ловушки',
      subtitle:
        'Структурированные разборы самых частых вопросов по Backend, Frontend/React, System Design и HR. После чтения закрепите знания в живом интервью с ИИ.',
      topicsCount: (count) => `${count} ключевых тем`,
      readQaCta: 'Читать вопросы и ответы',
      goToSimulatorCta: 'Перейти в ИИ-симулятор →',
      liveSimEyebrow: 'Живая симуляция',
      liveSimHeading: 'Не ограничивайтесь чтением — ответьте голосом и узнайте балл',
      trackCardSuffix: 'Интервью',
      voiceAndLiveCoding: 'Голос + Live Coding',
      voiceAndScenario: 'Голос + Сценарии',
      startFreeCta: 'Начать бесплатное ИИ-интервью',
    },
    questionGuidePage: {
      backToHub: 'Весь банк вопросов',
      shortAnswerHeading: 'Краткий идеальный ответ',
      keyPointsHeading: 'Ключевые моменты для ответа',
      pitfallLabel: 'Частая ошибка: ',
      practiceEyebrow: 'Проверьте на практике',
      simulatorHeading: (shortLabel) =>
        shortLabel ? `ИИ-симулятор собеседования: ${shortLabel}` : 'ИИ-симулятор собеседования',
      simulatorDescription:
        'Ответьте на эти вопросы своими словами (голосом или текстом), и ИИ-интервьюер оценит вас по 100-балльной шкале.',
      startPracticeCta: 'Начать бесплатную практику',
      aboutSimulatorCta: 'О симуляторе',
      otherGuidesEyebrow: 'Другие гайды',
    },
    errors: {
      serverDefault: 'Произошла ошибка сервера. Попробуйте позже.',
      networkUnavailable: 'Не удалось подключиться к серверу. Проверьте соединение.',
      tooManyRequests: 'Слишком много попыток. Подождите немного и попробуйте снова.',
    },
    a11y: {
      notifications: 'Уведомления',
      close: 'Закрыть',
      overallScore: (score) => `Общий балл: ${score} / 100`,
      loadingStats: 'Загрузка статистики',
      loadingCharts: 'Загрузка графиков',
      loadingBadges: 'Загрузка достижений',
      loadingRecentInterviews: 'Загрузка последних собеседований',
    },
  },
}
