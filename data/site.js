/* ==========================================================================
   SITE DATA — identity, navigation, about, GIS, journey, contact
   Edit this file to change personal information. Every visible string is
   { ar, en }. No design/CSS files need to change.
   ========================================================================== */

export const site = {
  name: { ar: 'خالد هشام', en: 'Khalid Hisham' },
  brand: 'KHALID HISHAM',
  url: 'https://khalid-1-1.github.io/khalid-hisham/',
  email: 'khalidhishamali@gmail.com',
  phones: ['01094647840', '01551434096'],
  whatsapp: 'https://wa.me/201094647840?text=%D8%A7%D9%84%D8%B3%D9%84%D8%A7%D9%85+%D8%B9%D9%84%D9%8A%D9%83%D9%85',
  // Decorative HUD detail: Benha, Egypt (Benha University)
  location: { label: 'BENHA, EG', lat: 30.4667, lon: 31.1833, timeZone: 'Africa/Cairo' }
};

/** Order = order in the navigation. `id` must match a <section id>. */
export const nav = [
  { id: 'about',        icon: 'user' },
  { id: 'projects',     icon: 'layers' },
  { id: 'gis',          icon: 'map' },
  { id: 'arsenal',      icon: 'cpu' },
  { id: 'certificates', icon: 'award' },
  { id: 'lab',          icon: 'flask' },
  { id: 'journey',      icon: 'image' },
  { id: 'contact',      icon: 'mail' }
];

export const socials = [
  { id: 'github',    icon: 'github',    href: 'https://github.com/khalid-1-1',                           label: 'GitHub' },
  { id: 'linkedin',  icon: 'linkedin',  href: 'https://www.linkedin.com/in/khalid-hisham-9a4353376',    label: 'LinkedIn' },
  { id: 'telegram',  icon: 'telegram',  href: 'https://t.me/khalid_asta',                                label: 'Telegram' },
  { id: 'whatsapp',  icon: 'whatsapp',  href: 'https://wa.me/201094647840',                              label: 'WhatsApp' },
  { id: 'instagram', icon: 'instagram', href: 'https://instagram.com/khalid_gaballah',                   label: 'Instagram' },
  { id: 'facebook',  icon: 'facebook',  href: 'https://www.facebook.com/Jhulio.900',                     label: 'Facebook' },
  { id: 'tiktok',    icon: 'tiktok',    href: 'https://www.tiktok.com/@khalid_hisham_official',          label: 'TikTok' },
  { id: 'email',     icon: 'mail',      href: 'mailto:khalidhishamali@gmail.com',                        label: 'Email' }
];

/** Scrolling strip under the hero */
export const disciplines = [
  { ar: 'تطوير البرمجيات', en: 'Software Development' },
  { ar: 'تطوير الويب', en: 'Web Development' },
  { ar: 'الأتمتة والبوتات', en: 'Automation & Bots' },
  { ar: 'أدوات رقمية', en: 'Digital Tools' },
  { ar: 'GIS والخرائط الرقمية', en: 'GIS & Digital Mapping' },
  { ar: 'تجارب تفاعلية', en: 'Interactive Experiences' },
  { ar: 'تقنية إبداعية', en: 'Creative Technology' }
];

/* ------------------------------ ABOUT ----------------------------------- */
export const profile = [
  { k: { ar: 'الاسم', en: 'Name' }, v: { ar: 'خالد هشام', en: 'Khalid Hisham' } },
  { k: { ar: 'الدراسة', en: 'Education' }, v: { ar: 'كلية الآداب — جامعة بنها', en: 'Faculty of Arts — Benha University' } },
  { k: { ar: 'التخصص', en: 'Major' }, v: { ar: 'المساحة والخرائط الرقمية', en: 'Surveying & Digital Mapping' } },
  { k: { ar: 'الاهتمامات', en: 'Interests' }, v: { ar: 'البرمجة، الأتمتة، الرياضة، المونتاج', en: 'Programming, automation, sports, video editing' } },
  { k: { ar: 'الدولة', en: 'Country' }, v: { ar: 'مصر', en: 'Egypt' } }
];

export const focusAreas = [
  { icon: 'code', title: { ar: 'البرمجيات والويب', en: 'Software & Web' },
    text: { ar: 'مواقع وتطبيقات ويب سريعة ومتجاوبة، مبنية بوحدات JavaScript نظيفة وسهلة التطوير.', en: 'Fast, responsive websites and web apps built from clean, maintainable JavaScript modules.' } },
  { icon: 'bot', title: { ar: 'الأتمتة والبوتات', en: 'Automation & Bots' },
    text: { ar: 'أنظمة تُزيل العمل المتكرر: بوتات واتساب، واجهات برمجية، وسير عمل مؤتمت.', en: 'Systems that remove repetitive work: WhatsApp bots, APIs and automated workflows.' } },
  { icon: 'wrench', title: { ar: 'الأدوات والتجارب التفاعلية', en: 'Tools & Interactive' },
    text: { ar: 'أدوات صغيرة مفيدة وألعاب متصفح وتجارب WebGL تعمل مباشرة بلا تثبيت.', en: 'Small, useful tools, browser games and WebGL experiments that run instantly, no install.' } },
  { icon: 'map', title: { ar: 'المساحة والخرائط الرقمية', en: 'Surveying & Digital Mapping' },
    text: { ar: 'تخصصي الدراسي، وأعمل على ربطه بالبرمجة لتصبح البيانات المكانية أوضح وأسهل استخداماً.', en: 'My field of study — and the direction I\'m pulling my software toward: making spatial data clearer and easier to use.' } }
];

