/**
 * i18n core. Two languages (ar/en), persisted in localStorage('khalid-lang').
 *  - static UI strings: locales/{ar,en}.js, addressed by key
 *  - content strings:   data/*.js, objects shaped { ar, en } → use `L(obj)`
 *  - DOM attributes:    data-i18n (text), data-i18n-html, data-i18n-attr="aria-label:key;title:key"
 * Dispatches `khalid:langchange` on document after every change.
 */
import ar from '../../locales/ar.js';
import en from '../../locales/en.js';
import { $$, store } from './dom.js';

const dicts = { ar, en };
const KEY = 'khalid-lang';
let lang = store.get(KEY, 'ar') === 'en' ? 'en' : 'ar';

export const getLang = () => lang;
export const dir = () => (lang === 'ar' ? 'rtl' : 'ltr');
/** Translate a UI key. Falls back to the other language, then the key. */
export const t = (key) => dicts[lang][key] ?? dicts.ar[key] ?? key;
/** Pick the current-language string from a { ar, en } object. */
export const L = (obj) => (obj && (obj[lang] ?? obj.ar ?? obj.en)) ?? '';

export function applyStaticTranslations(root = document) {
  $$('[data-i18n]', root).forEach((el) => { el.textContent = t(el.dataset.i18n); });
  $$('[data-i18n-html]', root).forEach((el) => { el.innerHTML = t(el.dataset.i18nHtml); });
  $$('[data-i18n-attr]', root).forEach((el) => {
    el.dataset.i18nAttr.split(';').forEach((pair) => {
      const [attr, key] = pair.split(':').map((s) => s.trim());
      if (attr && key) el.setAttribute(attr, t(key));
    });
  });
}

function applyDocument() {
  const html = document.documentElement;
  html.lang = lang; html.dir = dir();
  document.title = t('meta.title');
  const desc = document.querySelector('meta[name="description"]'); if (desc) desc.content = t('meta.description');
  document.querySelectorAll('meta[property="og:title"],meta[name="twitter:title"]').forEach((m) => (m.content = t('meta.title')));
  document.querySelectorAll('meta[property="og:description"],meta[name="twitter:description"]').forEach((m) => (m.content = t('meta.description')));
  const ogl = document.querySelector('meta[property="og:locale"]'); if (ogl) ogl.content = lang === 'ar' ? 'ar_EG' : 'en_US';
  applyStaticTranslations();
}

export function setLang(next) {
  lang = next === 'en' ? 'en' : 'ar';
  store.set(KEY, lang);
  applyDocument();
  document.dispatchEvent(new CustomEvent('khalid:langchange', { detail: { lang } }));
}

/** Run `fn` now and again every time the language changes. */
export function onLang(fn) { fn(); document.addEventListener('khalid:langchange', () => fn()); }

export function initI18n() {
  applyDocument();
  const btn = document.getElementById('lang-toggle');
  if (btn) btn.addEventListener('click', () => setLang(lang === 'ar' ? 'en' : 'ar'));
}
