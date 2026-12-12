import { $, $$, esc } from '../core/dom.js';
import { games } from '../../data/games.js';
import { tools } from '../../data/tools.js';
import { onLang, L, t } from '../core/i18n.js';
import { icon } from '../ui/icons.js';
import { openDialog, closeDialog, wireDialog } from '../ui/dialogs.js';
import { observeReveals } from '../ui/effects.js';

const items = [
  ...games.map((g) => ({ ...g, type: 'game', tags: g.technologies, ctl: g.controls })),
  ...tools.map((x) => ({ ...x, type: 'tool', tags: x.tags }))
];
let filter = 'all', query = '';
const norm = (s) => String(s).toLowerCase().normalize('NFKD').replace(/[ً-ٰٟ]/g, '');
const matches = (it) => (filter === 'all' || it.type === filter) &&
  (!query || norm([it.title.ar, it.title.en, it.description.ar, it.description.en, ...(it.tags || [])].join(' ')).includes(norm(query)));

function card(it, i) {
  const open = it.comingSoon
    ? `<button class="btn btn--sm" type="button" disabled>${t('lab.soon')}</button>`
    : `<button class="btn btn--primary btn--sm" type="button" data-open="${it.id}">${icon('play')}${t(it.type === 'game' ? 'lab.play' : 'lab.open')}</button>
       <a class="btn btn--sm" href="${esc(it.url)}" target="_blank" rel="noopener">${t('lab.newtab')}${icon('arrow-up-right', 'icon--arrow')}</a>`;
  return `<article class="lab-card spot reveal" style="--d:${i % 4}">
    <div class="lab-card__art bg-grid" aria-hidden="true"><span class="lab-card__kind">${t('lab.kind.' + it.type)}</span>${icon(it.icon)}</div>
    <div class="lab-card__body">
      <h3>${L(it.title)}</h3><p>${L(it.description)}</p>
      ${it.ctl ? `<p class="lab-card__ctl">${icon('gamepad')}<span>${L(it.ctl)}</span></p>` : ''}
      <div class="chip-row">${(it.tags || []).map((x) => `<span class="chip">${esc(x)}</span>`).join('')}</div>
      ${it.credit ? `<a class="lab-card__credit" href="${esc(it.credit)}" target="_blank" rel="noopener noreferrer">${icon('code')}<span>${t('lab.credit')}</span>${icon('arrow-up-right')}</a>` : ''}
      <div class="lab-card__actions">${open}</div>
    </div></article>`;
}

function paint() {
  const list = items.filter(matches);
  $('#lab-grid').innerHTML = list.length ? list.map(card).join('') : `<p class="empty" style="grid-column:1/-1">${t('lab.empty')}</p>`;
  $('#lab-count').textContent = String(list.length).padStart(2, '0') + ' / ' + String(items.length).padStart(2, '0');
  observeReveals($('#lab-grid'));
}

export function renderLab() {
  const dlg = $('#game-dialog');
  dlg.innerHTML = `
    <div class="gbar"><span class="gbar__title" id="game-title"></span>
      <a class="icon-btn" id="game-newtab" href="#" target="_blank" rel="noopener">${icon('arrow-up-right')}</a>
      <button class="icon-btn" type="button" data-close>${icon('close')}</button></div>
    <iframe class="gframe" id="game-frame" title="" src="about:blank" allow="fullscreen; autoplay" allowfullscreen referrerpolicy="no-referrer"></iframe>`;
  const frame = $('#game-frame', dlg);
  wireDialog(dlg, { onClose: () => { frame.src = 'about:blank'; } });
  frame.addEventListener('load', () => { // let Esc work even when focus is inside the same-origin game
    try { if (dlg.open) { frame.contentWindow.focus(); frame.contentWindow.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeDialog(dlg); }); } } catch { /* cross-origin */ }
  });
  const label = () => {
    $('.icon-btn[data-close]', dlg).setAttribute('aria-label', t('lab.close'));
    $('#game-newtab').setAttribute('aria-label', t('lab.newtab')); $('#game-newtab').title = t('lab.newtab');
    dlg.setAttribute('aria-label', t('lab.dialog'));
  };

  $('#lab-grid').addEventListener('click', (e) => {
    const b = e.target.closest('[data-open]'); if (!b) return;
    const it = items.find((x) => x.id === b.dataset.open); if (!it) return;
    $('#game-title').textContent = L(it.title); $('#game-newtab').href = it.url; frame.title = L(it.title);
    label(); frame.src = it.url; openDialog(dlg, b);
  });
  $('#lab-filters').addEventListener('click', (e) => {
    const b = e.target.closest('[data-filter]'); if (!b) return; filter = b.dataset.filter;
    $$('#lab-filters [data-filter]').forEach((x) => x.setAttribute('aria-pressed', String(x === b))); paint();
  });
  $('#lab-search').addEventListener('input', (e) => { query = e.target.value.trim(); paint(); });

  onLang(() => {
    const count = (f) => items.filter((i) => f === 'all' || i.type === f).length;
    $('#lab-filters').innerHTML = ['all', 'game', 'tool'].map((f) => `<button class="filter" type="button" data-filter="${f}" aria-pressed="${f === filter}">${t('lab.filter.' + f)} <small>${count(f)}</small></button>`).join('');
    $('#lab-search').placeholder = t('lab.search'); $('#lab-search').setAttribute('aria-label', t('lab.search.label'));
    label(); paint();
  });
}
