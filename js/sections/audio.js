/** Audio section — renders only when the mp3 files actually exist on the server. */
import { $, esc } from '../core/dom.js';
import { audioTracks, AUDIO_ENABLED } from '../../data/audio.js';
import { onLang, L, t } from '../core/i18n.js';
import { icon } from '../ui/icons.js';

/** Probe with an <audio> element itself: works on any host (no HEAD/CORS/content-type quirks). */
function exists(src) {
  return new Promise((resolve) => {
    const a = new Audio(); let done = false;
    const end = (v) => { if (done) return; done = true; a.removeAttribute('src'); a.load(); resolve(v); };
    a.preload = 'metadata';
    a.addEventListener('loadedmetadata', () => end(true), { once: true });
    a.addEventListener('canplay', () => end(true), { once: true });
    a.addEventListener('error', () => end(false), { once: true });
    setTimeout(() => end(false), 6000);
    a.src = src;
  });
}
const fmt = (s) => (isFinite(s) ? `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}` : '0:00');

/** @returns {Promise<boolean>} whether the section was enabled */
export async function renderAudio() {
  const sec = $('#audio'); if (!sec) return false;
  if (!AUDIO_ENABLED) { sec.remove(); return false; }
  const checks = await Promise.all(audioTracks.map((x) => exists(x.src)));
  const tracks = audioTracks.filter((_, i) => checks[i]);
  if (!tracks.length) { sec.remove(); document.querySelectorAll('[data-needs-audio]').forEach((el) => el.remove()); return false; }

  const audio = new Audio(); audio.preload = 'none'; let current = null;
  const list = $('#audio-list');
  const row = (x) => `<li class="track" data-id="${x.id}"><button class="track__play" type="button" aria-label="${t('audio.play')}">${icon('play')}</button>
      <div class="track__info"><h4>${L(x.title)}</h4><input class="track__seek" type="range" min="0" max="100" value="0" step="0.1" aria-label="${t('audio.seek')}"></div><span class="track__time" dir="ltr">0:00</span></li>`;
  const paint = () => {
    list.innerHTML = ['quran', 'nasheed'].map((k) => {
      const g = tracks.filter((x) => x.kind === k); if (!g.length) return '';
      return `<li class="track-group"><h3 class="track-group__title">${icon(k === 'quran' ? 'book' : 'volume')}${t('audio.' + k)}<small class="mono">${String(g.length).padStart(2, '0')}</small></h3><ul class="tracks">${g.map(row).join('')}</ul></li>`;
    }).join('');
  };
  list.addEventListener('click', (e) => {
    const row = e.target.closest('.track'); if (!row || !e.target.closest('.track__play')) return;
    const tr = tracks.find((x) => x.id === row.dataset.id);
    if (current === tr.id) { audio.paused ? audio.play() : audio.pause(); return; }
    current = tr.id; audio.src = tr.src; audio.play().catch(() => {});
  });
  list.addEventListener('input', (e) => { if (e.target.classList.contains('track__seek') && audio.duration) audio.currentTime = (e.target.value / 100) * audio.duration; });
  const curRow = () => list.querySelector(`.track[data-id="${current}"]`);
  const sync = () => {
    list.querySelectorAll('.track').forEach((r) => { const on = r.dataset.id === current && !audio.paused; r.classList.toggle('is-playing', on); r.querySelector('.track__play').innerHTML = icon(on ? 'pause' : 'play'); r.querySelector('.track__play').setAttribute('aria-label', t(on ? 'audio.pause' : 'audio.play')); });
  };
  audio.addEventListener('play', sync); audio.addEventListener('pause', sync); audio.addEventListener('ended', sync);
  audio.addEventListener('timeupdate', () => { const r = curRow(); if (!r) return; r.querySelector('.track__seek').value = audio.duration ? (audio.currentTime / audio.duration) * 100 : 0; r.querySelector('.track__time').textContent = `${fmt(audio.currentTime)} / ${fmt(audio.duration)}`; });
  audio.addEventListener('error', () => { /* a broken file never breaks the page */ });
  onLang(() => { const keep = current; paint(); current = keep; sync(); });
  sec.hidden = false;
  return true;
}
