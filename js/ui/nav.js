/**
 * Navigation: desktop link bar with sliding active indicator, calm sticky
 * behaviour (hides on scroll-down, returns on scroll-up), accessible mobile
 * drawer (focus trap, ESC, inert page), scroll-spy and smooth in-page links.
 */
import { $, $$, rafThrottle, prefersReducedMotion } from '../core/dom.js';
import { nav as NAV } from '../../data/site.js';
import { t, onLang } from '../core/i18n.js';
import { icon } from './icons.js';

let sections = [];
let addItem = () => {};
/** Add a nav entry (before Contact) after init — used when the audio section is enabled. */
export const addNavItem = (it) => addItem(it);              // [{id, el}]
let active = null;

export function initNav(extraItems = []) {
  const header = $('#nav'), links = $('#nav-links'), drawer = $('#drawer'), list = $('#drawer-list'), menuBtn = $('#menu-btn'), main = $('#main');
  const items = [...NAV, ...extraItems];
  const build = () => {
    links.innerHTML = items.map((it, i) =>
      `<a class="nav__link" href="#${it.id}" data-id="${it.id}"><small>${String(i + 1).padStart(2, '0')}</small>${t('nav.' + it.id)}</a>`).join('') + '<span class="nav__indicator" aria-hidden="true"></span>';
    list.innerHTML = items.map((it, i) =>
      `<a class="drawer__link" href="#${it.id}" data-id="${it.id}"><small>${String(i + 1).padStart(2, '0')}</small>${t('nav.' + it.id)}</a>`).join('');
    sections = items.map((it) => ({ id: it.id, el: document.getElementById(it.id) })).filter((s) => s.el);
    setActive(active, true);
  };
  addItem = (it) => { if (items.some((x) => x.id === it.id)) return; const i = items.findIndex((x) => x.id === 'contact'); items.splice(i < 0 ? items.length : i, 0, it); build(); };
  onLang(build);

  /* ---- active section (scroll-spy) ---- */
  const spy = rafThrottle(() => {
    const probe = window.innerHeight * 0.38; let cur = null;
    for (const s of sections) { const r = s.el.getBoundingClientRect(); if (r.top <= probe && r.bottom > probe) cur = s.id; }
    if (cur !== active) setActive(cur);
  });
  function setActive(id, force) {
    if (id === active && !force) return; active = id;
    $$('.nav__link, .drawer__link').forEach((a) => { if (a.dataset.id === id) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
    const cur = $(`.nav__link[data-id="${id}"]`), ind = $('.nav__indicator', links);
    if (cur && ind) {
      const lr = links.getBoundingClientRect(), r = cur.getBoundingClientRect(), rtl = document.documentElement.dir === 'rtl';
      const x = rtl ? lr.right - r.right : r.left - lr.left;
      ind.style.setProperty('--w', r.width + 'px'); ind.style.setProperty('--x', x + 'px'); ind.style.setProperty('--o', '1');
    } else if (ind) ind.style.setProperty('--o', '0');
  }

  /* ---- sticky: hide on scroll-down, show on scroll-up ---- */
  let lastY = window.scrollY;
  const sticky = rafThrottle(() => {
    const y = window.scrollY; header.classList.toggle('is-scrolled', y > 24);
    const goingDown = y > lastY + 6, goingUp = y < lastY - 6;
    if (!drawer.classList.contains('is-open')) {
      if (y > 480 && goingDown && !header.contains(document.activeElement)) header.classList.add('is-hidden');
      else if (goingUp || y <= 480) header.classList.remove('is-hidden');
    }
    if (goingDown || goingUp) lastY = y;
  });
  header.addEventListener('focusin', () => header.classList.remove('is-hidden'));
  window.addEventListener('scroll', () => { spy(); sticky(); }, { passive: true });
  window.addEventListener('resize', () => setActive(active, true));

  /* ---- mobile drawer ---- */
  const focusables = () => $$('a[href], button:not([disabled])', header).concat($$('a[href]', drawer)).filter((el) => el.offsetParent !== null || el === menuBtn);
  function setDrawer(open) {
    drawer.classList.toggle('is-open', open); document.body.classList.toggle('menu-open', open); document.body.classList.toggle('is-locked', open);
    menuBtn.setAttribute('aria-expanded', String(open)); menuBtn.setAttribute('aria-label', t(open ? 'nav.menu.close' : 'nav.menu'));
    menuBtn.innerHTML = icon(open ? 'close' : 'menu');
    if (open) { main.setAttribute('inert', ''); header.classList.remove('is-hidden'); } else main.removeAttribute('inert');
    drawer.toggleAttribute('inert', !open);
    if (open) $('.drawer__link', drawer)?.focus({ preventScroll: true });
  }
  drawer.setAttribute('inert', '');
  menuBtn.addEventListener('click', () => setDrawer(!drawer.classList.contains('is-open')));
  document.addEventListener('keydown', (e) => {
    if (!drawer.classList.contains('is-open')) return;
    if (e.key === 'Escape') { setDrawer(false); menuBtn.focus({ preventScroll: true }); }
    if (e.key === 'Tab') { // simple focus trap between menu button, drawer links & tools
      const f = [$('#lang-toggle'), $('#theme-toggle'), menuBtn, ...$$('.drawer__link', drawer)]; const i = f.indexOf(document.activeElement);
      if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
    }
  });
  window.matchMedia('(min-width: 1100px)').addEventListener('change', (e) => { if (e.matches && drawer.classList.contains('is-open')) setDrawer(false); });
  document.addEventListener('khalid:langchange', () => menuBtn.setAttribute('aria-label', t(drawer.classList.contains('is-open') ? 'nav.menu.close' : 'nav.menu')));

  /* ---- in-page anchors ----
     Robust against mobile quirks: the drawer is closed (scroll-lock released) FIRST, the scroll starts on the
     next tick from computed coordinates, and the landing position is verified and corrected afterwards
     (lazy images / reveal transforms can shift layout while a smooth scroll is running). */
  const offsetTop = () => parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
  const landing = (el) => Math.max(0, Math.round(el.getBoundingClientRect().top + window.scrollY - offsetTop()));
  let navToken = 0;
  let fixTimers = [];
  const cancelFix = () => { fixTimers.forEach(clearTimeout); fixTimers = []; };
  // Any user scroll input cancels the landing correction, so it never pulls you back.
  ['wheel', 'touchstart', 'pointerdown', 'keydown'].forEach((ev) => window.addEventListener(ev, cancelFix, { passive: true }));
  function goTo(target) {
    cancelFix();
    const smooth = !prefersReducedMotion();
    window.scrollTo({ top: landing(target), behavior: smooth ? 'smooth' : 'auto' });
    fixTimers = [900, 1800].map((ms) => setTimeout(() => {
      if (Math.abs(target.getBoundingClientRect().top - offsetTop()) > 24) window.scrollTo({ top: landing(target), behavior: 'auto' });
    }, ms));
  }
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]'); if (!a) return;
    const id = a.getAttribute('href').slice(1); const target = id ? document.getElementById(id) : null;
    if (id && !target) return;
    e.preventDefault();
    const wasOpen = drawer.classList.contains('is-open');
    if (wasOpen) setDrawer(false);
    setTimeout(() => {
      if (target) goTo(target); else window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
      if (id) history.pushState(null, '', '#' + id);
      if (target) { target.setAttribute('tabindex', '-1'); setTimeout(() => target.focus({ preventScroll: true }), 500); }
    }, wasOpen ? 80 : 0);
  });

  menuBtn.innerHTML = icon('menu');
  spy(); sticky();
}
