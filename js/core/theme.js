/** Dark (default) / light theme. Persisted in localStorage('khalid-theme'). */
import { store } from './dom.js';
const KEY = 'khalid-theme';
const COLORS = { dark: '#0e1011', light: '#f1f0e8' };

export const getTheme = () => (document.documentElement.dataset.theme === 'light' ? 'light' : 'dark');

export function setTheme(theme) {
  const next = theme === 'light' ? 'light' : 'dark';
  document.documentElement.dataset.theme = next;
  store.set(KEY, next);
  const meta = document.querySelector('meta[name="theme-color"]'); if (meta) meta.content = COLORS[next];
  const btn = document.getElementById('theme-toggle'); if (btn) btn.setAttribute('aria-pressed', String(next === 'light'));
  document.dispatchEvent(new CustomEvent('khalid:themechange', { detail: { theme: next } }));
}

export function initTheme() {
  setTheme(store.get(KEY, 'dark') === 'light' ? 'light' : 'dark');
  const btn = document.getElementById('theme-toggle');
  if (btn) btn.addEventListener('click', () => setTheme(getTheme() === 'dark' ? 'light' : 'dark'));
}
