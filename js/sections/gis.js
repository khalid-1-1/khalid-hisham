import { $, $$ } from '../core/dom.js';
import { gis } from '../../data/site.js';
import { onLang, L, t } from '../core/i18n.js';
import { icon } from '../ui/icons.js';
import { mountTerrain } from '../ui/terrain.js';
import { observeReveals } from '../ui/effects.js';

const chip = (s) => `<span class="chip${s.planned ? ' chip--planned' : ''}"${s.planned ? ` title="${t('arsenal.legend.planned')}"` : ''}>${icon(s.icon)}${s.name}</span>`;

export function renderGIS() {
  let map = null;
  onLang(() => {
    $('#gis-domains').innerHTML = gis.domains.map((d, i) => `<li class="reveal" style="--d:${i}"><small>${String(i + 1).padStart(2, '0')}</small><div><h3>${L(d.title)}</h3><p>${L(d.text)}</p></div></li>`).join('');
    $('#gis-stack').innerHTML = `
      <div class="stackbox__col reveal"><h3>${t('gis.col.software')}</h3><div class="chip-row">${gis.software.map(chip).join('')}</div></div>
      <div class="stackbox__col reveal" style="--d:1"><h3>${t('gis.col.web')}</h3><div class="chip-row">${gis.webStack.map(chip).join('')}</div><p>${t('gis.col.web.note')}</p></div>
      <div class="stackbox__col reveal" style="--d:2"><h3>${t('gis.col.rs')}</h3><div class="chip-row"><span class="chip">${icon('award')}NASA ARSET</span></div><p>${t('gis.col.rs.text')} <a class="link" href="#certificates">${t('gis.col.rs.link')}</a></p></div>`;
    $('#gis-path').innerHTML = `<div class="path__label">${t('gis.path')}</div>` + gis.path.map((s) => `<span class="path__step">${L(s)}</span>`).join('');
    $$('[data-layer]').forEach((b) => (b.textContent = t('gis.layer.' + b.dataset.layer)));
    observeReveals($('#gis'));
  });

  // Interactive terrain map
  const readEl = $('#map-read');
  let lastRead = null;
  const upd = (r) => { lastRead = r; readEl.innerHTML = `<span>${t('gis.read.elev')} <b>${r.elev} m</b></span><span>${t('gis.read.x')} <b>${String(r.px).padStart(4, '0')}</b></span><span>${t('gis.read.y')} <b>${String(r.py).padStart(4, '0')}</b></span>`; };
  map = mountTerrain($('#map-canvas'), { cell: 14, levels: 16, animate: false, fill: true, pointer: 'read', seed: 29, layers: { contours: true, grid: false, points: false }, onRead: upd });
  $('#map-canvas').addEventListener('keydown', (e) => {
    const k = { ArrowLeft: [-0.04, 0], ArrowRight: [0.04, 0], ArrowUp: [0, -0.04], ArrowDown: [0, 0.04] }[e.key];
    if (k) { e.preventDefault(); map.nudge(...k); }
  });
  $$('[data-layer]').forEach((b) => b.addEventListener('click', () => {
    const on = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', String(on)); map.setLayer(b.dataset.layer, on);
  }));
  document.addEventListener('khalid:langchange', () => { map.redraw(); if (lastRead) upd(lastRead); });
}