/** "Currently exploring" path (from the original project README) */
export const learningPath = [
  { ar: 'JavaScript المتقدمة', en: 'Advanced JavaScript' },
  { ar: 'Node.js والـ Backend', en: 'Node.js & Backend' },
  { ar: 'الأتمتة والـ APIs', en: 'Automation & APIs' },
  { ar: 'قواعد البيانات', en: 'Databases' },
  { ar: 'GIS والتقنيات المكانية', en: 'GIS & Spatial Tech' },
  { ar: 'Linux والنشر', en: 'Linux & Deployment' },
  { ar: 'الأنظمة القابلة للتوسع', en: 'Scalable Systems' }
];

export const workflow = [
  { ar: 'فكّر', en: 'Think' }, { ar: 'صمّم', en: 'Design' }, { ar: 'ابنِ', en: 'Build' },
  { ar: 'اختبر', en: 'Test' }, { ar: 'حسّن', en: 'Improve' }, { ar: 'انشر', en: 'Ship' }
];

/** Short personal + technical timeline. Only real, documented milestones. */
export const timeline = [
  { when: { ar: 'أبريل 2022', en: 'Apr 2022' },
    title: { ar: 'ختم حفظ القرآن الكريم', en: 'Completed memorising the Quran' },
    text: { ar: 'في الصف الثالث الإعدادي وعمري 14 سنة، ثم بدأت دراسة أحكام التجويد.', en: 'At 14, in my final year of middle school — then began studying Tajweed.' } },
  { when: { ar: 'الجامعة', en: 'University' },
    title: { ar: 'جامعة بنها — كلية الآداب', en: 'Benha University — Faculty of Arts' },
    text: { ar: 'دراسة المساحة والخرائط الرقمية، مع تعلّم البرمجة بالتوازي.', en: 'Studying Surveying & Digital Mapping while learning to program in parallel.' } },
  { when: { ar: 'مستمر', en: 'Ongoing' },
    title: { ar: 'بناء الأدوات والتجارب', en: 'Building tools & experiences' },
    text: { ar: 'بوت Asta، أدوات ويب، ألعاب متصفح، وهذا الموقع نفسه كمختبر دائم.', en: 'Asta Bot, web tools, browser games — and this very site as a permanent lab.' } },
  { when: { ar: 'نوفمبر 2026', en: 'Nov 2026' },
    title: { ar: 'شهادتان من NASA ARSET', en: 'Two NASA ARSET certificates' },
    text: { ar: 'إتمام تدريبين في أساسيات الاستشعار عن بعد.', en: 'Completed two trainings in remote sensing fundamentals.' } },
  { when: { ar: 'التالي', en: 'Next' }, future: true,
    title: { ar: 'نقطة ومنصة كورد', en: 'NOQTA Geo & Kurd Platform' },
    text: { ar: 'نسخة نقطة التجريبية متاحة الآن، ومنصة كورد قيد التطوير.', en: 'NOQTA Geo is available to try. Kurd Platform is in development.' } }
];

/* -------------------------------- GIS ----------------------------------- */
export const gis = {
  domains: [
    { title: { ar: 'الخرائط الرقمية', en: 'Digital Cartography' },
      text: { ar: 'تحويل البيانات المكانية إلى خرائط تُقرأ بسهولة.', en: 'Turning spatial data into maps that read at a glance.' } },
    { title: { ar: 'واجهات نظم المعلومات الجغرافية', en: 'GIS Interfaces' },
      text: { ar: 'تصميم واجهات تجعل الطبقات والأدوات المكانية بديهية.', en: 'Designing interfaces that make layers and spatial tools intuitive.' } },
    { title: { ar: 'الخرائط الطبوغرافية', en: 'Topographic Maps' },
      text: { ar: 'خطوط الكنتور والارتفاعات — وهي ما يلهم لغة الموقع البصرية.', en: 'Contours and elevation — the visual language behind this whole site.' } },
    { title: { ar: 'البيانات الجغرافية', en: 'Geospatial Data' },
      text: { ar: 'الإحداثيات والمساقط والتحويلات بين أنظمة الإسناد.', en: 'Coordinates, projections and conversions between reference systems.' } },
    { title: { ar: 'أنظمة الرسم والتخطيط', en: 'Mapping Systems' },
      text: { ar: 'من رسم المخططات الهندسية إلى عرضها تفاعلياً على الويب.', en: 'From engineering drawings to interactive display on the web.' } }
  ],
  /** `planned: true` → part of the Surveyor Toolbox stack, not yet shipped */
  software: [
    { name: 'ArcGIS', icon: 'globe' }, { name: 'AutoCAD', icon: 'compass' }
  ],
  webStack: [
    { name: 'Leaflet', icon: 'map', planned: false }, { name: 'Proj4js', icon: 'compass', planned: false },
    { name: 'Turf.js', icon: 'layers', planned: true }, { name: 'PostGIS', icon: 'database', planned: true }
  ],
  path: [
    { ar: 'الجغرافيا', en: 'Geography' }, { ar: 'المساحة', en: 'Surveying' }, { ar: 'GIS', en: 'GIS' },
    { ar: 'الخرائط الرقمية', en: 'Digital Mapping' }, { ar: 'البرمجة', en: 'Programming' }, { ar: 'التقنيات المكانية', en: 'Spatial Tech' }
  ]
};

