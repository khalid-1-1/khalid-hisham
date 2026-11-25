/** Scroll reveal, progress bar, back-to-top, spotlight hover, hero parallax + HUD, page loader. */
import { $, $$, rafThrottle, prefersReducedMotion, isCoarse } from '../core/dom.js';
import { getLang, t } from '../core/i18n.js';
import { site } from '../../data/site.js';

/** Observe .reveal elements (also those added later via `observeReveals(root)`). */
let io;
export function observeReveals(root = document) {
  const els = $$('.reveal:not(.is-in)', root);
  if (!('IntersectionObserver' in window) || prefersReducedMotion()) { els.forEach((e) => e.classList.add('is-in')); return; }
  io ||= new IntersectionObserver((entries) => entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } }), { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
  els.forEach((e) => io.observe(e));
}

export function initProgress() {
  const bar = $('.scroll-progress__bar'), top = $('#to-top');
  const update = rafThrottle(() => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const p = max > 0 ? Math.min(1, window.scrollY / max) : 0;
    bar && bar.style.setProperty('--p', p.toFixed(4));
    top && top.classList.toggle('is-shown', window.scrollY > window.innerHeight * 0.9);
    const hs = $('#hud-scroll'); if (hs) hs.textContent = String(Math.round(p * 100)).padStart(3, '0') + '%';
  });
  window.addEventListener('scroll', update, { passive: true }); window.addEventListener('resize', update); update();
  top && top.addEventListener('click', () => window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' }));
}

/** Pointer-follow spotlight for any `.spot` element (event delegation, one listener). */
export function initSpotlight() {
  if (isCoarse()) return;
  document.addEventListener('pointermove', (e) => {
    const el = e.target.closest && e.target.closest('.spot'); if (!el) return;
    const r = el.getBoundingClientRect(); el.style.setProperty('--mx', (e.clientX - r.left) + 'px'); el.style.setProperty('--my', (e.clientY - r.top) + 'px');
  }, { passive: true });
}

/** Hero: live clock (Cairo), cursor readout, very subtle parallax. */
export function initHero() {
  const hero = $('#home'); if (!hero) return;
  const timeEl = $('#hud-time'), curEl = $('#hud-cursor');
  if (timeEl) {
    const fmt = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false, timeZone: site.location.timeZone });
    const tick = () => { timeEl.textContent = fmt.format(new Date()); }; tick(); setInterval(() => { if (!document.hidden) tick(); }, 1000);
  }
  if (curEl && !isCoarse()) hero.addEventListener('pointermove', (e) => {
    const r = hero.getBoundingClientRect(); const x = Math.round(((e.clientX - r.left) / r.width) * 1000), y = Math.round(((e.clientY - r.top) / r.height) * 1000);
    curEl.textContent = `${String(x).padStart(4, '0')} · ${String(y).padStart(4, '0')}`;
  }, { passive: true });
  if (!prefersReducedMotion() && !isCoarse()) {
    const card = $('.hero__card'), canvas = $('#hero-canvas');
    const par = rafThrottle(() => {
      const y = Math.min(window.scrollY, window.innerHeight); if (y >= window.innerHeight) return;
      if (card) card.style.transform = `translateY(${y * -0.08}px)`;
      if (canvas) canvas.style.transform = `translateY(${y * 0.12}px)`;
    });
    window.addEventListener('scroll', par, { passive: true });
  }
}

/** Light page loader: hide as soon as fonts+load are ready, never longer than 1.4s. */
export function initLoader() {
  const done = () => document.documentElement.classList.add('is-loaded');
  const ready = Promise.race([
    new Promise((r) => (document.readyState === 'complete' ? r() : window.addEventListener('load', r, { once: true }))),
    new Promise((r) => setTimeout(r, 1400))
  ]);
  ready.then(() => (document.fonts && document.fonts.ready ? Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 400))]) : null)).then(done, done);
}
