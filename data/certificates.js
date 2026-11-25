/* ==========================================================================
   CERTIFICATES — to add one:
   1) put the image (JPG/PNG/WebP) in images/certificates/
   2) append an entry below (the newest date is shown first automatically)
   `thumb` is optional: a smaller image for the grid (the full `image` opens in the lightbox).
   ========================================================================== */
export const certificates = [
  {
    id: 'nasa-arset-air-quality',
    image: 'images/certificates/nasa-arset-air-quality.jpg',
    thumb: 'images/certificates/nasa-arset-air-quality-800.webp',
    title: {
      ar: 'أساسيات الاستشعار عن بعد لتطبيقات جودة الهواء',
      en: 'Fundamentals of Remote Sensing for Air Quality Applications'
    },
    issuer: { ar: 'ناسا — برنامج ARSET', en: 'NASA — ARSET Program' },
    date: '2026-11-04'
  },
  {
    id: 'nasa-arset-remote-sensing-fundamentals',
    image: 'images/certificates/nasa-arset-remote-sensing-fundamentals.jpg',
    thumb: 'images/certificates/nasa-arset-remote-sensing-fundamentals-800.webp',
    title: {
      ar: 'أساسيات الاستشعار عن بعد (النسخة الإسبانية)',
      en: 'Fundamentals of Remote Sensing (Spanish edition)'
    },
    issuer: { ar: 'ناسا — برنامج ARSET', en: 'NASA — ARSET Program' },
    date: '2026-11-04'
  }
];

export default certificates;
