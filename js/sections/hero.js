import { $ } from '../core/dom.js';
import { site, socials, disciplines } from '../../data/site.js';
import { icon } from '../ui/icons.js';
import { onLang, L, t } from '../core/i18n.js';
import { mountTerrain } from '../ui/terrain.js';

export function renderHero() {
  $('#hero-socials').innerHTML = socials.map((s) => {
    const ext = s.href.startsWith('http');
    return `<a class="icon-btn" href="${s.href}" aria-label="${s.label}" title="${s.label}"${ext ? ' target="_blank" rel="noopener noreferrer"' : ''}>${icon(s.icon)}</a>`;
  }).join('');
  const group = (hidden) => `<div class="marquee__group"${hidden ? ' aria-hidden="true"' : ''}>${disciplines.map((d) => `<span class="marquee__item">${L(d)}</span>`).join('')}</div>`;
  $('#marquee-track').innerHTML = group(false) + group(true);
  $('#hud-loc').textContent = `${site.location.lat.toFixed(4)}°N ${site.location.lon.toFixed(4)}°E · ${site.location.label}`;
  $('#hero-arrow-cta').innerHTML = icon('arrow-up-right', 'icon--arrow');
  // Terrain background (animated, pointer bump). Defer until the page is idle so LCP stays text.
  const start = () => mountTerrain($('#hero-canvas'), { cell: 20, levels: 13, animate: true, pointer: 'bump', pointerTarget: $('#home'), seed: 11 });
  ('requestIdleCallback' in window) ? requestIdleCallback(start, { timeout: 1200 }) : setTimeout(start, 200);
}
