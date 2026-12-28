// ╔══════════════════════════════════════════════════════════════════════╗
// ║                 🌍  GREEN SCIENCE — TRANSLATIONS (i18n)             ║
// ║                                                                      ║
// ║  All UI labels organized by section.                                 ║
// ║  Each key = { en: '...', fr: '...', ar: '...' }                     ║
// ║                                                                      ║
// ║  HOW TO EDIT:                                                        ║
// ║  1. Find the section you want to change                              ║
// ║  2. Edit the text in the language you need                           ║
// ║  3. Keep all 3 languages consistent                                  ║
// ╚══════════════════════════════════════════════════════════════════════╝


const i18n = {
  en: {

    // ── Branding & Header ──
    siteName:         'Green Science - العلوم الخضراء',
    badge:            'Free & Open Learning Platform',
    heroTitle:        'Green Science',
    heroSub:          'Free science courses, quizzes, and study materials. Soil science, plant nutrition, climatology and more.',
    footerLink:       'Visit our channel',

    // ── Navigation ──
    modulesLabel:     'Available Modules',
    subModulesLabel:  'Sub-modules',
    topicsLabel:      'Topics',
    viewModule:       'Open',
    backHome:         'All Modules',
    backModule:       'Back',

    // ── Counters ──
    topicCount:       '{n} topics',
    quizCount:        '{n} quizzes',
    bookCount:        '{n} books',

    // ── Section Titles ──
    //    Change these to rename any section across the site
    explanationTitle: 'Explanation',
    videoSection:     'Video Course',
    courseSection:     'Course',
    exercisesSection: 'Exercises (TD & TP)',
    quizSection:      'Quizzes',
    booksSection:     'Books & References',
    appsLabel:        'Our Apps',

    // ── Exercise Type Badges ──
    tdLabel:          'TD',
    tpLabel:          'TP',
    otherLabel:       'Other',

    // ── Content States ──
    videoSoon:        'Video coming soon',
    noContent:        'Content coming soon',
    download:         'Download',

    // ── Quiz & Book Details ──
    questions:        'questions',
    chapters:         'chapters',
    bookBy:           'by',

    // ── Video & Playlist ──
    watchPlaylist:    'Watch Full Playlist on YouTube',
    watchVideo:       'Watch Explanation',

    // ── Apps Section ──
    videoLabel:       'How It Works',
    videoDesc:        'Watch this short tutorial to learn how to download quiz files, import them into the app, and start learning.',
    promoTitle:       'Get the App',
    promoDesc:        'Download Green Science Quiz on Google Play and start learning today.',

    // ── Collapsible Controls ──
    showMore:         'Read More',
    showLess:         'Show Less',

    // ── Search ──
    searchPlaceholder: 'Search modules, topics, books, quizzes...',
    searchNoResults:   'No results found',
    searchHint:        'Start typing to search',

    // ── Search Category Labels ──
    catModule:        'Module',
    catSubModule:     'Sub-module',
    catTopic:         'Topic',
    catBook:          'Book',
    catCourse:        'Course',
    catQuiz:          'Quiz',
    catExercise:      'Exercise',

    // ── News & Events ──
    newsTitle:         'News & Events',
    newsVideo:         'Video',
    newsApp:           'App',
    newsSeminar:       'Seminar',
    newsResult:        'Results',
    newsEvent:         'Event',
    newsUpdate:        'Update',
    newsNews:          'News',
    newsMore:          'Show more',
    newsLess:          'Show less',
    newsReadMore:      'Read more',
    newsViewAll:       'View all news',
    newsAllTitle:      'All News & Events',
    newsSearchPh:      'Search news...',
    newsFilterAll:     'All',
    newsNoResults:     'No news matching your search.',
    newsDeadline:      'Deadline',
    bookmarksTitle:    'Bookmarks',
    bookmarkAdd:       'Add to bookmarks',
    bookmarkRemove:    'Remove bookmark',
    bookmarkLimitMsg:  'Bookmark limit reached (9). Remove one to add more.',
    progressLabel:     'progress',
    pageOf:            'of',
    pagePrev:          'Previous',
    pageNext:          'Next',
    servicesTitle:     'Our Services',
    servicesDesc:      'Professional academic services to support your educational journey.',
    servicesComingSoon:'Coming Soon',
    serviceFeatures:   'What you get',
    servicesCtaTitle:  'Need a Custom Service?',
    servicesCtaDesc:   'Have a specific project in mind? Reach out and let\'s discuss how we can help.',
    contactFormName:   'Your name',
    contactFormEmail:  'Your email',
    contactFormSubject:'Subject',
    contactFormMsg:    'Describe your project or request...',
    contactFormSend:   'Send Message',
    contactFormSent:   'Message sent! We\'ll respond soon.',
    contactOrReach:    'Or reach us directly',
    servicesBannerDesc:'Presentations, data analysis, tutoring & more',
    servicesChoose:    'Choose a Service',
    svcSample:         'Sample',
    svcTutorial:       'Tutorial',
    explFontSmaller:   'Smaller text',
    explFontBigger:    'Larger text',
    explCopy:          'Copy text',
    explCopied:        'Text copied!',

    // ── Recently Visited ──
    recentlyVisited:   'Recently Visited',

    // ── Announcement ──
    //    (announcement text is set in config.js, not here)

    // ── Table of Contents ──
    tocTitle:          'Table of Contents',

    // ── Contact ──
    contactTitle:      'Contact',
    booksViewAll:      'View all books',
    booksAllTitle:     'All Books & References',
    booksSearchPh:     'Search books...',
    booksNoResults:    'No books matching your search.',

    // ── Quick Access ──
    quickAccessLabel:  'Explore',
    quickBooks:        'All Books',
    quickQuizzes:      'All Quizzes',
    quickNews:         'News & Events',
    quickApps:         'Our Apps',

    // ── Quiz Page ──
    quizzesAllTitle:   'All Quizzes',
    quizzesSearchPh:   'Search quizzes...',
    quizzesNoResults:  'No quizzes matching your search.',
    quizzesViewAll:    'View all quizzes',
    quizQuestions:     'questions',
    quizChapters:      'chapters',

    // ── Module Categories ──
    catFilterAll:      'All',
    catEarthEnv:       'Earth & Environment',
    catLifeSci:        'Life Sciences',
    catFundamental:    'Fundamental Sciences',
    catTechComp:       'Technology & Computing',
    catResearch:       'Research & Academic Skills',

    // ── Module Pinning ──
    viewAllModules:    'View All Modules',
    allModulesTitle:   'All Modules',
    allModulesSearch:  'Search modules...',
    noModulesFound:    'No modules matching your search.',
    modulesTotal:      'modules',
    collapseAll:       'Collapse All',
    expandAll:         'Expand All',

    // ── Theme ──
    themeLight:        'Light mode',
    themeDark:         'Dark mode',

    // ── Apps page ──
    viewAllApps:       'View all apps',
    allAppsTitle:      'All Apps',
    allAppsDesc:       'Free tools to help you study and research.',

    // ── Coming soon ──
    comingSoonTitle:   'Coming soon',
    comingSoonDesc:    'We are preparing this content. Follow us on YouTube and Facebook to be notified when it is published.',

    // ── Contact form ──
    contactFormSending:  'Sending…',
    contactFormInvalid:  'Please fill in your name, a valid email and your message.',
    contactFormFallback: 'Could not send automatically — your email app has been opened. You can also write to us directly:',
  },


  fr: {

    // ── Branding & Header ──
    siteName:         'Green Science - العلوم الخضراء',
    badge:            'Plateforme d\'apprentissage gratuite',
    heroTitle:        'Green Science',
    heroSub:          'Cours de sciences gratuits, quiz et supports d\'étude. Science du sol, nutrition végétale, climatologie et plus.',
    footerLink:       'Visitez notre chaîne',

    // ── Navigation ──
    modulesLabel:     'Modules Disponibles',
    subModulesLabel:  'Sous-modules',
    topicsLabel:      'Sujets',
    viewModule:       'Ouvrir',
    backHome:         'Tous les modules',
    backModule:       'Retour',

    // ── Counters ──
    topicCount:       '{n} sujets',
    quizCount:        '{n} quiz',
    bookCount:        '{n} livres',

    // ── Section Titles ──
    explanationTitle: 'Explication',
    videoSection:     'Cours Vidéo',
    courseSection:     'Cours',
    exercisesSection: 'Exercices (TD & TP)',
    quizSection:      'Quiz',
    booksSection:     'Livres & Références',
    appsLabel:        'Nos Applications',

    // ── Exercise Type Badges ──
    tdLabel:          'TD',
    tpLabel:          'TP',
    otherLabel:       'Autre',

    // ── Content States ──
    videoSoon:        'Vidéo bientôt disponible',
    noContent:        'Contenu bientôt disponible',
    download:         'Télécharger',

    // ── Quiz & Book Details ──
    questions:        'questions',
    chapters:         'chapitres',
    bookBy:           'par',

    // ── Video & Playlist ──
    watchPlaylist:    'Voir la playlist complète sur YouTube',
    watchVideo:       'Voir l\'explication',

    // ── Apps Section ──
    videoLabel:       'Comment ça marche',
    videoDesc:        'Regardez ce court tutoriel pour apprendre comment télécharger les fichiers quiz, les importer dans l\'application et commencer à apprendre.',
    promoTitle:       'Obtenez l\'application',
    promoDesc:        'Téléchargez Green Science Quiz sur Google Play et commencez à apprendre aujourd\'hui.',

    // ── Collapsible Controls ──
    showMore:         'Lire la suite',
    showLess:         'Réduire',

    // ── Search ──
    searchPlaceholder: 'Rechercher modules, sujets, livres, quiz...',
    searchNoResults:   'Aucun résultat trouvé',
    searchHint:        'Commencez à taper pour rechercher',

    // ── Search Category Labels ──
    catModule:        'Module',
    catSubModule:     'Sous-module',
    catTopic:         'Sujet',
    catBook:          'Livre',
    catCourse:        'Cours',
    catQuiz:          'Quiz',
    catExercise:      'Exercice',

    // ── News & Events ──
    newsTitle:         'Actualités & Événements',
    newsVideo:         'Vidéo',
    newsApp:           'Application',
    newsSeminar:       'Séminaire',
    newsResult:        'Résultats',
    newsEvent:         'Événement',
    newsUpdate:        'Mise à jour',
    newsNews:          'Actualité',
    newsMore:          'Voir plus',
    newsLess:          'Voir moins',
    newsReadMore:      'Lire la suite',
    newsViewAll:       'Voir toutes les actualités',
    newsAllTitle:      'Toutes les actualités',
    newsSearchPh:      'Rechercher...',
    newsFilterAll:     'Tout',
    newsNoResults:     'Aucune actualité correspondante.',
    newsDeadline:      'Date limite',
    bookmarksTitle:    'Favoris',
    bookmarkAdd:       'Ajouter aux favoris',
    bookmarkRemove:    'Supprimer le favori',
    bookmarkLimitMsg:  'Limite de favoris atteinte (9). Supprimez-en un pour en ajouter.',
    progressLabel:     'progression',
    pageOf:            'sur',
    pagePrev:          'Précédent',
    pageNext:          'Suivant',
    servicesTitle:     'Nos Services',
    servicesDesc:      'Services académiques professionnels pour accompagner votre parcours éducatif.',
    servicesComingSoon:'Bientôt disponible',
    serviceFeatures:   'Ce que vous obtenez',
    servicesCtaTitle:  'Besoin d\'un service personnalisé ?',
    servicesCtaDesc:   'Vous avez un projet spécifique ? Contactez-nous pour en discuter.',
    contactFormName:   'Votre nom',
    contactFormEmail:  'Votre email',
    contactFormSubject:'Sujet',
    contactFormMsg:    'Décrivez votre projet ou demande...',
    contactFormSend:   'Envoyer le message',
    contactFormSent:   'Message envoyé ! Nous répondrons bientôt.',
    contactOrReach:    'Ou contactez-nous directement',
    servicesBannerDesc:'Présentations, analyse de données, cours particuliers & plus',
    servicesChoose:    'Choisir un service',
    svcSample:         'Exemple',
    svcTutorial:       'Tutoriel',
    explFontSmaller:   'Réduire le texte',
    explFontBigger:    'Agrandir le texte',
    explCopy:          'Copier le texte',
    explCopied:        'Texte copié !',

    // ── Recently Visited ──
    recentlyVisited:   'Récemment consultés',

    // ── Table of Contents ──
    tocTitle:          'Table des matières',

    // ── Contact ──
    contactTitle:      'Contact',
    booksViewAll:      'Voir tous les livres',
    booksAllTitle:     'Tous les livres et références',
    booksSearchPh:     'Rechercher des livres...',
    booksNoResults:    'Aucun livre correspondant.',

    // ── Quick Access ──
    quickAccessLabel:  'Explorer',
    quickBooks:        'Tous les livres',
    quickQuizzes:      'Tous les quiz',
    quickNews:         'Actualités',
    quickApps:         'Nos applications',

    // ── Quiz Page ──
    quizzesAllTitle:   'Tous les quiz',
    quizzesSearchPh:   'Rechercher des quiz...',
    quizzesNoResults:  'Aucun quiz correspondant.',
    quizzesViewAll:    'Voir tous les quiz',
    quizQuestions:     'questions',
    quizChapters:      'chapitres',

    // ── Module Categories ──
    catFilterAll:      'Tout',
    catEarthEnv:       'Terre & Environnement',
    catLifeSci:        'Sciences de la Vie',
    catFundamental:    'Sciences Fondamentales',
    catTechComp:       'Technologie & Informatique',
    catResearch:       'Recherche & Compétences Académiques',

    // ── Module Pinning ──
    viewAllModules:    'Voir tous les modules',
    allModulesTitle:   'Tous les modules',
    allModulesSearch:  'Rechercher des modules...',
    noModulesFound:    'Aucun module correspondant.',
    modulesTotal:      'modules',
    collapseAll:       'Tout réduire',
    expandAll:         'Tout développer',

    // ── Theme ──
    themeLight:        'Mode clair',
    themeDark:         'Mode sombre',

    // ── Apps page ──
    viewAllApps:       'Voir toutes les applications',
    allAppsTitle:      'Toutes les applications',
    allAppsDesc:       'Des outils gratuits pour vous aider à étudier et à faire de la recherche.',

    // ── Coming soon ──
    comingSoonTitle:   'Bientôt disponible',
    comingSoonDesc:    'Nous préparons ce contenu. Suivez-nous sur YouTube et Facebook pour être informé de sa publication.',

    // ── Contact form ──
    contactFormSending:  'Envoi en cours…',
    contactFormInvalid:  'Veuillez indiquer votre nom, un email valide et votre message.',
    contactFormFallback: 'Envoi automatique impossible — votre application de messagerie a été ouverte. Vous pouvez aussi nous écrire directement :',
  },


  ar: {

    // ── Branding & Header ──
    siteName:         'Green Science - العلوم الخضراء',
    badge:            'منصة تعليمية مجانية',
    heroTitle:        'Green Science',
    heroSub:          'دورات علمية مجانية، اختبارات ومواد دراسية. علم التربة، تغذية النبات، علم المناخ والمزيد.',
    footerLink:       'زوروا قناتنا',

    // ── Navigation ──
    modulesLabel:     'الوحدات المتوفرة',
    subModulesLabel:  'الوحدات الفرعية',
    topicsLabel:      'المواضيع',
    viewModule:       'فتح',
    backHome:         'جميع الوحدات',
    backModule:       'رجوع',

    // ── Counters ──
    topicCount:       '{n} مواضيع',
    quizCount:        '{n} اختبارات',
    bookCount:        '{n} كتب',

    // ── Section Titles ──
    explanationTitle: 'الشرح',
    videoSection:     'دورة فيديو',
    courseSection:     'الدروس',
    exercisesSection: 'تمارين (TD & TP)',
    quizSection:      'الاختبارات',
    booksSection:     'الكتب والمراجع',
    appsLabel:        'تطبيقاتنا',

    // ── Exercise Type Badges ──
    tdLabel:          'TD',
    tpLabel:          'TP',
    otherLabel:       'أخرى',

    // ── Content States ──
    videoSoon:        'الفيديو قريباً',
    noContent:        'المحتوى قريباً',
    download:         'تحميل',

    // ── Quiz & Book Details ──
    questions:        'سؤال',
    chapters:         'فصول',
    bookBy:           'تأليف',

    // ── Video & Playlist ──
    watchPlaylist:    'شاهد قائمة التشغيل الكاملة على يوتيوب',
    watchVideo:       'شاهد الشرح',

    // ── Apps Section ──
    videoLabel:       'كيف يعمل',
    videoDesc:        'شاهد هذا الفيديو القصير لتتعلم كيفية تحميل ملفات الاختبار واستيرادها في التطبيق والبدء في التعلم.',
    promoTitle:       'حمّل التطبيق',
    promoDesc:        'حمّل Green Science Quiz من Google Play وابدأ التعلم اليوم.',

    // ── Collapsible Controls ──
    showMore:         'اقرأ المزيد',
    showLess:         'عرض أقل',

    // ── Search ──
    searchPlaceholder: 'ابحث في الوحدات، المواضيع، الكتب، الاختبارات...',
    searchNoResults:   'لا توجد نتائج',
    searchHint:        'ابدأ الكتابة للبحث',

    // ── Search Category Labels ──
    catModule:        'وحدة',
    catSubModule:     'وحدة فرعية',
    catTopic:         'موضوع',
    catBook:          'كتاب',
    catCourse:        'درس',
    catQuiz:          'اختبار',
    catExercise:      'تمرين',

    // ── News & Events ──
    newsTitle:         'الأخبار والأحداث',
    newsVideo:         'فيديو',
    newsApp:           'تطبيق',
    newsSeminar:       'ملتقى',
    newsResult:        'نتائج',
    newsEvent:         'حدث',
    newsUpdate:        'تحديث',
    newsNews:          'خبر',
    newsMore:          'عرض المزيد',
    newsLess:          'عرض أقل',
    newsReadMore:      'اقرأ المزيد',
    newsViewAll:       'عرض جميع الأخبار',
    newsAllTitle:      'جميع الأخبار والأحداث',
    newsSearchPh:      'بحث في الأخبار...',
    newsFilterAll:     'الكل',
    newsNoResults:     'لا توجد أخبار مطابقة لبحثك.',
    newsDeadline:      'آخر أجل',
    bookmarksTitle:    'المفضلة',
    bookmarkAdd:       'إضافة إلى المفضلة',
    bookmarkRemove:    'إزالة من المفضلة',
    bookmarkLimitMsg:  'تم بلوغ الحد الأقصى (9). احذف واحدة لإضافة المزيد.',
    progressLabel:     'التقدم',
    pageOf:            'من',
    pagePrev:          'السابق',
    pageNext:          'التالي',
    servicesTitle:     'خدماتنا',
    servicesDesc:      'خدمات أكاديمية احترافية لدعم مسيرتك التعليمية.',
    servicesComingSoon:'قريباً',
    serviceFeatures:   'ما ستحصل عليه',
    servicesCtaTitle:  'تحتاج خدمة مخصصة؟',
    servicesCtaDesc:   'لديك مشروع محدد؟ تواصل معنا ودعنا نناقش كيف يمكننا مساعدتك.',
    contactFormName:   'اسمك',
    contactFormEmail:  'بريدك الإلكتروني',
    contactFormSubject:'الموضوع',
    contactFormMsg:    'صف مشروعك أو طلبك...',
    contactFormSend:   'إرسال الرسالة',
    contactFormSent:   'تم الإرسال! سنرد قريباً.',
    contactOrReach:    'أو تواصل معنا مباشرة',
    servicesBannerDesc:'عروض تقديمية، تحليل بيانات، دروس خصوصية والمزيد',
    servicesChoose:    'اختر خدمة',
    svcSample:         'نموذج',
    svcTutorial:       'شرح',
    explFontSmaller:   'تصغير الخط',
    explFontBigger:    'تكبير الخط',
    explCopy:          'نسخ النص',
    explCopied:        'تم النسخ!',

    // ── Recently Visited ──
    recentlyVisited:   'تمت زيارتها مؤخراً',

    // ── Table of Contents ──
    tocTitle:          'جدول المحتويات',

    // ── Contact ──
    contactTitle:      'تواصل معنا',
    booksViewAll:      'عرض جميع الكتب',
    booksAllTitle:     'جميع الكتب والمراجع',
    booksSearchPh:     'البحث في الكتب...',
    booksNoResults:    'لا توجد كتب مطابقة لبحثك.',

    // ── Quick Access ──
    quickAccessLabel:  'استكشف',
    quickBooks:        'جميع الكتب',
    quickQuizzes:      'جميع الاختبارات',
    quickNews:         'الأخبار والأحداث',
    quickApps:         'تطبيقاتنا',

    // ── Quiz Page ──
    quizzesAllTitle:   'جميع الاختبارات',
    quizzesSearchPh:   'البحث في الاختبارات...',
    quizzesNoResults:  'لا توجد اختبارات مطابقة لبحثك.',
    quizzesViewAll:    'عرض جميع الاختبارات',
    quizQuestions:     'سؤال',
    quizChapters:      'فصل',

    // ── Module Categories ──
    catFilterAll:      'الكل',
    catEarthEnv:       'علوم الأرض والبيئة',
    catLifeSci:        'علوم الحياة',
    catFundamental:    'العلوم الأساسية',
    catTechComp:       'التكنولوجيا والحوسبة',
    catResearch:       'مهارات البحث الأكاديمي',

    // ── Module Pinning ──
    viewAllModules:    'عرض جميع الوحدات',
    allModulesTitle:   'جميع الوحدات',
    allModulesSearch:  'البحث في الوحدات...',
    noModulesFound:    'لا توجد وحدات مطابقة لبحثك.',
    modulesTotal:      'وحدة',
    collapseAll:       'طي الكل',
    expandAll:         'توسيع الكل',

    // ── Theme ──
    themeLight:        'الوضع الفاتح',
    themeDark:         'الوضع الداكن',

    // ── Apps page ──
    viewAllApps:       'عرض جميع التطبيقات',
    allAppsTitle:      'جميع التطبيقات',
    allAppsDesc:       'أدوات مجانية تساعدك في الدراسة والبحث.',

    // ── Coming soon ──
    comingSoonTitle:   'قريباً',
    comingSoonDesc:    'نحن نُحضّر هذا المحتوى. تابعنا على يوتيوب وفيسبوك ليصلك إشعار عند نشره.',

    // ── Contact form ──
    contactFormSending:  'جارٍ الإرسال…',
    contactFormInvalid:  'يرجى إدخال اسمك وبريد إلكتروني صحيح ورسالتك.',
    contactFormFallback: 'تعذّر الإرسال التلقائي — تم فتح تطبيق البريد لديك. يمكنك أيضاً مراسلتنا مباشرة:',
  },
};
