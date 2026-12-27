/* ==========================================================================
   NETWORK — the marks that build the letter K in the "network" section.
   Social links come from data/site.js (one source of truth); the technology
   marks mirror the stack already listed in data/skills.js.
   Order = stroke order: the first 7 marks are the stem (top to bottom), the
   next 6 the upper arm, the last 6 the lower arm (see js/sections/network.js).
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
  /* ---------- stem, top to bottom (7) ---------- */
  social('github'),
  tech('javascript', 'JavaScript', 'code', 'https://developer.mozilla.org/docs/Web/JavaScript'),
  social('linkedin'),
  tech('react', 'React', 'atom', 'https://react.dev'),
  tech('nodejs', 'Node.js', 'server', 'https://nodejs.org'),
  tech('python', 'Python', 'terminal', 'https://www.python.org'),
  social('whatsapp'),

  /* ---------- upper arm (6) ---------- */
  tech('git', 'Git', 'branch', 'https://git-scm.com'),
  tech('threejs', 'Three.js', 'cube', 'https://threejs.org'),
  social('email'),
  tech('leaflet', 'Leaflet', 'map', 'https://leafletjs.com'),
  social('instagram'),
  tech('vercel', 'Vercel', 'rocket', 'https://vercel.com'),

  /* ---------- lower arm (6) ---------- */
  social('telegram'),
  tech('html', 'HTML', 'globe', 'https://developer.mozilla.org/docs/Web/HTML'),
  tech('css', 'CSS', 'palette', 'https://developer.mozilla.org/docs/Web/CSS'),
  tech('mongodb', 'MongoDB', 'database', 'https://www.mongodb.com'),
  tech('arcgis', 'ArcGIS', 'compass', 'https://www.arcgis.com'),
  tech('linux', 'Linux', 'cpu', 'https://www.kernel.org')
];

export default networkMarks;
