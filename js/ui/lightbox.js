/** Image lightbox with prev/next, keyboard (←/→/Esc) and swipe. Shared by certificates + gallery. */
import { $ } from '../core/dom.js';
import { icon } from './icons.js';
import { t, applyStaticTranslations } from '../core/i18n.js';
import { openDialog, closeDialog, wireDialog } from './dialogs.js';

let dlg, items = [], index = 0, wired = false;

function build() {
  dlg = $('#lightbox');
  dlg.innerHTML = `
    <button class="icon-btn dlg__close" type="button" data-close data-i18n-attr="aria-label:lb.close">${icon('close')}</button>
    <div class="lb">
      <div class="lb__stage">
        <button class="icon-btn lb__nav lb__prev" type="button" data-i18n-attr="aria-label:lb.prev">${icon('chev-left')}</button>
        <img class="lb__img" alt="" decoding="async">
        <button class="icon-btn lb__nav lb__next" type="button" data-i18n-attr="aria-label:lb.next">${icon('chev-right')}</button>
      </div>
      <div class="lb__cap"><div><strong></strong><br><span></span></div><div class="lb__count mono" dir="ltr"></div></div>
    </div>`;
  applyStaticTranslations(dlg);
  wireDialog(dlg);
  $('.lb__prev', dlg).addEventListener('click', () => go(-1));
  $('.lb__next', dlg).addEventListener('click', () => go(1));
  dlg.addEventListener('keydown', (e) => {
    const rtl = document.documentElement.dir === 'rtl';
    if (e.key === 'ArrowLeft') go(rtl ? 1 : -1);
    if (e.key === 'ArrowRight') go(rtl ? -1 : 1);
  });
  let x0 = null; const stage = $('.lb__stage', dlg);
  stage.addEventListener('pointerdown', (e) => { x0 = e.clientX; });
  stage.addEventListener('pointerup', (e) => {
    if (x0 === null) return; const dx = e.clientX - x0; x0 = null;
    if (Math.abs(dx) > 50) go((dx < 0) !== (document.documentElement.dir === 'rtl') ? 1 : -1);
  });
  wired = true;
}

function render() {
  const it = items[index];
  const img = $('.lb__img', dlg);
  img.src = it.src; img.alt = it.alt || it.title || '';
  $('.lb__cap strong', dlg).textContent = it.title || '';
  $('.lb__cap span', dlg).textContent = it.sub || '';
  $('.lb__count', dlg).textContent = items.length > 1 ? `${index + 1} / ${items.length}` : '';
  const multi = items.length > 1;
  $('.lb__prev', dlg).hidden = !multi; $('.lb__next', dlg).hidden = !multi;
}
function go(step) { index = (index + step + items.length) % items.length; render(); }

/** @param {{src:string,title?:string,sub?:string,alt?:string}[]} list */
export function openLightbox(list, start = 0, opener) {
  if (!wired) build();
  items = list; index = start; render();
  dlg.setAttribute('aria-label', t('lb.dialog'));
  openDialog(dlg, opener);
}
export { closeDialog };
