/* ==========================================================================
   NETWORK — the marks that make up the K.
   The composition is the letter K: a stem of 7 marks and two arms of 6, so
   his initial is the centre of the section and reads at a glance. The three
   strokes meet at one point — the stem's middle mark — and each arm's tip
   lands level with the end of the stem. The marks assemble into the K when the
   section comes into view, drift a little with the pointer, show their name on
   hover/focus, and a press grows the mark to the centre and reveals its link.
   One requestAnimationFrame loop, no dependencies, nothing painted while the
   section is off-screen or once it has settled.
   ========================================================================== */
import { $, esc } from '../core/dom.js';
import { networkMarks } from '../../data/network.js';
import { onLang, t } from '../core/i18n.js';
import { icon } from '../ui/icons.js';

/* --------------------------------------------------------------- geometry */
/** Design units: the stage is 1000 units wide (100cqw), so 10 units = 1cqw. */
const GAP = 7;            // the sliver of air every two marks keep between them
const STEM_N = 7;         // the vertical stroke
const STEM_SIZE = 96;
const STEM_STEP = STEM_SIZE + GAP;
const STEM_TOP = -(STEM_STEP * (STEM_N - 1)) / 2;
const STEM_BOTTOM = -STEM_TOP;
const STEM_X = -285;      // one x for the whole stem
const ARM_N = 6;          // one mark shorter than the stem: a K, not a Y
const ARM_SIZE = 90;
const ARM_STEP = ARM_SIZE + GAP;
const ARM_START = (STEM_SIZE + ARM_SIZE) / 2 + GAP; // from the junction, so the
                                                    // first arm mark sits one gap
                                                    // off the stem's middle mark
const ARM_ANGLE = 32;     // degrees off horizontal; over ARM_START + 5 * ARM_STEP
                          // this puts each tip level with the end of the stem
const SCALE = 1.05;       // the whole letter, so it fills the stage on a phone
const CHOSEN_SIZE = 230;  // what a pressed mark grows to
const CHOSEN_HOLD = 9;    // seconds before it releases itself
const FLY_DUR = 1.15;     // travel time per mark on the way in
const SETTLE_AT = 2.7;    // the whole letter is drawn by then

const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
const smooth = (v) => { v = clamp01(v); return v * v * (3 - 2 * v); };

/** [x, y, diameter] for every mark, in reading order: stem, upper arm, lower.
 *  Both arms radiate from the stem's middle mark, so the stem, the upper arm
 *  and the lower arm meet at that one point. The result is centred on its own
 *  bounding box and scaled, so the letter stays optically centred and keeps
 *  the same proportions at every width. */
function kLayout() {
  const raw = [];
  const rad = (ARM_ANGLE * Math.PI) / 180;
  for (let i = 0; i < STEM_N; i += 1) {
    raw.push([STEM_X, STEM_TOP + STEM_STEP * i, STEM_SIZE]);
  }
  for (const dir of [-1, 1]) {   // upper arm, then lower arm
    for (let i = 0; i < ARM_N; i += 1) {
      const reach = ARM_START + ARM_STEP * i;
      raw.push([STEM_X + Math.cos(rad) * reach, dir * Math.sin(rad) * reach, ARM_SIZE]);
    }
  }
  const xs = raw.flatMap(([x, , s]) => [x - s / 2, x + s / 2]);
  const ys = raw.flatMap(([, y, s]) => [y - s / 2, y + s / 2]);
  const cx = (Math.min(...xs) + Math.max(...xs)) / 2;
  const cy = (Math.min(...ys) + Math.max(...ys)) / 2;
  return raw.map(([x, y, s]) => [(x - cx) * SCALE, (y - cy) * SCALE, s * SCALE]);
}

