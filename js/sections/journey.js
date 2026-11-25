import { $, $$, esc, copyText, toast } from '../core/dom.js';
import { gallery, galleryCategories, hobbies, quranJourney } from '../../data/site.js';
import { faithData } from '../../data/content.js';
import { onLang, L, t, getLang } from '../core/i18n.js';
import { icon } from '../ui/icons.js';
import { openLightbox } from '../ui/lightbox.js';
import { observeReveals } from '../ui/effects.js';

let cat = 'all';
let faithType = 'ayah', faithIdx = 0;
const isArabic = (s) => /[؀-ۿ]/.test(s);

function paintGallery() {
  const present = galleryCategories.filter((c) => gallery.some((g) => g.category === c.id));
  $('#gallery-filters').innerHTML = present.length > 1
    ? [{ id: 'all', label: { ar: t('journey.filter.all'), en: t('journey.filter.all') } }, ...present].map((c) =>
        `<button class="filter" type="button" data-cat="${c.id}" aria-pressed="${c.id === cat}">${L(c.label)} <small>${c.id === 'all' ? gallery.length : gallery.filter((g) => g.category === c.id).length}</small></button>`).join('') : '';
  $('#gallery-grid').innerHTML = gallery.map((g, i) => {
    const c = galleryCategories.find((x) => x.id === g.category);
    return `<figure class="shot reveal is-in" data-cat="${g.category}" style="--d:${i}"${cat !== 'all' && g.category !== cat ? ' hidden' : ''}>
      <button class="shot__img" type="button" data-id="${g.id}" aria-label="${esc(L(g.title))}"><img src="${esc(g.src)}" alt="${esc(L(g.alt))}" loading="lazy" decoding="async" width="700" height="875"><span class="shot__badge">${c ? L(c.label) : ''}</span></button>
      <figcaption><h3>${L(g.title)}</h3><p>${L(g.caption)}</p></figcaption></figure>`;
  }).join('');
}

function paintFaith(fade = true) {
  const list = faithData[faithType], item = list[faithIdx], c = item[getLang()] || item.ar;
  const txt = $('#faith-text'); const apply = () => {
    txt.textContent = c.text; $('#faith-src').textContent = c.source;
    const rtl = isArabic(c.text); txt.dataset.dir = rtl ? 'rtl' : 'ltr'; txt.dir = rtl ? 'rtl' : 'ltr'; txt.classList.toggle('is-quran', faithType === 'ayah' && rtl);
    $('#faith-count').textContent = `${faithIdx + 1} / ${list.length}`; txt.style.opacity = 1;
  };
  if (fade) { txt.style.opacity = 0; setTimeout(apply, 140); } else apply();
}

export function renderJourney() {
  $('#gallery-filters').addEventListener('click', (e) => {
    const b = e.target.closest('[data-cat]'); if (!b) return; cat = b.dataset.cat;
    $$('#gallery-filters [data-cat]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    $$('#gallery-grid .shot').forEach((s) => (s.hidden = cat !== 'all' && s.dataset.cat !== cat));
  });
  $('#gallery-grid').addEventListener('click', (e) => {
    const b = e.target.closest('.shot__img'); if (!b) return;
    const vis = gallery.filter((g) => cat === 'all' || g.category === cat);
    openLightbox(vis.map((g) => ({ src: g.src, title: L(g.title), sub: L(g.caption), alt: L(g.alt) })), Math.max(0, vis.findIndex((g) => g.id === b.dataset.id)), b);
  });

  $('#faith-tabs').addEventListener('click', (e) => {
    const b = e.target.closest('[data-type]'); if (!b) return; faithType = b.dataset.type; faithIdx = 0;
    $$('#faith-tabs [data-type]').forEach((x) => x.setAttribute('aria-pressed', String(x === b))); paintFaith();
  });
  const step = (d) => { const n = faithData[faithType].length; faithIdx = (faithIdx + d + n) % n; paintFaith(); };
  $('#faith-prev').addEventListener('click', () => step(-1)); $('#faith-next').addEventListener('click', () => step(1));
  $('#faith-copy').addEventListener('click', async () => { if (await copyText($('#faith-text').textContent + ' — ' + $('#faith-src').textContent)) toast(t('contact.copied')); });

  onLang(() => {
    paintGallery();
    const q = quranJourney;
    $('#qj').innerHTML = `<p class="verse" dir="rtl" lang="ar">${q.verse}</p><p class="verse-src">${L(q.source)}</p><h3>${L(q.title)}</h3><p>${L(q.text)}</p>
      <div class="mini-tl">${q.chips.map((c) => `<span class="chip">${icon(c.icon)}${c[getLang()]}</span>`).join('')}</div>`;
    $('#faith-tabs').innerHTML = ['ayah', 'hadith', 'zekr'].map((k) => `<button class="filter" type="button" data-type="${k}" aria-pressed="${k === faithType}">${t('faith.' + k)}</button>`).join('');
    $('#faith-prev').setAttribute('aria-label', t('faith.prev')); $('#faith-next').setAttribute('aria-label', t('faith.next')); $('#faith-copy').setAttribute('aria-label', t('faith.copy'));
    $('#hobbies').innerHTML = hobbies.map((h) => `<li class="hobby">${icon(h.icon)}${L(h.label)}</li>`).join('');
    paintFaith(false);
    observeReveals($('#journey'));
  });
}
