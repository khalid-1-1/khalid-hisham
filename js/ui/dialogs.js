/** Shared <dialog> helpers: open/close with focus restore, scroll-lock, backdrop click, ESC. */
import { $ } from '../core/dom.js';

export function openDialog(dlg, opener = document.activeElement) {
  if (!dlg || dlg.open) return;
  dlg._opener = opener;
  if (typeof dlg.showModal === 'function') dlg.showModal(); else dlg.setAttribute('open', '');
  document.body.classList.add('is-locked');
}
export function closeDialog(dlg) {
  if (!dlg || !dlg.open) return;
  if (typeof dlg.close === 'function') dlg.close(); else dlg.removeAttribute('open');
}
/** Wire common behaviour once. Call after the dialog exists in the DOM. */
export function wireDialog(dlg, { onClose } = {}) {
  dlg.addEventListener('click', (e) => { if (e.target === dlg) closeDialog(dlg); });          // click on backdrop
  dlg.addEventListener('close', () => {
    document.body.classList.remove('is-locked');
    const op = dlg._opener; if (op && op.isConnected && op.focus) op.focus({ preventScroll: true });
    if (onClose) onClose();
  });
  dlg.querySelectorAll('[data-close]').forEach((b) => b.addEventListener('click', () => closeDialog(dlg)));
}
export const dialogEl = (id) => $(`#${id}`);
