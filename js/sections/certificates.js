import { $, esc } from '../core/dom.js';
import { certificates } from '../../data/certificates.js';
import { onLang, L, t, getLang } from '../core/i18n.js';
import { icon } from '../ui/icons.js';
import { openLightbox } from '../ui/lightbox.js';
import { observeReveals } from '../ui/effects.js';

const fmtDate = (iso) => new Intl.DateTimeFormat(getLang() === 'ar' ? 'ar-EG-u-nu-latn' : 'en-GB', { year: 'numeric', month: 'long', day: 'numeric' }).format(new Date(iso + 'T12:00:00'));

export function renderCertificates() {
  const grid = $('#certs-grid');
  const sorted = [...certificates].sort((a, b) => b.date.localeCompare(a.date));
  grid.addEventListener('click', (e) => {
    const b = e.target.closest('[data-i]'); if (!b) return;
    openLightbox(sorted.map((c) => ({ src: c.image, title: L(c.title), sub: `${L(c.issuer)} · ${fmtDate(c.date)}`, alt: L(c.title) })), +b.dataset.i, b);
  });
  onLang(() => {
    grid.innerHTML = sorted.length ? sorted.map((c, i) => `
      <button class="cert reveal" type="button" data-i="${i}" style="--d:${i}" aria-label="${esc(t('certs.open'))}: ${esc(L(c.title))}">
        <span class="cert__img"><img src="${esc(c.thumb || c.image)}" alt="${esc(L(c.title))}" width="800" height="566" loading="lazy" decoding="async"><span class="cert__zoom">${icon('expand')}</span></span>
        <span class="cert__meta"><span class="cert__issuer">${L(c.issuer)}</span><span class="cert__title">${L(c.title)}</span><span class="cert__date">${fmtDate(c.date)}</span></span>
      </button>`).join('') : `<p class="empty">${t('certs.none')}</p>`;
    observeReveals(grid);
  });
}
