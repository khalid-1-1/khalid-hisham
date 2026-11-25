/* ==========================================================================
   TECHNICAL ARSENAL — grouped skills, no progress bars.
   Add a skill: append { name, icon } to a group's `items`.
   `planned: true` marks a technology that belongs to an unreleased project
   (rendered with a dashed outline) so the page never overstates experience.
   Icons: see js/ui/icons.js
   ========================================================================== */
export const skillGroups = [
  { id: 'languages', icon: 'code',
    label: { ar: 'لغات البرمجة', en: 'Programming Languages' },
    items: [
      { name: 'JavaScript', icon: 'code' }, { name: 'Python', icon: 'terminal' },
      { name: 'HTML', icon: 'globe' }, { name: 'CSS', icon: 'palette' }
    ] },
  { id: 'frontend', icon: 'layout',
    label: { ar: 'تطوير الواجهات', en: 'Frontend Development' },
    items: [
      { name: 'React', icon: 'atom' }, { name: 'Tailwind CSS', icon: 'palette' },
      { name: 'Vanilla JS Modules', icon: 'code' }, { name: 'Responsive UI', icon: 'layout' },
      { name: 'Next.js', icon: 'layers', planned: true }
    ] },
  { id: 'backend', icon: 'server',
    label: { ar: 'الخلفية والأتمتة', en: 'Backend & Automation' },
    items: [
      { name: 'Node.js', icon: 'server' }, { name: 'Express', icon: 'server' },
      { name: 'MongoDB', icon: 'database' }, { name: 'Firebase', icon: 'database' },
      { name: 'WhatsApp Web API', icon: 'bot' }, { name: 'PM2', icon: 'cpu' }
    ] },
  { id: 'gis', icon: 'map',
    label: { ar: 'GIS والخرائط', en: 'GIS & Mapping' },
    items: [
      { name: 'GIS', icon: 'map' }, { name: 'Digital Mapping', icon: 'globe' },
      { name: 'ArcGIS', icon: 'globe' }, { name: 'AutoCAD', icon: 'compass' },
      { name: 'Leaflet', icon: 'map', planned: true }, { name: 'Proj4js', icon: 'compass', planned: true },
      { name: 'Turf.js', icon: 'layers', planned: true }, { name: 'PostGIS', icon: 'database', planned: true }
    ] },
  { id: 'tools', icon: 'wrench',
    label: { ar: 'أدوات التطوير', en: 'Development Tools' },
    items: [
      { name: 'Git', icon: 'branch' }, { name: 'GitHub', icon: 'github' },
      { name: 'VS Code', icon: 'code' }, { name: 'Linux', icon: 'terminal' },
      { name: 'Termux', icon: 'terminal' }, { name: 'Vercel', icon: 'globe' },
      { name: 'GitHub Pages', icon: 'globe' }
    ] },
  { id: 'interactive', icon: 'cube',
    label: { ar: 'التقنيات التفاعلية', en: 'Interactive Technologies' },
    items: [
      { name: 'Three.js', icon: 'cube' }, { name: 'WebGL', icon: 'layers' },
      { name: 'Canvas 2D', icon: 'palette' }, { name: 'Web Audio', icon: 'volume' },
      { name: 'Browser Games', icon: 'gamepad' }
    ] }
];

export default skillGroups;
