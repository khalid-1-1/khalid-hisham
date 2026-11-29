/* ==========================================================================
   GAMES — to add a game: put the HTML file in /games and append an entry.
   `icon` is a key from js/ui/icons.js.  Set `comingSoon: true` to show the
   card without a play button.  Existing game URLs are unchanged.
   ========================================================================== */
export const games = [
  {
    id: 'road-rush', icon: 'car',
    title: { ar: '3D Road Rush', en: '3D Road Rush' },
    description: {
      ar: 'لعبة سباق سيارات ثلاثية الأبعاد على طريق لا ينتهي. غيّر المسار وتفادى السيارات وحاول تكسر أعلى مسافة.',
      en: 'A 3D endless highway racing game. Switch lanes, dodge traffic and try to beat your best distance.'
    },
    controls: {
      ar: 'التحكم: مفاتيح A / D أو الأسهم، و Space للفرامل، وأزرار الشاشة على الموبايل',
      en: 'Controls: A / D or arrow keys, Space to brake, on-screen buttons on mobile'
    },
    technologies: ['Three.js', 'JavaScript', 'WebGL'],
    url: 'games/road-rush.html',
    credit: 'https://arab-web.vercel.app',
    comingSoon: false
  },
  {
    id: 'racing-3d', icon: 'flag',
    title: { ar: 'سباق ثلاثي الأبعاد', en: 'Racing 3D' },
    description: {
      ar: 'لعبة سباق سيارات ثلاثية الأبعاد لا نهاية لها على الطريق السريع. غيّر المسارات وتفادَ السيارات واجمع النيترو والعملات لكسر أعلى رقم قياسي لك.',
      en: 'A 3D endless highway racing game. Switch lanes, dodge traffic, collect nitro and coins, and try to beat your highest score.'
    },
    controls: {
      ar: 'التحكم: مفاتيح A / D أو الأسهم، و Space للفرامل. تدعم أيضاً أزرار الشاشة وإيماءات السحب على الهاتف.',
      en: 'Controls: A / D or arrow keys, Space to brake; on-screen buttons and swipe gestures on mobile'
    },
    technologies: ['Three.js', 'JavaScript', 'WebGL'],
    url: 'games/3D-Racing.html',
    credit: 'https://arab-web.vercel.app',
    comingSoon: false
  },
  {
    id: 'memory-game', icon: 'grid',
    title: { ar: 'لعبة الذاكرة', en: 'Memory Game' },
    description: {
      ar: 'لعبة ذاكرة بثلاثة مستويات (سهل / متوسط / صعب) مع عدّاد للحركات والوقت وزر تلميح.',
      en: 'A memory game with three levels (easy / medium / hard), a moves and time counter, and a hint button.'
    },
    controls: { ar: 'التحكم: بالماوس أو باللمس', en: 'Controls: mouse or touch' },
    technologies: ['HTML', 'CSS', 'JavaScript'],
    url: 'games/memory-game.html',
    comingSoon: false
  },
  {
    id: 'chess', icon: 'chess',
    title: { ar: 'شطرنج ألترا', en: 'Chess Ultra' },
    description: {
      ar: 'شطرنج كامل ضد بوت بأربع مستويات من 800 لحد 2000 ELO، مع تلميحات وتراجع عن الحركة ومراجعة الحركات بعد اللعب، ونسخ PGN وFEN.',
      en: 'Full chess against a bot with four levels from 800 to 2000 ELO, plus hints, undo, post-game move review, and PGN / FEN export.'
    },
    controls: { ar: 'التحكم: بالماوس أو باللمس', en: 'Controls: mouse or touch' },
    technologies: ['JavaScript', 'Web Workers', 'Web Audio'],
    url: 'games/chess.html',
    comingSoon: false
  },
  {
    id: 'xo-game', icon: 'hash',
    title: { ar: 'إكس أو', en: 'Tic-Tac-Toe (XO)' },
    description: {
      ar: 'إكس أو بقواعد تحددها بنفسك: لوحة من 3×3 لحد 8×8، وعدد العلامات اللازمة للفوز، وتلعب ضد الكمبيوتر بأربعة مستويات أو مع صاحبك على نفس الجهاز.',
      en: 'Tic-Tac-Toe with rules you set: boards from 3×3 up to 8×8, a custom win length, and four AI levels — or two players on one device.'
    },
    controls: { ar: 'التحكم: بالماوس أو باللمس', en: 'Controls: mouse or touch' },
    technologies: ['HTML', 'CSS', 'JavaScript'],
    url: 'games/xo-game.html',
    comingSoon: false
  },
  {
    id: 'space-defender', icon: 'rocket',
    title: { ar: 'مدافع الفضاء', en: 'Space Defender' },
    description: {
      ar: 'لعبة إطلاق نار فضائية بموجات أعداء متصاعدة وزعيم كل 5 موجات. اجمع الدرع والإطلاق السريع وقوة النيران، وابنِ مضاعف نقاط لتحطيم رقمك القياسي.',
      en: 'A space shooter with escalating enemy waves and a boss every 5 waves. Collect shields, rapid fire and weapon upgrades, and build a score multiplier to beat your record.'
    },
    controls: {
      ar: 'التحكم: اسحب بإصبعك أو حرّك الماوس أو الأسهم / WASD. الإطلاق تلقائي، و P للإيقاف المؤقت',
      en: 'Controls: drag with your finger, move the mouse, or use arrows / WASD. Auto-fire, P to pause'
    },
    technologies: ['Canvas', 'JavaScript', 'Web Audio'],
    url: 'games/space-defender.html',
    comingSoon: false
  }
];

export default games;
