/** Entry point — boots every module. Each section module renders itself from /data and re-renders on language change. */
import { initI18n } from './core/i18n.js';
import { initTheme } from './core/theme.js';
import { initNav, addNavItem } from './ui/nav.js';
import { initLoader, initProgress, initSpotlight, initHero, observeReveals } from './ui/effects.js';
import { renderHero } from './sections/hero.js';
import { renderNetwork } from './sections/network.js';
import { renderAbout } from './sections/about.js';
import { renderProjects } from './sections/projects.js';
import { renderGIS } from './sections/gis.js';
import { renderArsenal } from './sections/arsenal.js';
import { renderCertificates } from './sections/certificates.js';
import { renderLab } from './sections/lab.js';
import { renderJourney } from './sections/journey.js';
import { renderAudio } from './sections/audio.js';
import { renderContact } from './sections/contact.js';

function safe(name, fn) { try { return fn(); } catch (err) { console.error(`[${name}]`, err); } }

initLoader();
safe('theme', initTheme);
safe('i18n', initI18n);
safe('hero', renderHero);
safe('network', renderNetwork);
safe('about', renderAbout);
safe('projects', renderProjects);
safe('gis', renderGIS);
safe('arsenal', renderArsenal);
safe('certificates', renderCertificates);
safe('lab', renderLab);
safe('journey', renderJourney);
safe('nav', () => initNav());
safe('effects', () => { initProgress(); initSpotlight(); initHero(); observeReveals(); });

// Audio is optional: files aren't shipped with the repo. Never blocks the page.
renderAudio().catch(() => false).then((has) => { if (has) addNavItem({ id: 'audio' }); safe('contact', () => renderContact(has)); observeReveals(); });
