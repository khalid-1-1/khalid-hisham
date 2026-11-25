import { $, esc } from '../core/dom.js';
import { projects } from '../../data/projects.js';
import { onLang, L, t } from '../core/i18n.js';
import { icon } from '../ui/icons.js';
import { openDialog, wireDialog } from '../ui/dialogs.js';
import { observeReveals } from '../ui/effects.js';

/** Abstract, generated "cover" — a topographic emblem, never a fake screenshot. */
function cover(p, idx) {
  let s = (idx + 3) * 2654435761 >>> 0; const rnd = () => ((s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296);
  const cx = 150 + rnd() * 120, cy = 90 + rnd() * 70, ph = [rnd() * 6, rnd() * 6, rnd() * 6];
  let rings = '';
  for (let k = 1; k <= 9; k++) {
    const R = k * 17; let d = '';
    for (let a = 0; a <= 64; a++) {
      const th = (a / 64) * Math.PI * 2, w = 1 + 0.16 * Math.sin(th * 2 + ph[0] + k * 0.3) + 0.09 * Math.sin(th * 3 + ph[1]) + 0.05 * Math.sin(th * 5 + ph[2] + k);
      d += (a ? 'L' : 'M') + (cx + Math.cos(th) * R * w * 1.35).toFixed(1) + ' ' + (cy + Math.sin(th) * R * w).toFixed(1);
    }
    rings += `<path class="ring" d="${d}Z" style="opacity:${(0.25 + k * 0.05).toFixed(2)}"/>`;
  }
  let g = ''; for (let x = 0; x <= 400; x += 40) g += `<line class="gridln" x1="${x}" y1="0" x2="${x}" y2="250"/>`; for (let y = 0; y <= 250; y += 40) g += `<line class="gridln" x1="0" y1="${y}" x2="400" y2="${y}"/>`;
  const img = p.image ? `<img src="${esc(p.image)}" alt="" loading="lazy" decoding="async" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover">` : '';
  return `<div class="proj__cover" aria-hidden="true"><svg viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice">${g}${rings}</svg>
    ${img || `<div class="glyph">${icon(p.icon)}<span>CASE ${String(idx + 1).padStart(2, '0')}</span></div>`}</div>`;
}

const statusBadge = (p) => `<span class="status status--${p.status}">${t('projects.status.' + p.status)}</span>`;
const techChips = (p) => `<div class="chip-row">${p.tech.map((x) => `<span class="chip">${esc(x)}</span>`).join('')}</div>`;
function links(p, withDetails, idx) {
  const out = [];
  if (withDetails) out.push(`<button class="btn btn--primary btn--sm" type="button" data-case="${idx}">${t('projects.details')}${icon('arrow-up-right', 'icon--arrow')}</button>`);
  if (p.demo) out.push(`<a class="btn btn--sm" href="${esc(p.demo)}" target="_blank" rel="noopener noreferrer">${t('projects.demo')}${icon('arrow-up-right', 'icon--arrow')}</a>`);
  if (p.github) out.push(`<a class="btn btn--sm" href="${esc(p.github)}" target="_blank" rel="noopener noreferrer">${icon('github')}${t('projects.github')}</a>`);
  return out.join('');
}
const noteFor = (p) => (p.demo || p.github ? '' : `<span class="proj__note">${t('projects.note.' + (p.status === 'concept' ? 'concept' : 'dev'))}</span>`);

function card(p, idx, featured) {
  return `<article class="proj ${featured ? 'proj--featured' : 'proj--compact'} spot reveal" style="--d:${idx}">
    ${cover(p, idx)}
    <div class="proj__body">
      <div class="proj__top"><span class="proj__tag">${String(idx + 1).padStart(2, '0')} · ${L(p.tagline)}</span>${statusBadge(p)}</div>
      <h3>${L(p.title)}</h3>
      <p class="proj__sum">${L(p.summary)}</p>
      ${featured ? `<div class="proj__block"><h4>${t('projects.problem')}</h4><p>${L(p.problem)}</p></div>
        <div class="proj__block"><h4>${t('projects.features')}</h4><ul class="ticks">${p.features.map((f) => `<li>${L(f)}</li>`).join('')}</ul></div>` : ''}
      ${techChips(p)}
      <div class="proj__actions">${links(p, true, idx)}${noteFor(p)}</div>
    </div></article>`;
}

function renderCase(idx) {
  const p = projects[idx], dlg = $('#case-dialog');
  dlg.setAttribute('aria-labelledby', 'case-title');
  $('.dlg__scroll', dlg).innerHTML = `
    <div class="case"><div class="case__cover">${cover(p, idx)}</div>
      <div class="case__body">
        <div class="proj__top"><span class="proj__tag">${t('projects.casestudy')} · ${L(p.tagline)}</span>${statusBadge(p)}</div>
        <h2 id="case-title">${L(p.title)}</h2>
        <p class="proj__sum">${L(p.summary)}</p>
        <div class="case__cols">
          <div class="proj__block"><h4>${t('projects.problem')}</h4><p>${L(p.problem)}</p></div>
          <div class="proj__block"><h4>${t('projects.features')}</h4><ul class="ticks">${p.features.map((f) => `<li>${L(f)}</li>`).join('')}</ul></div>
        </div>
        <div class="proj__block"><h4>${t('projects.tech')}</h4>${techChips(p)}</div>
        <div class="proj__block"><h4>${t('projects.status')}</h4><p>${statusBadge(p)} ${noteFor(p) || ''}</p></div>
        <div class="proj__actions">${links(p, false, idx)}</div>
      </div></div>`;
}

export function renderProjects() {
  const dlg = $('#case-dialog');
  dlg.innerHTML = `<button class="icon-btn dlg__close" type="button" data-close data-i18n-attr="aria-label:projects.close">${icon('close')}</button><div class="dlg__scroll"></div>`;
  wireDialog(dlg);
  let openIdx = null;
  const grid = $('#projects-grid');
  grid.addEventListener('click', (e) => {
    const b = e.target.closest('[data-case]'); if (!b) return;
    openIdx = +b.dataset.case; renderCase(openIdx); openDialog(dlg, b);
  });
  onLang(() => {
    const feat = projects.findIndex((p) => p.featured);
    const fi = feat < 0 ? 0 : feat;
    const rest = projects.map((p, i) => i).filter((i) => i !== fi);
    grid.innerHTML = card(projects[fi], fi, true) + `<div class="proj-pair">${rest.map((i) => card(projects[i], i, false)).join('')}</div>`;
    if (dlg.open && openIdx !== null) renderCase(openIdx);
    dlg.querySelector('.dlg__close').setAttribute('aria-label', t('projects.close'));
    observeReveals(grid);
  });
}
