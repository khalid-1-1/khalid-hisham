import { certificates } from '../data/certificates.js';

const ui = {
    ar: { issued: 'تاريخ الإصدار', open: 'تكبير الشهادة', empty: 'الشهادات قيد الإضافة', locale: 'ar-EG-u-nu-latn' },
    en: { issued: 'Issued', open: 'Enlarge certificate', empty: 'Certificates coming soon', locale: 'en-US' }
};

let lang = localStorage.getItem('khalid-lang') || 'ar';
const t = () => ui[lang] || ui.ar;

function formatDate(iso) {
    const d = new Date(`${iso}T00:00:00`);
    if (isNaN(d)) return '';
    return d.toLocaleDateString(t().locale, { year: 'numeric', month: 'long', day: 'numeric' });
}

function renderCertificates() {
    const grid = document.getElementById('certs-grid');
    if (!grid) return;
    if (!certificates.length) {
        grid.innerHTML = `<p class="games-note">${t().empty}</p>`;
        return;
    }
    const list = [...certificates].sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')));
    grid.innerHTML = list.map(c => {
        const title = c.title[lang] || c.title.ar;
        const issuer = c.issuer ? (c.issuer[lang] || c.issuer.ar) : '';
        const date = c.date ? formatDate(c.date) : '';
        return `
        <figure class="cert-card reveal active">
            <div class="cert-frame" role="button" tabindex="0" aria-label="${t().open}: ${title}">
                <img src="${c.image}" alt="${title}" loading="lazy" decoding="async">
                <div class="cert-placeholder" aria-hidden="true"><i class="fas fa-award"></i></div>
                <div class="cert-zoom" aria-hidden="true"><i class="fas fa-magnifying-glass-plus"></i></div>
            </div>
            <figcaption class="cert-meta">
                <h4>${title}</h4>
                ${issuer ? `<span>${issuer}</span>` : ''}${date ? `<span>${date}</span>` : ''}
            </figcaption>
        </figure>`;
    }).join('');

    grid.querySelectorAll('.cert-frame img').forEach(img => {
        img.addEventListener('error', () => img.closest('.cert-frame').classList.add('no-image'));
    });
}

document.addEventListener('DOMContentLoaded', renderCertificates);
document.addEventListener('khalid:langchange', (e) => {
    lang = e.detail.lang;
    renderCertificates();
});
