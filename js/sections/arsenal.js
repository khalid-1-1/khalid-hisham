import { $ } from '../core/dom.js';
import { skillGroups } from '../../data/skills.js';
import { onLang, L, t } from '../core/i18n.js';
import { icon } from '../ui/icons.js';
import { observeReveals } from '../ui/effects.js';

export function renderArsenal() {
  onLang(() => {
    $('#arsenal-grid').innerHTML = skillGroups.map((g, i) => `
      <article class="ars reveal" style="--d:${i % 3}">
        <div class="ars__head"><span class="ars__ico">${icon(g.icon)}</span><h3>${L(g.label)}</h3><span class="ars__n mono" aria-hidden="true">${String(i + 4).padStart(2, '0')}</span></div>
        <ul class="ars__list">${g.items.map((s) => `<li class="chip${s.planned ? ' chip--planned' : ''}"${s.planned ? ` title="${t('arsenal.legend.planned')}"` : ''}>${icon(s.icon)}${s.name}</li>`).join('')}</ul>
      </article>`).join('');
    $('#arsenal-legend').innerHTML = `<span class="chip">${icon('check')}${t('arsenal.legend.used')}</span><span class="chip chip--planned">${t('arsenal.legend.planned')}</span>`;
    observeReveals($('#arsenal'));
  });
}
