import type { PublicLocale } from './landingContent'

export type ContactCategory = 'bug' | 'feedback' | 'billing' | 'feature' | 'other'

export interface TroubleshootingItem {
  id: string
  category: 'audio' | 'interview' | 'account' | 'billing'
  title: string
  symptom: string
  steps: string[]
}

export interface TroubleshootingCopy {
  eyebrow: string
  title: string
  subtitle: string
  categories: Record<'all' | 'audio' | 'interview' | 'account' | 'billing', string>
  items: TroubleshootingItem[]
  stillStuckTitle: string
  stillStuckBody: string
  stillStuckCta: string
}

export interface ContactCopy {
  eyebrow: string
  title: string
  subtitle: string
  formTitle: string
  nameLabel: string
  namePlaceholder: string
  emailLabel: string
  emailPlaceholder: string
  categoryLabel: string
  categories: Record<ContactCategory, string>
  subjectLabel: string
  subjectPlaceholder: string
  pageUrlLabel: string
  pageUrlPlaceholder: string
  messageLabel: string
  messagePlaceholder: string
  submitBtn: string
  submittingBtn: string
  successTitle: string
  successBody: string
  sendAnotherBtn: string
  errorFallback: string
  validationMinMessage: string
  directTitle: string
  directEmailLabel: string
  directWhatsappLabel: string
  responseNote: string
  troubleshootingTitle: string
  troubleshootingBody: string
  troubleshootingCta: string
}

export const SUPPORT_EMAIL = 'aipilotinterview@gmail.com'
export const SUPPORT_WHATSAPP_NUMBER = '994554630820'
export const SUPPORT_WHATSAPP_DISPLAY = '+994 55 463 08 20'

