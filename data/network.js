/* ==========================================================================
   NETWORK — the marks that orbit the KH mark in the "network" section.
   Social links come from data/site.js (one source of truth); the technology
   marks mirror the stack already listed in data/skills.js.
   Order = ring order: the first 6 sit on the inner ring, the next 8 on the
   middle ring, the last 7 on the outer ring (see js/sections/network.js).
   To add or swap a mark, edit the list; the layout keeps its shape.
   Icons: see js/ui/icons.js
   ========================================================================== */
import { socials } from './site.js';

const social = (id) => {
  const s = socials.find((item) => item.id === id);
  if (!s) throw new Error(`[network] unknown social: ${id}`);
  return { id: s.id, label: s.label, icon: s.icon, href: s.href };
};

const tech = (id, label, icon, href) => ({ id, label, icon, href });

export const networkMarks = [
  /* ---------- inner ring (6) ---------- */
  social('github'),
  tech('javascript', 'JavaScript', 'code', 'https://developer.mozilla.org/docs/Web/JavaScript'),
  social('linkedin'),
  tech('react', 'React', 'atom', 'https://react.dev'),
  tech('nodejs', 'Node.js', 'server', 'https://nodejs.org'),
  tech('python', 'Python', 'terminal', 'https://www.python.org'),

  /* ---------- middle ring (8) ---------- */
  social('whatsapp'),
  tech('git', 'Git', 'branch', 'https://git-scm.com'),
  social('tiktok'),
  tech('threejs', 'Three.js', 'cube', 'https://threejs.org'),
  social('email'),
  tech('leaflet', 'Leaflet', 'map', 'https://leafletjs.com'),
  social('instagram'),
  tech('vercel', 'Vercel', 'rocket', 'https://vercel.com'),

  /* ---------- outer ring (7) ---------- */
  social('telegram'),
  tech('html', 'HTML', 'globe', 'https://developer.mozilla.org/docs/Web/HTML'),
  tech('css', 'CSS', 'palette', 'https://developer.mozilla.org/docs/Web/CSS'),
  tech('mongodb', 'MongoDB', 'database', 'https://www.mongodb.com'),
  tech('arcgis', 'ArcGIS', 'compass', 'https://www.arcgis.com'),
  tech('linux', 'Linux', 'cpu', 'https://www.kernel.org'),
  social('facebook')
];

export default networkMarks;
