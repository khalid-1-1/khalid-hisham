// To add a new certificate:
// 1) Put the certificate image (JPG/PNG/WebP) in images/certificates/
// 2) Add one entry below (order does not matter, newest date is shown first)
export const certificates = [
  {
    id: 'nasa-arset-air-quality',
    image: 'images/certificates/nasa-arset-air-quality.jpg',
    title: {
      ar: 'أساسيات الاستشعار عن بعد لتطبيقات جودة الهواء',
      en: 'Fundamentals of Remote Sensing for Air Quality Applications'
    },
    issuer: { ar: 'ناسا - برنامج ARSET', en: 'NASA - ARSET Program' },
    date: '2026-11-04'
  },
  {
    id: 'nasa-arset-remote-sensing-fundamentals',
    image: 'images/certificates/nasa-arset-remote-sensing-fundamentals.jpg',
    title: {
      ar: 'أساسيات الاستشعار عن بعد (النسخة الإسبانية)',
      en: 'Fundamentals of Remote Sensing (Spanish edition)'
    },
    issuer: { ar: 'ناسا - برنامج ARSET', en: 'NASA - ARSET Program' },
    date: '2026-11-04'
  }
];

export default certificates;
