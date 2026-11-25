/* ==========================================================================
   TOOLS — to add a tool: put the HTML file in /tools and append an entry.
   ========================================================================== */
export const tools = [
  {
    id: 'arabic-toolkit', icon: 'language',
    title: { ar: 'Arabic Toolkit', en: 'Arabic Toolkit' },
    description: {
      ar: 'أدوات النص العربي: كتابة الأرقام والمبالغ بالعملات، وتنظيف النص من التشكيل والرموز، وتحويل التاريخ للهجري، وعمل رابط عربي للمواقع.',
      en: 'Arabic text tools: write numbers and amounts in words for several currencies, strip diacritics and symbols, convert dates to Hijri, and create Arabic website links.'
    },
    tags: ['Arabic', 'Text', 'Converter'],
    url: 'tools/Arabic-Toolkit.html'
  },
  {
    id: 'color-generator', icon: 'palette',
    title: { ar: 'استوديو الألوان', en: 'Color / CSS Generator' },
    description: {
      ar: 'ولّد لوحات ألوان وتدرجات واختبر التباين وانسخ الكود جاهزاً لـ CSS.',
      en: 'Generate palettes and gradients, check contrast, and copy ready-to-use CSS.'
    },
    tags: ['CSS', 'Palettes', 'Gradients'],
    url: 'tools/color-generator.html'
  },
  {
    id: 'pomodoro', icon: 'timer',
    title: { ar: 'بومودورو', en: 'Pomodoro' },
    description: {
      ar: 'مؤقت تركيز بجلسات واستراحات، مع قائمة مهام وإحصائيات وأصوات هادئة.',
      en: 'A focus timer with sessions and breaks, a task list, stats and calm sounds.'
    },
    tags: ['Timer', 'Tasks', 'Focus'],
    url: 'tools/pomodoro.html'
  },
  {
    id: 'qr-generator', icon: 'qr',
    title: { ar: 'مولّد QR', en: 'QR Generator' },
    description: {
      ar: 'أنشئ كود QR بألوان وأشكال مخصصة وحمّله كصورة PNG.',
      en: 'Create a custom-styled QR code and download it as a PNG.'
    },
    tags: ['QR', 'PNG', 'Canvas'],
    url: 'tools/qr-generator.html'
  }
];

export default tools;
