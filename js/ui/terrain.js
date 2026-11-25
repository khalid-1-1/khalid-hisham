/**
 * Topographic terrain renderer (Canvas 2D, marching squares).
 * Used by the hero background and the interactive GIS map. Self-contained,
 * no libraries. Performance guards: capped DPR, coarse grid on phones, ~24fps,
 * paused when off-screen / tab hidden, single static frame for reduced motion.
 */
import { prefersReducedMotion } from '../core/dom.js';

/* ---- seeded value noise ------------------------------------------------ */
function makeNoise(seed = 1) {
  let s = seed >>> 0; const rnd = () => ((s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296);
  const perm = new Uint8Array(512), val = new Float32Array(256);
  const base = Array.from({ length: 256 }, (_, i) => i);
  for (let i = 255; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [base[i], base[j]] = [base[j], base[i]]; }
  for (let i = 0; i < 512; i++) perm[i] = base[i & 255];
  for (let i = 0; i < 256; i++) val[i] = rnd();
  const fade = (t) => t * t * (3 - 2 * t);
  return (x, y) => {
    const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
    const X = xi & 255, Y = yi & 255, u = fade(xf), v = fade(yf);
    const a = val[perm[perm[X] + Y]], b = val[perm[perm[X + 1] + Y]];
    const c = val[perm[perm[X] + Y + 1]], d = val[perm[perm[X + 1] + Y + 1]];
    return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
  };
}

/** Elevation function h(x,y,t) ∈ ~[0,1]. x,y in "world" units (1 ≈ one screen height). */
export function makeTerrain(seed = 7) {
  const n = makeNoise(seed);
  return (x, y, t = 0) => (n(x * 1.6 + t * 0.05, y * 1.6) * 0.58 + n(x * 3.2 - t * 0.03, y * 3.2 + 9.1) * 0.29 + n(x * 6.4, y * 6.4 - t * 0.02) * 0.13);
}

const readColors = () => {
  const cs = getComputedStyle(document.documentElement);
  return { rgb: (cs.getPropertyValue('--contour') || '198,255,61').trim(), alpha: parseFloat(cs.getPropertyValue('--contour-alpha')) || 0.22,
           grid: cs.getPropertyValue('--grid-line').trim() || 'rgba(255,255,255,.06)', text: cs.getPropertyValue('--text-dim').trim() || '#aaa' };
};

export function mountTerrain(canvas, opts = {}) {
  const o = { cell: 22, levels: 12, animate: true, fill: false, pointer: 'bump', speed: 1, seed: 7, dprMax: 1.5, fps: 24,
              layers: { contours: true, grid: false, points: false }, onRead: null, ...opts };
  const ctx = canvas.getContext('2d', { alpha: true });
  const height = makeTerrain(o.seed);
  let W = 0, H = 0, dpr = 1, cols = 0, rows = 0, cell = o.cell, field = new Float32Array(0);
  let colors = readColors(), t = 0, raf = 0, last = 0, visible = true, running = false;
  const ptr = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5, on: false };
  const reduce = prefersReducedMotion();

  function resize() {
    const r = canvas.getBoundingClientRect(); if (!r.width || !r.height) return;
    dpr = Math.min(window.devicePixelRatio || 1, o.dprMax);
    W = r.width; H = r.height;
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    cell = window.innerWidth < 720 ? Math.max(o.cell * 1.35, 26) : o.cell;
    cols = Math.ceil(W / cell) + 1; rows = Math.ceil(H / cell) + 1; field = new Float32Array(cols * rows);
    draw();
  }

  function sample(nx, ny, time = t) { return height(nx * (W / H), ny, time); }

  function computeField() {
    const aspect = W / H, bump = o.pointer === 'bump' && ptr.on;
    for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
      const nx = (i * cell) / W, ny = (j * cell) / H;
      let h = height(nx * aspect, ny, t);
      if (bump) { const dx = (nx - ptr.x) * aspect, dy = ny - ptr.y; h += 0.16 * Math.exp(-(dx * dx + dy * dy) / 0.02); }
      field[j * cols + i] = h;
    }
  }

  function strokeLevel(L, lw, alpha) {
    const { rgb } = colors; ctx.beginPath();
    for (let j = 0; j < rows - 1; j++) for (let i = 0; i < cols - 1; i++) {
      const a = field[j * cols + i], b = field[j * cols + i + 1], c = field[(j + 1) * cols + i + 1], d = field[(j + 1) * cols + i];
      const k = (a >= L ? 8 : 0) | (b >= L ? 4 : 0) | (c >= L ? 2 : 0) | (d >= L ? 1 : 0);
      if (k === 0 || k === 15) continue;
      const x = i * cell, y = j * cell;
      const top = () => [x + cell * ((L - a) / (b - a)), y];
      const right = () => [x + cell, y + cell * ((L - b) / (c - b))];
      const bottom = () => [x + cell * ((L - d) / (c - d)), y + cell];
      const left = () => [x, y + cell * ((L - a) / (d - a))];
      const seg = (p, q) => { ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); };
      switch (k) {
        case 1: case 14: seg(left(), bottom()); break;
        case 2: case 13: seg(bottom(), right()); break;
        case 3: case 12: seg(left(), right()); break;
        case 4: case 11: seg(top(), right()); break;
        case 5: seg(top(), left()); seg(bottom(), right()); break;
        case 6: case 9: seg(top(), bottom()); break;
        case 7: case 8: seg(top(), left()); break;
        case 10: seg(top(), right()); seg(left(), bottom()); break;
      }
    }
    ctx.lineWidth = lw; ctx.strokeStyle = `rgba(${rgb},${alpha})`; ctx.stroke();
  }

  function draw() {
    if (!W) return;
    ctx.clearRect(0, 0, W, H); computeField();
    const { rgb, alpha } = colors;
    if (o.fill) { // hypsometric tint
      for (let j = 0; j < rows - 1; j++) for (let i = 0; i < cols - 1; i++) {
        const h = field[j * cols + i]; ctx.fillStyle = `rgba(${rgb},${Math.max(0, (h - 0.25)) * 0.28})`; ctx.fillRect(i * cell, j * cell, cell + 1, cell + 1);
      }
    }
    if (o.layers.grid) {
      ctx.strokeStyle = colors.grid; ctx.lineWidth = 1; ctx.beginPath(); const step = 64;
      for (let x = 0; x <= W; x += step) { ctx.moveTo(x + 0.5, 0); ctx.lineTo(x + 0.5, H); }
      for (let y = 0; y <= H; y += step) { ctx.moveTo(0, y + 0.5); ctx.lineTo(W, y + 0.5); }
      ctx.stroke();
    }
    if (o.layers.contours) {
      const lo = 0.22, hi = 0.82, n = o.levels;
      for (let k = 0; k < n; k++) { const L = lo + ((hi - lo) * k) / (n - 1), major = k % 4 === 0; strokeLevel(L, major ? 1.3 : 0.8, major ? alpha * 1.9 : alpha); }
    }
    if (o.layers.points) {
      ctx.fillStyle = `rgba(${rgb},0.9)`; ctx.strokeStyle = `rgba(${rgb},0.9)`; ctx.lineWidth = 1;
      const s = Math.max(3, Math.round(80 / cell));
      for (let j = 1; j < rows - 1; j += s) for (let i = 1; i < cols - 1; i += s) {
        const x = i * cell, y = j * cell; ctx.beginPath(); ctx.moveTo(x - 3, y); ctx.lineTo(x + 3, y); ctx.moveTo(x, y - 3); ctx.lineTo(x, y + 3); ctx.stroke();
      }
    }
    if (o.pointer === 'read' && ptr.on) { // crosshair
      const px = ptr.x * W, py = ptr.y * H;
      ctx.strokeStyle = `rgba(${rgb},0.8)`; ctx.lineWidth = 1; ctx.beginPath();
      ctx.moveTo(px, 0); ctx.lineTo(px, H); ctx.moveTo(0, py); ctx.lineTo(W, py); ctx.stroke();
      ctx.beginPath(); ctx.arc(px, py, 6, 0, Math.PI * 2); ctx.stroke();
    }
  }

  function readout() {
    if (!o.onRead) return;
    const h = height(ptr.x * (W / H), ptr.y, t);
    o.onRead({ x: ptr.x, y: ptr.y, elev: Math.round(120 + h * 380), px: Math.round(ptr.x * 1000), py: Math.round((1 - ptr.y) * 1000) });
  }

  function frame(now) {
    raf = requestAnimationFrame(frame);
    if (now - last < 1000 / o.fps) return; last = now;
    t += 0.04 * o.speed; ptr.x += (ptr.tx - ptr.x) * 0.15; ptr.y += (ptr.ty - ptr.y) * 0.15; draw();
  }
  function start() { if (running || reduce || !o.animate || !visible || document.hidden) return; running = true; raf = requestAnimationFrame(frame); }
  function stop() { running = false; cancelAnimationFrame(raf); }

  const ro = new ResizeObserver(() => resize()); ro.observe(canvas);
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; visible ? start() : stop(); }, { threshold: 0 }); io.observe(canvas);
  const onVis = () => (document.hidden ? stop() : start()); document.addEventListener('visibilitychange', onVis);
  const onTheme = () => { colors = readColors(); draw(); }; document.addEventListener('khalid:themechange', onTheme);

  function move(clientX, clientY) {
    const r = canvas.getBoundingClientRect(); if (!r.width) return;
    ptr.tx = Math.min(1, Math.max(0, (clientX - r.left) / r.width)); ptr.ty = Math.min(1, Math.max(0, (clientY - r.top) / r.height));
    ptr.on = true; if (!running) { ptr.x = ptr.tx; ptr.y = ptr.ty; draw(); } readout();
  }
  let moveTarget = o.pointerTarget || canvas;
  const onMove = (e) => { if (o.pointer !== 'none') move(e.clientX, e.clientY); };
  const onLeave = () => { if (o.pointer === 'bump') { ptr.on = false; if (!running) draw(); } };
  moveTarget.addEventListener('pointermove', onMove, { passive: true });
  moveTarget.addEventListener('pointerleave', onLeave, { passive: true });
  if (o.pointer === 'read') { // seed a readable position so the readout is never empty
    ptr.x = ptr.tx = 0.62; ptr.y = ptr.ty = 0.42; ptr.on = true;
  }
  resize(); start(); readout();

  return {
    setLayer(name, on) { o.layers[name] = !!on; draw(); },
    redraw: draw,
    nudge(dx, dy) { ptr.on = true; ptr.x = ptr.tx = Math.min(1, Math.max(0, ptr.x + dx)); ptr.y = ptr.ty = Math.min(1, Math.max(0, ptr.y + dy)); draw(); readout(); },
    destroy() { stop(); ro.disconnect(); io.disconnect(); document.removeEventListener('visibilitychange', onVis); document.removeEventListener('khalid:themechange', onTheme); moveTarget.removeEventListener('pointermove', onMove); moveTarget.removeEventListener('pointerleave', onLeave); },
    sample
  };
}