export const TROUBLESHOOTING_CONTENT: Record<PublicLocale, TroubleshootingCopy> = {
  az: {
    eyebrow: 'Texniki Dəstək',
    title: 'Troubleshooting — Problemlərin Həlli',
    subtitle:
      'Mikrofon, səsli müsahibə, hesab girişi və ya Pro planla bağlı ən çox rastlaşılabilən hallar və addım-addım həll yolları.',
    categories: {
      all: 'Hamısı',
      audio: 'Səs və Mikrofon',
      interview: 'Müsahibə',
      account: 'Hesab və Giriş',
      billing: 'Pro Plan və CV',
    },
    items: [
      {
        id: 'mic-permission',
        category: 'audio',
        title: 'Mikrofon açılmır və ya icazə xətası verir',
        symptom: 'Səs yazma düyməsinə kliklədikdə mikrofon işə düşmür.',
        steps: [
          'Brauzerin ünvan sətrinin solundakı kilid (və ya tənzimləmə) işarəsinə klikləyin və "Mikrofon" icazəsini "İcazə ver" (Allow) edin.',
          'iOS Safari-də Settings → Safari → Microphone bölməsində icazənin açıq olduğunu yoxlayın.',
          'Başqa tətbiqin (Zoom, Discord, Telegram zəngi) mikrofonu məşğul etmədiyindən əmin olun.',
          'İcazəni dəyişdikdən sonra səhifəni yeniləyin (Refresh).',
        ],
      },
      {
        id: 'tts-no-sound',
        category: 'audio',
        title: 'AI müsahibəçinin səsi eşidilmir',
        symptom: 'Sual ekranda yazılır, amma səsli oxunmur.',
        steps: [
          'Müsahibə ekranının yuxarısındakı səs (Speaker) işarəsinin aktiv olduğunu yoxlayın.',
          'Brauzerlər ilk klikdən əvvəl avtomatik səsi bloklaya bilər — ekranda istənilən yerə bir dəfə klikləyin və ya sualın altındakı "Səsləndir" düyməsini basın.',
          'Səsli müsahibə (STT + TTS) funksiyasının Pro plana daxil olduğunu nəzərə alın.',
          'Telefon və ya kompüterin səs səviyyəsini və qulaqlıq çıxışını yoxlayın.',
        ],
      },
      {
        id: 'stt-empty',
        category: 'audio',
        title: 'Səs yazısı tanınmır və ya boş qayıdır',
        symptom: 'Danışdıqdan sonra "Səs tanınmadı" bildirişi çıxır.',
        steps: [
          'Müsahibəyə başlamazdan əvvəl seçdiyiniz dilin (AZ / EN / RU) danışdığınız dillə eyni olduğundan əmin olun.',
          'Ən azı 2–3 saniyə aydın və mikrofona yaxın danışın — çox qısa yazılar filtrdən keçmir.',
          'Hands-free rejimdə 2 saniyə səssizlikdən sonra yazı avtomatik göndərilir; istəsəniz manual düymə ilə idarə edə bilərsiniz.',
        ],
      },
      {
        id: 'interview-interrupted',
        category: 'interview',
        title: 'Müsahibə zamanı internet kəsildi və ya səhifə bağlandı',
        symptom: 'Müsahibə yarımçıq qalıb və ya AI cavabı donub.',
        steps: [
          'Narahat olmayın — bütün sual və cavablarınız avtomatik yadda saxlanılır.',
          'Dashboard-a qayıdın və yuxarıdakı "Davam et" (Resume) bannerindən eyni müsahibəyə qaldığınız yerdən davam edin.',
          'Əgər sessiya vaxtı bitibsə, səhifəni yeniləyib yenidən daxil olun.',
        ],
      },
      {
        id: 'email-verification',
        category: 'account',
        title: 'Təsdiq və ya şifrə bərpa e-poçtu gəlmir',
        symptom: 'Qeydiyyatdan və ya şifrə sıfırlamadan sonra e-poçt inbox-da görünmür.',
        steps: [
          'Spam / Junk və Promotions qovluqlarını yoxlayın.',
          'Qeydiyyat zamanı e-poçt ünvanını düzgün yazdığınızdan əmin olun.',
          '1–2 dəqiqə gözləyib "Yenidən göndər" düyməsinə klikləyin.',
          'Hələ də gəlmirsə, Əlaqə səhifəsindən e-poçt ünvanınızı bizə yazın.',
        ],
      },
      {
        id: 'cv-pro-limits',
        category: 'billing',
        title: 'CV yüklənmir və ya Pro plan görünmür',
        symptom: 'PDF yükləmə xətası və ya ödənişdən sonra plan yenilənməyib.',
        steps: [
          'CV faylı mütləq PDF formatında və maksimum 5 MB ölçüsündə olmalıdır.',
          'Yalnız şəkil kimi skan olunmuş PDF-lərdə mətn oxunmaya bilər — mətn əsaslı PDF istifadə edin.',
          'WhatsApp üzərindən Pro plan ödənişi etdikdən sonra aktivasiya tamamlandıqda səhifəni yeniləyin; gecikmə olarsa bizə yazın.',
        ],
      },
    ],
    stillStuckTitle: 'Probleminiz hələ də həll olunmadı?',
    stillStuckBody:
      'İradınızı, qarşılaşdığınız xətanı və ya təklifinizi birbaşa bizə göndərin — mesajınız dərhal komandamıza çatır.',
    stillStuckCta: 'Əlaqə / İrad bildir',
  },
  en: {
    eyebrow: 'Support & Help',
    title: 'Troubleshooting Guide',
    subtitle:
      'Quick step-by-step solutions for the most common microphone, voice playback, interview session, account, and Pro plan issues.',
    categories: {
      all: 'All',
      audio: 'Audio & Mic',
      interview: 'Interview',
      account: 'Account & Auth',
      billing: 'Pro Plan & CV',
    },
    items: [
      {
        id: 'mic-permission',
        category: 'audio',
        title: 'Microphone is not starting or permission is denied',
        symptom: 'Clicking the record button does not capture audio.',
        steps: [
          'Click the lock / site-settings icon in your browser address bar and set Microphone to Allow.',
          'On iOS Safari, check Settings → Safari → Microphone and ensure access is enabled.',
          'Make sure no other app (Zoom, Discord, phone call) is currently holding your microphone.',
          'Refresh the page after changing browser permissions.',
        ],
      },
      {
        id: 'tts-no-sound',
        category: 'audio',
        title: 'Cannot hear the AI interviewer voice',
        symptom: 'Questions appear as text, but no audio plays.',
        steps: [
          'Ensure the speaker toggle in the top bar of the interview room is enabled.',
          'Browsers may block autoplay before a user gesture — click anywhere on the page or tap the Replay icon on a message.',
          'Voice interview features (STT + TTS) are included in the Pro plan.',
          'Check your device volume and active audio output device.',
        ],
      },
      {
        id: 'stt-empty',
        category: 'audio',
        title: 'Speech is not recognized or returns empty',
        symptom: 'You see a "Speech not recognized" notice after recording.',
        steps: [
          'Make sure the selected interview language (AZ / EN / RU) matches the language you are speaking.',
          'Speak clearly for at least 2–3 seconds close to your microphone — very short clips are filtered out.',
          'In hands-free mode, recording auto-submits after 2 seconds of silence; you can switch to manual recording anytime.',
        ],
      },
      {
        id: 'interview-interrupted',
        category: 'interview',
        title: 'Connection dropped or tab closed mid-interview',
        symptom: 'Your interview was interrupted before finishing.',
        steps: [
          'Don’t worry — all questions and answers are saved automatically.',
          'Return to the Dashboard and click the Resume banner at the top to pick up right where you left off.',
          'If your session expired, refresh the page and sign back in.',
        ],
      },
      {
        id: 'email-verification',
        category: 'account',
        title: 'Verification or password reset email did not arrive',
        symptom: 'No email appears in your inbox after signing up or resetting your password.',
        steps: [
          'Check your Spam, Junk, and Promotions folders.',
          'Double-check that your email address was spelled correctly.',
          'Wait 1–2 minutes and click "Resend verification".',
          'If it still does not arrive, reach out via the Contact page with your account email.',
        ],
      },
      {
        id: 'cv-pro-limits',
        category: 'billing',
        title: 'CV upload fails or Pro plan is not active yet',
        symptom: 'PDF upload error or plan still shows Free after payment.',
        steps: [
          'Your CV must be a PDF file under 5 MB.',
          'Scanned image-only PDFs may not contain extractable text — export a text-based PDF from Word, Google Docs, or Canva.',
          'After completing WhatsApp payment for Pro, refresh the page once activation is confirmed; contact us if there is any delay.',
        ],
      },
    ],
    stillStuckTitle: 'Still having trouble?',
    stillStuckBody:
      'Send us your bug report, complaint, or suggestion directly — your message goes straight to our support inbox.',
    stillStuckCta: 'Contact Us',
  },
  ru: {
    eyebrow: 'Поддержка',
    title: 'Решение проблем (Troubleshooting)',
    subtitle:
      'Пошаговые решения самых частых вопросов по микрофону, озвучке, прохождению интервью, аккаунту и Pro-плану.',
    categories: {
      all: 'Все',
      audio: 'Звук и микрофон',
      interview: 'Интервью',
      account: 'Аккаунт и вход',
      billing: 'Pro-план и CV',
    },
    items: [
      {
        id: 'mic-permission',
        category: 'audio',
        title: 'Микрофон не включается или нет разрешения',
        symptom: 'При нажатии на запись звук не записывается.',
        steps: [
          'Нажмите на значок замка в адресной строке браузера и выберите «Разрешить» для микрофона.',
          'На iOS Safari проверьте Настройки → Safari → Микрофон.',
          'Убедитесь, что микрофон не занят другим приложением (Zoom, Discord, звонок).',
          'После изменения разрешений обновите страницу.',
        ],
      },
      {
        id: 'tts-no-sound',
        category: 'audio',
        title: 'Не слышно голос ИИ-интервьюера',
        symptom: 'Текст вопроса появляется, но озвучка не воспроизводится.',
        steps: [
          'Проверьте, включён ли значок динамика в верхней панели комнаты интервью.',
          'Браузер может блокировать автовоспроизведение до первого клика — кликните по странице или нажмите кнопку повтора у вопроса.',
          'Голосовое интервью (STT + TTS) доступно на тарифе Pro.',
          'Проверьте громкость устройства и выбранное аудиоустройство.',
        ],
      },
      {
        id: 'stt-empty',
        category: 'audio',
        title: 'Речь не распознаётся или текст пустой',
        symptom: 'После записи появляется уведомление «Речь не распознана».',
        steps: [
          'Убедитесь, что выбранный язык интервью (AZ / EN / RU) совпадает с языком, на котором вы говорите.',
          'Говорите чётко минимум 2–3 секунды ближе к микрофону — слишком короткие фрагменты отфильтровываются.',
          'В режиме hands-free запись отправляется автоматически после 2 секунд тишины; при желании используйте ручной режим.',
        ],
      },
      {
        id: 'interview-interrupted',
        category: 'interview',
        title: 'Пропал интернет или закрылась вкладка во время интервью',
        symptom: 'Сессия прервалась до завершения.',
        steps: [
          'Все ваши вопросы и ответы сохраняются автоматически.',
          'Перейдите в Dashboard и нажмите «Продолжить» на верхнем баннере, чтобы вернуться к текущему интервью.',
          'Если сессия истекла, обновите страницу и войдите снова.',
        ],
      },
      {
        id: 'email-verification',
        category: 'account',
        title: 'Не приходит письмо подтверждения или сброса пароля',
        symptom: 'Письмо отсутствует во входящих.',
        steps: [
          'Проверьте папки «Спам» и «Промоакции».',
          'Убедитесь, что адрес электронной почты указан без опечаток.',
          'Подождите 1–2 минуты и нажмите «Отправить повторно».',
          'Если письма всё ещё нет, напишите нам через страницу Контакты.',
        ],
      },
      {
        id: 'cv-pro-limits',
        category: 'billing',
        title: 'Не загружается резюме (CV) или не активирован Pro',
        symptom: 'Ошибка загрузки PDF или статус плана не обновился.',
        steps: [
          'Резюме должно быть в формате PDF размером не более 5 МБ.',
          'Отсканированные PDF-картинки могут не распознаваться — экспортируйте текстовый PDF.',
          'После оплаты Pro через WhatsApp и подтверждения активации обновите страницу; при задержке напишите нам.',
        ],
      },
    ],
    stillStuckTitle: 'Проблема не решилась?',
    stillStuckBody:
      'Отправьте нам сообщение об ошибке, замечание или предложение — оно сразу придёт на нашу почту поддержки.',
    stillStuckCta: 'Связаться с нами',
  },
}

