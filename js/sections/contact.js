import { $, copyText, toast } from '../core/dom.js';
import { site, socials, nav } from '../../data/site.js';
import { onLang, t } from '../core/i18n.js';
import { icon } from '../ui/icons.js';

export function renderContact(hasAudio) {
  $('#contact-email').href = `mailto:${site.email}`; $('#contact-email-text').textContent = site.email;
  onLang(() => {
    $('#contact-rows').innerHTML = `
      <div class="contact__row"><span class="k">${t('contact.email')}</span><span class="v"><a href="mailto:${site.email}">${site.email}</a><button class="icon-btn" type="button" data-copy="${site.email}" aria-label="${t('contact.copy')}">${icon('copy')}</button></span></div>
      ${site.phones.map((p) => `<div class="contact__row"><span class="k">${t('contact.phone')}</span><span class="v"><a href="tel:+2${p}">${p}</a><button class="icon-btn" type="button" data-copy="${p}" aria-label="${t('contact.copy')}">${icon('copy')}</button></span></div>`).join('')}
      <div class="contact__row"><span class="k">${t('contact.social')}</span><span class="socials">${socials.filter((s) => s.id !== 'email').map((s) => `<a class="icon-btn" href="${s.href}" target="_blank" rel="noopener noreferrer" aria-label="${s.label}" title="${s.label}">${icon(s.icon)}</a>`).join('')}</span></div>`;
    const links = [{ id: 'home' }, ...nav, ...(hasAudio ? [{ id: 'audio' }] : [])];
    $('#footer-nav').innerHTML = links.map((l) => `<a href="#${l.id}">${t('nav.' + l.id)}</a>`).join('');
  });
  document.addEventListener('click', async (e) => {
    const b = e.target.closest('[data-copy]'); if (!b) return;
    if (await copyText(b.dataset.copy)) toast(t('contact.copied'));
  });
}
