import { $ } from '../core/dom.js';
import { profile, focusAreas, learningPath, workflow, timeline } from '../../data/site.js';
import { onLang, L, t } from '../core/i18n.js';
import { icon } from '../ui/icons.js';
import { observeReveals } from '../ui/effects.js';

export function renderAbout() {
  onLang(() => {
    $('#about-sheet').innerHTML = profile.map((r) => `<div class="sheet__row"><dt>${L(r.k)}</dt><dd>${L(r.v)}</dd></div>`).join('');
    $('#about-focus').innerHTML = focusAreas.map((f, i) => `
      <article class="focus__item reveal" style="--d:${i}">${icon(f.icon)}<h3>${L(f.title)}</h3><p>${L(f.text)}</p></article>`).join('');
    $('#about-path').innerHTML = `<div class="path__label">${t('about.path')}</div>` + learningPath.map((s) => `<span class="path__step">${L(s)}</span>`).join('');
    $('#about-workflow').innerHTML = `<div class="path__label">${t('about.workflow')}</div>` + workflow.map((s) => `<span class="path__step">${L(s)}</span>`).join('');
    $('#about-timeline').innerHTML = `<h3 class="timeline__title">${t('about.timeline')}</h3>` + timeline.map((i) => `
      <div class="tl-item${i.future ? ' tl-item--future' : ''} reveal"><div class="tl-item__when">${L(i.when)}</div><div class="tl-item__what"><h4>${L(i.title)}</h4><p>${L(i.text)}</p></div></div>`).join('');
    observeReveals($('#about'));
  });
}