/* ----------------------------- JOURNEY ---------------------------------- */
export const galleryCategories = [
  { id: 'childhood',  label: { ar: 'الطفولة', en: 'Childhood' } },
  { id: 'university', label: { ar: 'الجامعة', en: 'University' } },
  { id: 'now',        label: { ar: 'الآن', en: 'Now' } }
];

/** To add a photo: drop it in /images and add one entry. */
export const gallery = [
  { id: 'young', category: 'childhood', src: 'images/young-khaled.jpg',
    title: { ar: 'وأنا صغير', en: 'As a kid' },
    caption: { ar: 'البداية.', en: 'Where it started.' },
    alt: { ar: 'خالد هشام في طفولته', en: 'Khalid Hisham as a child' } },
  { id: 'uni', category: 'university', src: 'images/university-khaled.jpg',
    title: { ar: 'في الجامعة', en: 'At university' },
    caption: { ar: 'مرحلة المساحة والخرائط الرقمية.', en: 'The Surveying & Digital Mapping years.' },
    alt: { ar: 'خالد هشام في الجامعة', en: 'Khalid Hisham at university' } },
  { id: 'now', category: 'now', src: 'images/old-khaled.jpg',
    title: { ar: 'أنا الآن', en: 'Me now' },
    caption: { ar: 'أبني وأتعلم كل يوم.', en: 'Building and learning every day.' },
    alt: { ar: 'خالد هشام حالياً', en: 'Khalid Hisham today' } }
];

export const hobbies = [
  { icon: 'code',     label: { ar: 'البرمجة', en: 'Programming' } },
  { icon: 'gamepad',  label: { ar: 'الألعاب', en: 'Gaming' } },
  { icon: 'film',     label: { ar: 'المونتاج والإيديت', en: 'Video editing' } },
  { icon: 'football', label: { ar: 'كرة القدم', en: 'Football' } },
  { icon: 'swim',     label: { ar: 'السباحة', en: 'Swimming' } },
  { icon: 'dumbbell', label: { ar: 'الجيم', en: 'Gym' } },
  { icon: 'map',      label: { ar: 'الجغرافيا', en: 'Geography' } },
  { icon: 'book',     label: { ar: 'القرآن والتجويد', en: 'Quran & Tajweed' } }
];

export const quranJourney = {
  verse: '﴿ وَلَقَدْ يَسَّرْنَا الْقُرْآنَ لِلذِّكْرِ فَهَلْ مِنْ مُدَّكِرٍ ﴾',
  source: { ar: 'سورة القمر — آية 17', en: 'Surah Al-Qamar — 54:17' },
  title: { ar: 'لحظة ختم القرآن الكريم', en: 'The moment I completed the Quran' },
  text: {
    ar: 'بفضل الله، ختمت حفظ القرآن الكريم كاملاً في <mark>أول يوم من رمضان 1443هـ</mark>، الموافق <mark>2 أبريل 2022م</mark>، وكان عمري <mark>14 سنة</mark> وأنا في <mark>الصف الثالث الإعدادي</mark>. وأدرس حالياً أحكام التجويد استعداداً للحصول على الإجازة.',
    en: 'By God\'s grace, I completed memorising the entire Quran on <mark>the first day of Ramadan 1443 AH</mark> — <mark>2 April 2022</mark> — at <mark>14 years old</mark> and in <mark>my last year of middle school</mark>. I\'m now studying Tajweed in preparation for an ijazah.'
  },
  chips: [
    { icon: 'calendar', ar: '1 رمضان 1443هـ', en: '1 Ramadan 1443 AH' },
    { icon: 'calendar', ar: '2 أبريل 2022م', en: '2 Apr 2022' },
    { icon: 'book',     ar: 'أدرس التجويد حالياً', en: 'Studying Tajweed now' }
  ]
};