export const CONTACT_CONTENT: Record<PublicLocale, ContactCopy> = {
  az: {
    eyebrow: 'Əlaqə və İradlar',
    title: 'Bizimlə Əlaqə',
    subtitle:
      'İradınız, qarşılaşdığınız texniki problem, təklifiniz və ya sualınız varsa aşağıdakı formdan yazın — mesajınız birbaşa e-poçtumuza çatacaq.',
    formTitle: 'Mesaj göndər',
    nameLabel: 'Adınız',
    namePlaceholder: 'Məs: İslam Cabarlı',
    emailLabel: 'E-poçt ünvanınız',
    emailPlaceholder: 'you@example.com',
    categoryLabel: 'Müraciət növü',
    categories: {
      bug: 'Texniki problem / Bug',
      feedback: 'İrad / Rəy',
      billing: 'Ödəniş / Pro plan',
      feature: 'Yeni funksiya təklifi',
      other: 'Digər',
    },
    subjectLabel: 'Mövzu',
    subjectPlaceholder: 'Qısa başlıq yazın',
    pageUrlLabel: 'Səhifə linki (istəyə bağlı)',
    pageUrlPlaceholder: 'Məs: /interview və ya /billing',
    messageLabel: 'Mesajınız',
    messagePlaceholder: 'İradınızı və ya problemi ətraflı təsvir edin...',
    submitBtn: 'Mesajı göndər',
    submittingBtn: 'Göndərilir...',
    successTitle: 'Mesajınız göndərildi!',
    successBody:
      'Təşəkkür edirik! Müraciətiniz aipilotinterview@gmail.com ünvanına çatdırıldı. Ən qısa zamanda sizə cavab verəcəyik.',
    sendAnotherBtn: 'Yeni mesaj göndər',
    errorFallback: 'Mesaj göndərilə bilmədi. Zəhmət olmasa birbaşa aipilotinterview@gmail.com ünvanına yazın.',
    validationMinMessage: 'Mesaj ən azı 10 simvol olmalıdır.',
    directTitle: 'Birbaşa əlaqə',
    directEmailLabel: 'E-poçt',
    directWhatsappLabel: 'WhatsApp dəstək',
    responseNote: 'Adətən 24 saat ərzində cavab veririk.',
    troubleshootingTitle: 'Sürətli həll axtarırsınız?',
    troubleshootingBody:
      'Mikrofon, səsli müsahibə, giriş və ya CV ilə bağlı tez-tez yaranan problemlərin həllini yoxlayın.',
    troubleshootingCta: 'Troubleshooting səhifəsinə bax',
  },
  en: {
    eyebrow: 'Contact & Feedback',
    title: 'Get in Touch',
    subtitle:
      'Have a bug report, complaint, feature request, or question? Send us a message below and it will be delivered directly to our inbox.',
    formTitle: 'Send a message',
    nameLabel: 'Your name',
    namePlaceholder: 'e.g. Alex Johnson',
    emailLabel: 'Your email',
    emailPlaceholder: 'you@example.com',
    categoryLabel: 'Category',
    categories: {
      bug: 'Bug / Technical issue',
      feedback: 'Feedback / Complaint',
      billing: 'Billing / Pro plan',
      feature: 'Feature request',
      other: 'Other',
    },
    subjectLabel: 'Subject',
    subjectPlaceholder: 'Short summary of your message',
    pageUrlLabel: 'Page URL (optional)',
    pageUrlPlaceholder: 'e.g. /interview or /billing',
    messageLabel: 'Message',
    messagePlaceholder: 'Describe your feedback or issue in detail...',
    submitBtn: 'Send message',
    submittingBtn: 'Sending...',
    successTitle: 'Message sent!',
    successBody:
      'Thank you! Your message has been delivered to aipilotinterview@gmail.com. We will get back to you as soon as possible.',
    sendAnotherBtn: 'Send another message',
    errorFallback: 'Could not send message. Please email aipilotinterview@gmail.com directly.',
    validationMinMessage: 'Message must be at least 10 characters.',
    directTitle: 'Direct channels',
    directEmailLabel: 'Email',
    directWhatsappLabel: 'WhatsApp support',
    responseNote: 'We typically reply within 24 hours.',
    troubleshootingTitle: 'Looking for a quick fix?',
    troubleshootingBody:
      'Check our step-by-step troubleshooting guide for microphone, voice playback, login, and CV issues.',
    troubleshootingCta: 'Open Troubleshooting Guide',
  },
  ru: {
    eyebrow: 'Контакты и отзывы',
    title: 'Связаться с нами',
    subtitle:
      'Есть замечание, ошибка, предложение или вопрос? Напишите нам через форму ниже — сообщение сразу придёт на нашу почту.',
    formTitle: 'Отправить сообщение',
    nameLabel: 'Ваше имя',
    namePlaceholder: 'Например: Алексей Иванов',
    emailLabel: 'Ваш e-mail',
    emailPlaceholder: 'you@example.com',
    categoryLabel: 'Категория',
    categories: {
      bug: 'Ошибка / Техническая проблема',
      feedback: 'Замечание / Отзыв',
      billing: 'Оплата / Pro-план',
      feature: 'Предложение функции',
      other: 'Другое',
    },
    subjectLabel: 'Тема',
    subjectPlaceholder: 'Краткий заголовок',
    pageUrlLabel: 'Ссылка на страницу (необязательно)',
    pageUrlPlaceholder: 'Например: /interview или /billing',
    messageLabel: 'Сообщение',
    messagePlaceholder: 'Подробно опишите замечание или проблему...',
    submitBtn: 'Отправить сообщение',
    submittingBtn: 'Отправка...',
    successTitle: 'Сообщение отправлено!',
    successBody:
      'Спасибо! Ваше сообщение доставлено на aipilotinterview@gmail.com. Мы ответим вам в ближайшее время.',
    sendAnotherBtn: 'Отправить ещё одно сообщение',
    errorFallback: 'Не удалось отправить сообщение. Пожалуйста, напишите напрямую на aipilotinterview@gmail.com.',
    validationMinMessage: 'Сообщение должно содержать не менее 10 символов.',
    directTitle: 'Прямые контакты',
    directEmailLabel: 'Эл. почта',
    directWhatsappLabel: 'Поддержка в WhatsApp',
    responseNote: 'Обычно мы отвечаем в течение 24 часов.',
    troubleshootingTitle: 'Ищете быстрое решение?',
    troubleshootingBody:
      'Посмотрите руководство по решению частых проблем с микрофоном, звуком, входом и резюме.',
    troubleshootingCta: 'Открыть Troubleshooting',
  },
}