export function renderNetwork() {
  const stage = $('#net-stage');
  if (!stage) return;

  const label = $('#net-chosen', stage);
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  const layout = kLayout();

  /* ------------------------------------------------------------- the marks */
  const items = networkMarks.slice(0, layout.length).map((mark, i) => {
    const [x, y, size] = layout[i];
    const el = document.createElement('button');
    el.type = 'button';
    el.className = 'net__mark';
    el.style.setProperty('--d', `${size / 10}cqw`);
    el.dataset.label = mark.label;
    el.innerHTML = icon(mark.icon);
    el.setAttribute('aria-label', mark.label);
    el.setAttribute('aria-pressed', 'false');
    stage.insertBefore(el, label);

    // Scattered starting point for the assembly: a golden-angle spiral out.
    const angle = i * 2.39996;
    const radius = 330 + (i % 5) * 26;
    const item = {
      el, mark, x, y, size,
      depth: 0.35 + Math.min(1, Math.hypot(x, y) / 400) * 0.65,
      from: [Math.cos(angle) * radius, Math.sin(angle) * radius * 0.92],
      delay: 0.12 + i * 0.052,
      spin: (i % 2 ? 1 : -1) * 34
    };
    el.addEventListener('click', () => choose(item));
    return item;
  });

  /* ----------------------------------------------------------- interaction */
  let chosen = null;
  let chosenTimer = 0;
  let clock = 0;   // seconds since the assembly started
  let settled = false;
  let visible = false;
  let raf = 0;
  let last = 0;
  let aimX = 0, aimY = 0, dx = 0, dy = 0;

  function setLabel(item) {
    if (!item) {
      label.hidden = true;
      label.textContent = '';
      label.removeAttribute('href');
      return;
    }
    label.innerHTML = `${esc(item.mark.label)}${icon('arrow-up-right')}`;
    label.href = item.mark.href;
    if (/^https?:/.test(item.mark.href)) {
      label.target = '_blank';
      label.rel = 'noopener noreferrer';
    } else {
      label.removeAttribute('target');
      label.removeAttribute('rel');
    }
    label.setAttribute('aria-label', `${item.mark.label} — ${t('network.open')}`);
    label.hidden = false;
  }

  function choose(item) {
    const next = item === chosen ? null : item;
    if (chosen) chosen.el.classList.remove('is-chosen');
    chosen = next;
    if (chosen) chosen.el.classList.add('is-chosen');
    items.forEach((it) => it.el.setAttribute('aria-pressed', String(it === chosen)));
    setLabel(chosen);
    clearTimeout(chosenTimer);
    if (chosen) {
      chosenTimer = setTimeout(() => {
        if (document.activeElement !== label && !label.matches(':hover')) choose(null);
        else chosenTimer = setTimeout(() => choose(null), 6000);
      }, CHOSEN_HOLD * 1000);
    }
    paint();
  }

  /* -------------------------------------------------------------- painting */
  function paint() {
    const time = reduce.matches ? SETTLE_AT : clock;
    items.forEach((it) => {
      const p = smooth((time - it.delay) / FLY_DUR);
      let x = it.from[0] + (it.x - it.from[0]) * p;
      let y = it.from[1] + (it.y - it.from[1]) * p;
      x += dx * it.depth * 15;
      y += dy * it.depth * 15;
      let scale = 0.55 + 0.45 * p;
      let rot = (1 - p) * it.spin;
      let opacity = p;

      if (chosen === it) {
        x = 0; y = -20; rot = 0; scale = CHOSEN_SIZE / it.size; opacity = 1;
      } else if (chosen) {
        opacity *= 0.2;
      }

      it.el.style.transform =
        `translate(-50%,-50%) translate(${(x / 10).toFixed(2)}cqw,${(y / 10).toFixed(2)}cqw)` +
        ` rotate(${rot.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
      it.el.style.opacity = opacity.toFixed(3);
    });
  }

  /* The loop only runs while there is something to draw: the assembly on the
     way in, or the pointer drift still easing out. */
  function tick(now) {
    const dt = Math.min(0.05, (now - last) / 1000 || 0);
    last = now;
    if (!settled) {
      clock += dt;
      if (clock >= SETTLE_AT) { clock = SETTLE_AT; settled = true; }
    }
    dx += (aimX - dx) * Math.min(1, dt * 9);
    dy += (aimY - dy) * Math.min(1, dt * 9);
    paint();
    const drifting = Math.abs(aimX - dx) > 0.002 || Math.abs(aimY - dy) > 0.002;
    if (!settled || drifting) {
      raf = requestAnimationFrame(tick);
    } else {
      raf = 0;
    }
  }

  function wake() {
    if (raf || reduce.matches || document.hidden || !visible) { paint(); return; }
    last = performance.now();
    raf = requestAnimationFrame(tick);
  }

  /* ---------------------------------------------------------------- events */
  stage.addEventListener('pointermove', (e) => {
    const box = stage.getBoundingClientRect();
    aimX = (2 * (e.clientX - box.left)) / box.width - 1;
    aimY = (2 * (e.clientY - box.top)) / box.height - 1;
    wake();
  }, { passive: true });
  const reset = () => { aimX = 0; aimY = 0; wake(); };
  stage.addEventListener('pointerleave', reset);
  stage.addEventListener('pointercancel', reset);
  stage.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && chosen) { e.stopPropagation(); choose(null); }
  });

  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) {
      // re-assemble every time the section comes back into view
      if (settled) { clock = 0; settled = false; }
      wake();
    } else {
      cancelAnimationFrame(raf); raf = 0;
    }
  }, { threshold: 0.2 }).observe(stage);

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { cancelAnimationFrame(raf); raf = 0; } else wake();
  });
  if (reduce.addEventListener) reduce.addEventListener('change', () => { clock = 0; settled = false; wake(); });
  onLang(() => { setLabel(chosen); paint(); });

  paint();
}
