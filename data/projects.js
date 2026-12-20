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
    id: 'surveyor-toolbox',
    featured: true,
    icon: 'compass',
    status: 'dev',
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
    demo: 'https://noqta-geo.vercel.app', github: null, image: null
  },
  {
    id: 'arab-code',
    icon: 'code',
    status: 'live',
    title: { ar: 'منصة عرب كود', en: 'Arab Code' },
    tagline: { ar: 'منصة عربية لنشر المشاريع والأكواد', en: 'An Arabic-first platform for publishing code projects' },
    summary: {
      ar: 'منصة عربية من تطوير فريق BMG، تنشر فيها مشروعك كامل أو مقتطف كود مع معاينة مباشرة ونسخ للكود، وتتصفح أعمال المطورين العرب وتناقشها معهم.',
      en: "An Arabic-first platform built by the BMG team: publish a full project or a code snippet with a live preview and copyable source, then browse and discuss other Arab developers' work."
    },
    problem: {
      ar: 'أعمال المطور العربي تتفرق بين مستودعات ومقتطفات على منصات إنجليزية، ومفيش مكان واحد بالعربي يعرض المشروع شغّال جنب الكود بتاعه.',
      en: "An Arab developer's work scatters across repos and snippets on English-first platforms, with no single Arabic place that shows a project running next to its code."
    },
    features: [
      { ar: 'نشر مشروع كامل أو صفحة HTML وCSS أو مقتطف JavaScript', en: 'Publish a full project, an HTML/CSS page, or a JavaScript snippet' },
      { ar: 'معاينة المشروع بالحجم الكامل ونسخ الكود من المتصفح', en: 'Full-size preview and copy-the-code in the browser' },
      { ar: 'مجتمع للمناقشة ومساعد ذكي داخل المنصة', en: 'Community discussion and an in-platform assistant' },
      { ar: 'واجهة عربية كاملة مع تبديل اللغة', en: 'Fully Arabic interface with a language switch' }
    ],
    tech: ['Next.js', 'React', 'Vercel'],
    demo: 'https://arabcode.bmg-inc.web.id', github: null, image: null
  },
  {
    id: 'asta-bot',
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
  }
];

export default projects;
