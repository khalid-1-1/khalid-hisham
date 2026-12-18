/* ==========================================================================
   PROJECTS — add a project by appending one object. The first `featured`
   project is rendered large; the rest are rendered as compact cards.

   status:  'live'     → demo/GitHub buttons are shown (only links you provide)
            'dev'      → in preparation, not published
            'concept'  → idea / design stage
   demo / github: leave `null` when no real link exists — no fake links are drawn.
   image: optional real screenshot path (e.g. 'images/projects/asta.png').
          When missing, an abstract generated cover is used (never a fake UI).
   ========================================================================== */
export const projects = [
  {
    id: 'asta-bot',
    featured: true,
    icon: 'bot',
    status: 'live',
    title: { ar: 'بوت أستا', en: 'Asta Bot' },
    tagline: { ar: 'نظام أتمتة واتساب معياري', en: 'Modular WhatsApp automation system' },
    summary: {
      ar: 'بوت واتساب ذكي يسهّل التواصل ويدير المهام تلقائياً، مع لوحة تحكم مخصصة لتنصيب البوت وإدارته.',
      en: 'A smart WhatsApp bot that streamlines communication and automates tasks — with a dedicated dashboard to install and manage it.'
    },
    problem: {
      ar: 'إدارة المحادثات والمجموعات وتنفيذ المهام المتكررة على واتساب يدوياً تستهلك وقتاً وتصعب تنظيمها وتوسعتها.',
      en: 'Handling chats, groups and repetitive tasks on WhatsApp by hand is slow, and hard to organise or scale.'
    },
    features: [
      { ar: 'معمارية قائمة على الإضافات (Plugins) لإضافة أوامر جديدة بسهولة', en: 'Plugin-based architecture — new commands drop in easily' },
      { ar: 'تنظيم الأوامر ونظام صلاحيات', en: 'Organised command handling with a permissions system' },
      { ar: 'أدوات لإدارة المجموعات', en: 'Group-management tools' },
      { ar: 'لوحة تحكم لتنصيب البوت وإدارته', en: 'Dashboard to install and manage the bot' }
    ],
    tech: ['Node.js', 'JavaScript', 'WhatsApp Web API'],
    demo: 'https://astabot.indevs.in',
    github: 'https://github.com/khalid-1-1/Asta-Bot',
    image: null
  },
  {
    id: 'kurd-platform',
    icon: 'layers',
    status: 'concept',
    title: { ar: 'منصة كورد', en: 'Kurd Platform' },
    tagline: { ar: 'منصة لإدارة المشاريع والمهام والعملاء', en: 'Project, task & client management platform' },
    summary: {
      ar: 'منصة متكاملة لإدارة المشاريع والمهام والعملاء، مصممة لتنظيم سير العمل وأتمتة المهام اليومية.',
      en: 'An all-in-one platform for projects, tasks and clients — designed to organise workflow and automate daily operations.'
    },
    problem: {
      ar: 'تتشتت المشاريع والمهام وبيانات العملاء بين أدوات متفرقة، فيضيع الوقت في التنسيق بدل العمل.',
      en: 'Projects, tasks and client data end up scattered across separate tools, so time goes into coordination instead of work.'
    },
    features: [
      { ar: 'إدارة المشاريع والمهام في مكان واحد', en: 'Projects and tasks in one place' },
      { ar: 'إدارة العملاء', en: 'Client management' },
      { ar: 'أتمتة المهام اليومية', en: 'Automation of daily tasks' }
    ],
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'JavaScript', 'HTML'],
    demo: null, github: null, image: null
  },
  {
    id: 'surveyor-toolbox',
    icon: 'compass',
    status: 'live',
    title: { ar: 'نقطة | NOQTA Geo', en: 'NOQTA Geo' },
    tagline: { ar: 'حاسبات مساحية مع عرض تفاعلي على الخريطة', en: 'Surveying calculators with interactive map output' },
    summary: {
      ar: 'منصة ويب تقدم حاسبات مساحية متقدمة مع عرض النتائج تفاعلياً على الخريطة، لمساعدة الطلاب والمهندسين في الحسابات الحقلية والمكتبية.',
      en: 'A web platform of advanced surveying calculators that plot their results on an interactive map — built for students and engineers doing field and office computations.'
    },
    problem: {
      ar: 'الحسابات المساحية تُنفَّذ غالباً في حاسبات منفصلة بلا عرض مكاني، فيصعب التحقق من النتائج بصرياً.',
      en: 'Surveying computations usually live in separate calculators with no spatial view, which makes results hard to verify visually.'
    },
    features: [
      { ar: 'حاسبات مساحية للحسابات الحقلية والمكتبية', en: 'Calculators for field and office computations' },
      { ar: 'عرض النتائج على خريطة تفاعلية', en: 'Results visualised on an interactive map' },
      { ar: 'حفظ المشاريع محليًا وتصدير النقاط', en: 'Save projects locally and export points' }
    ],
    tech: ['React', 'TypeScript', 'Leaflet', 'Proj4js'],
    demo: 'https://noqta-geo.sovereign-x-8681.chatgpt.site', github: null, image: null
  }
];

export default projects;
