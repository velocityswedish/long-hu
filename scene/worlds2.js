/* Seven more worlds (10 total): one per day in rotation. Loaded after worlds.js. */

const pine = (x, y, s) => `
  <g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-7" y="-20" width="14" height="24" rx="4" fill="#7A5236"/>
    <path d="M0 -150 L44 -86 H24 L58 -34 H32 L70 0 H-70 L-32 -34 H-58 L-24 -86 H-44 Z" fill="url(#pineG)"/>
    <path d="M0 -150 L22 -118 Q10 -110 0 -116 Q-10 -110 -22 -118 Z M-30 -80 Q0 -70 30 -80 L40 -66 Q0 -56 -40 -66 Z M-44 -28 Q0 -16 44 -28 L56 -14 Q0 -2 -56 -14 Z" fill="#FFFFFF"/>
  </g>`;

const roundTree = (x, y, s, c1, c2) => `
  <g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-7" y="-36" width="14" height="40" rx="5" fill="#8A5A3C"/>
    <circle cx="0" cy="-74" r="44" fill="${c1}"/><circle cx="-26" cy="-52" r="30" fill="${c1}"/><circle cx="28" cy="-54" r="32" fill="${c2}"/>
    <circle cx="-8" cy="-96" r="24" fill="${c2}"/><circle cx="-16" cy="-88" r="10" fill="#fff" opacity=".25"/>
  </g>`;

const fish = (c, k) => `
  <g class="w-fish" data-k="${k}">
    <path d="M-34 0 L-58 -20 L-52 0 L-58 20 Z" fill="${c}" opacity=".85"/>
    <ellipse rx="40" ry="26" fill="${c}"/><ellipse cx="6" cy="8" rx="26" ry="12" fill="#fff" opacity=".25"/>
    <path d="M-4 -24 q10 -14 22 -4" stroke="${c}" stroke-width="8" fill="none" stroke-linecap="round"/>
    <circle cx="20" cy="-6" r="8" fill="#fff"/><circle cx="22" cy="-5" r="4.5" fill="#1B1B33"/><circle cx="20" cy="-8" r="1.6" fill="#fff"/>
  </g>`;

const potFlower = (x, y, s, pot, bloom) => `
  <g transform="translate(${x} ${y}) scale(${s})">
    <g fill="#3E9A4E"><ellipse cx="-16" cy="-30" rx="14" ry="8" transform="rotate(-30 -16 -30)"/><ellipse cx="16" cy="-30" rx="14" ry="8" transform="rotate(30 16 -30)"/></g>
    <g fill="${bloom}"><circle cx="-10" cy="-44" r="11"/><circle cx="10" cy="-46" r="12"/><circle cx="0" cy="-58" r="11"/><circle cx="-20" cy="-30" r="8"/><circle cx="20" cy="-32" r="8"/></g>
    <circle cx="-4" cy="-52" r="4" fill="#fff" opacity=".5"/>
    <path d="M-26 -22 H26 L20 14 H-20 Z" fill="${pot}"/><rect x="-30" y="-26" width="60" height="10" rx="4" fill="${pot}"/>
    <path d="M-14 -4 h28" stroke="#fff" stroke-opacity=".5" stroke-width="3"/>
  </g>`;

function animBirds(root, t, speed) {
  root.querySelectorAll('.w-gull').forEach((g) => {
    const p = +g.dataset.p;
    const x = ((+g.dataset.x + t * speed) % 2200) - 140;
    g.setAttribute('transform', `translate(${x.toFixed(1)} ${(+g.dataset.y + Math.sin(t * 1.3 + p) * 12).toFixed(1)}) scale(1 ${(0.7 + 0.3 * Math.sin(t * 6 + p)).toFixed(3)})`);
  });
}

const gull = (x, y, p, s, c) => `<g class="w-gull" data-x="${x}" data-y="${y}" data-p="${p}"><path d="M${-20 * s} 0 q${10 * s} ${-11 * s} ${20 * s} 0 q${10 * s} ${-11 * s} ${20 * s} 0" stroke="${c}" stroke-width="${4.5 * s}" fill="none" stroke-linecap="round"/></g>`;

Object.assign(WORLDS, {
  /* ----------------------------------------------------------------- beach */
  beach: {
    mascot: 'cat', label: 'Playa',
    ground: { kind: 'rug', colors: ['#2EC4B6', '#FFFFFF', '#2EC4B6', '#FFFFFF'] },
    particles: { kind: 'sparkle', count: 14, colors: ['#FFFFFF', '#FFF6C9'] },
    build() {
      const r = rng(21);
      let shim = '';
      for (let i = 0; i < 46; i++) shim += `<rect class="w-shim" data-p="${(r() * 6).toFixed(2)}" x="${(r() * 1920).toFixed(0)}" y="${(645 + r() * 150).toFixed(0)}" width="${(18 + r() * 40).toFixed(0)}" height="4" rx="2" fill="#fff"/>`;
      let houses = '';
      [[70, 608, 40, 34], [120, 600, 36, 42], [166, 612, 44, 30], [216, 604, 38, 40], [264, 616, 40, 30]].forEach(([x, y, w, h], i) => { houses += house(x, y, w, h, ['#5BA8E0', '#2E86C9', '#4FB0E8'][i % 3]); });
      let shells = '';
      for (let i = 0; i < 9; i++) {
        const x = (700 + r() * 1150).toFixed(0); const y = (900 + r() * 150).toFixed(0);
        shells += i % 3 === 0
          ? `<path transform="translate(${x} ${y}) rotate(${(r() * 60).toFixed(0)})" d="M0 -16 L4 -5 L15 -5 L6 2 L10 13 L0 6 L-10 13 L-6 2 L-15 -5 L-4 -5Z" fill="#FF8A65" stroke="#FF8A65" stroke-width="5" stroke-linejoin="round"/>`
          : `<g transform="translate(${x} ${y})"><path d="M-12 6 Q0 -16 12 6 Z" fill="#FFD6E0"/><path d="M-6 5 L0 -8 M0 5 L0 -9 M6 5 L0 -8" stroke="#F4A9BC" stroke-width="2"/></g>`;
      }
      return `
<svg viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
<defs>
  <linearGradient id="skyB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3FB8F2"/><stop offset=".4" stop-color="#86D6FF"/><stop offset=".6" stop-color="#DDF5FF"/></linearGradient>
  <radialGradient id="sunG"><stop offset="0" stop-color="#FFF9DC"/><stop offset=".22" stop-color="#FFF1B8" stop-opacity=".9"/><stop offset="1" stop-color="#FFE9A8" stop-opacity="0"/></radialGradient>
  <linearGradient id="cloudG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".7" stop-color="#FFFFFF"/><stop offset="1" stop-color="#E4F1FF"/></linearGradient>
  <linearGradient id="seaG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1E9FD6"/><stop offset=".55" stop-color="#2DC1E0"/><stop offset="1" stop-color="#6FE3E0"/></linearGradient>
  <linearGradient id="sandG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE8B8"/><stop offset="1" stop-color="#F3C67C"/></linearGradient>
  <linearGradient id="headG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#B9E07E"/><stop offset="1" stop-color="#7FBF52"/></linearGradient>
</defs>
<rect width="1920" height="1080" fill="url(#skyB)"/>
<circle cx="1560" cy="180" r="360" fill="url(#sunG)"/><circle cx="1560" cy="180" r="70" fill="#FFF7D0"/>
${cloud(380, 190, 0.8, 'w-cloud')}${cloud(1100, 120, 0.6, 'w-cloud')}${cloud(-260, 330, 0.5, 'w-cloud')}
<rect y="625" width="1920" height="210" fill="url(#seaG)"/>
<path d="M0 640 C 100 560 260 566 400 628 L400 640Z" fill="url(#headG)"/>
${houses}
<g transform="translate(1790 645)">
  <path d="M-110 0 C-90 -40 -40 -56 0 -54 C50 -56 100 -36 130 0Z" fill="#9C8B7A"/>
  <path d="M-22 -54 L-16 -210 H16 L22 -54 Z" fill="#FFFFFF"/>
  <path d="M-20 -110 H20 L19 -134 H-19 Z M-17 -170 H17 L16 -190 H-16 Z" fill="#E8434F"/>
  <rect x="-24" y="-232" width="48" height="26" rx="6" fill="#FFE08A"/><path d="M-30 -232 L0 -262 L30 -232Z" fill="#E8434F"/>
</g>
<g class="w-boat" data-x="1160" data-y="680" data-p="0"><path d="M-60 0 H60 L44 24 H-44Z" fill="#E8434F"/><path d="M0 -4 V-104 L52 -12 Z" fill="#fff"/><path d="M-6 -12 V-80 L-46 -12Z" fill="#FFE7A3"/></g>
<g class="w-boat" data-x="760" data-y="712" data-p="2"><g transform="scale(.7)"><path d="M-60 0 H60 L44 24 H-44Z" fill="#2F5FD6"/><path d="M0 -4 V-104 L52 -12 Z" fill="#fff"/></g></g>
${shim}
<path class="w-foam" d="M-120 818 ${Array.from({ length: 40 }, () => 'q30 -16 60 0').join(' ')} V860 H-120Z" fill="#FFFFFF" opacity=".9"/>
<path d="M0 830 C 400 812 1300 846 1920 824 L1920 1080 L0 1080Z" fill="url(#sandG)"/>
${shells}
<g transform="translate(1800 940)">
  <ellipse cx="0" cy="40" rx="150" ry="22" fill="#C99A55" opacity=".4"/>
  <rect x="-4" y="-160" width="8" height="200" rx="4" fill="#8A5A3C"/>
  <path d="M-150 -150 Q0 -260 150 -150 Z" fill="#E8434F"/>
  <path d="M-150 -150 Q-110 -228 -50 -150 Z M50 -150 Q110 -228 150 -150 Z" fill="#FFFFFF"/>
</g>
${gull(600, 300, 0, 1.1, '#3A4A66')}${gull(900, 360, 1.4, 0.8, '#3A4A66')}
</svg>`;
    },
    animate(root, t) {
      WORLDS.meadow.animate(root, t);
      animBirds(root, t, 40);
      root.querySelectorAll('.w-shim').forEach((s) => { s.setAttribute('opacity', (0.15 + 0.7 * Math.pow(0.5 + 0.5 * Math.sin(t * 2 + +s.dataset.p * 3), 3)).toFixed(3)); });
      root.querySelectorAll('.w-boat').forEach((b) => { const p = +b.dataset.p; b.setAttribute('transform', `translate(${(+b.dataset.x + Math.sin(t * 0.2 + p) * 40).toFixed(1)} ${(+b.dataset.y + Math.sin(t * 1.6 + p) * 4).toFixed(1)}) rotate(${(Math.sin(t * 1.3 + p) * 3).toFixed(2)})`); });
      root.querySelectorAll('.w-foam').forEach((f) => f.setAttribute('transform', `translate(${(Math.sin(t * 0.8) * 30).toFixed(1)} ${(Math.sin(t * 1.2) * 4).toFixed(1)})`));
    },
  },

  /* ---------------------------------------------------------------- sunset */
  sunset: {
    mascot: 'alpaca', label: 'Atardecer',
    particles: { kind: 'sparkle', count: 18, colors: ['#FFF3C4', '#FFD1A8', '#FFFFFF'] },
    build() {
      let bars = '';
      for (let i = 0; i < 6; i++) bars += `<rect x="-300" y="${30 + i * 36}" width="600" height="${6 + i * 3}" fill="#000"/>`;
      const cactus = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-18" y="-190" width="36" height="194" rx="18" fill="url(#cacG)"/>
        <path d="M-18 -90 H-48 Q-62 -90 -62 -104 V-140" stroke="url(#cacG)" stroke-width="30" fill="none" stroke-linecap="round"/>
        <path d="M18 -120 H44 Q58 -120 58 -134 V-160" stroke="url(#cacG)" stroke-width="28" fill="none" stroke-linecap="round"/>
        <path d="M-6 -176 v160 M6 -176 v160" stroke="#2B7A55" stroke-width="3" opacity=".5"/><circle cx="0" cy="-196" r="10" fill="#FF7FA8"/></g>`;
      const pear = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="-40" rx="34" ry="42" fill="url(#cacG)"/><ellipse cx="-38" cy="-86" rx="26" ry="32" transform="rotate(-20 -38 -86)" fill="url(#cacG)"/><ellipse cx="34" cy="-92" rx="24" ry="30" transform="rotate(18 34 -92)" fill="url(#cacG)"/>
        <circle cx="-44" cy="-120" r="9" fill="#FFB0D0"/><circle cx="38" cy="-124" r="9" fill="#FFD34E"/></g>`;
      return `
<svg viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
<defs>
  <linearGradient id="skyS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5B3FA0"/><stop offset=".3" stop-color="#B85A9E"/><stop offset=".55" stop-color="#FF8A72"/><stop offset=".75" stop-color="#FFB877"/><stop offset="1" stop-color="#FFE0A0"/></linearGradient>
  <linearGradient id="sunS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF4B8"/><stop offset="1" stop-color="#FF8F6B"/></linearGradient>
  <mask id="sunCut" maskContentUnits="userSpaceOnUse"><rect x="-300" y="-300" width="600" height="600" fill="#fff"/>${bars}</mask>
  <linearGradient id="farM" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E0849A"/><stop offset="1" stop-color="#C96E8C"/></linearGradient>
  <linearGradient id="midM" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#B9587C"/><stop offset="1" stop-color="#9A4672"/></linearGradient>
  <linearGradient id="sandS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F2A06E"/><stop offset="1" stop-color="#D9784E"/></linearGradient>
  <linearGradient id="cacG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3FA873"/><stop offset=".55" stop-color="#5CC48A"/><stop offset="1" stop-color="#2E8A5E"/></linearGradient>
</defs>
<rect width="1920" height="1080" fill="url(#skyS)"/>
${Array.from({ length: 40 }, (_, i) => `<circle class="w-star" data-p="${(i * 0.37).toFixed(2)}" cx="${(i * 197) % 1920}" cy="${(i * 89) % 300}" r="${(1 + (i % 3) * 0.6).toFixed(1)}" fill="#fff"/>`).join('')}
<g transform="translate(1160 640)"><circle r="250" fill="url(#sunS)" mask="url(#sunCut)"/></g>
<g class="w-streak" data-x="300" data-y="380" data-p="0"><rect x="-160" y="-10" width="320" height="20" rx="10" fill="#FFC1B4" opacity=".7"/><rect x="-80" y="14" width="220" height="16" rx="8" fill="#FFC1B4" opacity=".55"/></g>
<g class="w-streak" data-x="1500" data-y="300" data-p="1"><rect x="-200" y="-12" width="400" height="22" rx="11" fill="#FFB0A8" opacity=".6"/></g>
<path d="M0 700 L140 700 L160 600 L360 600 L380 700 L700 720 L760 640 L900 640 L930 720 L1300 730 L1340 620 L1560 620 L1590 720 L1920 700 V1080 H0Z" fill="url(#farM)"/>
<path d="M0 800 L240 790 L270 700 L470 700 L500 800 L1460 810 L1490 720 L1700 720 L1730 806 L1920 800 V1080 H0Z" fill="url(#midM)"/>
<path d="M0 880 C 400 860 1300 870 1920 890 L1920 1080 L0 1080Z" fill="url(#sandS)"/>
${cactus(1700, 960, 1.15)}${cactus(980, 900, 0.6)}${pear(1480, 950, 0.8)}${pear(640, 920, 0.55)}
<g fill="#C5683F" opacity=".5"><ellipse cx="820" cy="1000" rx="60" ry="10"/><ellipse cx="1300" cy="1040" rx="80" ry="12"/></g>
${gull(300, 260, 0, 0.9, '#5A2E5E')}${gull(520, 300, 2, 0.7, '#5A2E5E')}
</svg>`;
    },
    animate(root, t) {
      WORLDS.fiesta.animate(root, t);
      animBirds(root, t, 30);
      root.querySelectorAll('.w-streak').forEach((s) => s.setAttribute('transform', `translate(${(+s.dataset.x + Math.sin(t * 0.12 + +s.dataset.p) * 80).toFixed(1)} ${s.dataset.y})`));
    },
  },

  /* ------------------------------------------------------------------ snow */
  snow: {
    mascot: 'bunny', label: 'Invierno',
    particles: { kind: 'snow', count: 70, colors: ['#FFFFFF'] },
    build() {
      let pines = '';
      [[560, 830, 0.9], [700, 820, 0.7], [1060, 812, 0.6], [1840, 870, 1.1], [1720, 840, 0.8], [90, 790, 0.7]].forEach(([x, y, s]) => { pines += pine(x, y, s); });
      return `
<svg viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
<defs>
  <linearGradient id="skyW" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7FA9EA"/><stop offset=".45" stop-color="#B8D0FA"/><stop offset="1" stop-color="#F0F5FF"/></linearGradient>
  <linearGradient id="snowA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#DCE7F8"/></linearGradient>
  <linearGradient id="snowB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F4F8FF"/><stop offset="1" stop-color="#CFDDF4"/></linearGradient>
  <linearGradient id="pineG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#2E8A62"/><stop offset=".5" stop-color="#3FA674"/><stop offset="1" stop-color="#26704F"/></linearGradient>
  <radialGradient id="winG"><stop offset="0" stop-color="#FFD27A" stop-opacity=".8"/><stop offset="1" stop-color="#FFD27A" stop-opacity="0"/></radialGradient>
</defs>
<rect width="1920" height="1080" fill="url(#skyW)"/>
<circle cx="1640" cy="170" r="60" fill="#FFFBEA" opacity=".9"/>
<path d="M0 640 L220 420 L330 520 L520 300 L760 600 L900 470 L1100 640Z" fill="#C9D8F4"/>
<path d="M520 300 L590 386 L560 380 L530 420 L500 372 L462 380Z M220 420 L262 462 L230 460 L210 478 L190 450Z" fill="#fff"/>
<path d="M900 660 L1180 380 L1340 540 L1480 420 L1760 660Z" fill="#BFD0F0"/>
<path d="M1180 380 L1240 440 L1210 436 L1180 460 L1150 430 L1124 440Z M1480 420 L1522 462 L1496 460 L1476 476 L1452 456Z" fill="#fff"/>
<path d="M0 760 C 300 680 700 700 1000 740 C 1300 780 1600 690 1920 720 L1920 1080 L0 1080Z" fill="url(#snowB)"/>
${pines}
<g transform="translate(1440 850)">
  <circle cx="20" cy="-96" r="100" fill="url(#winG)"/>
  <rect x="-110" y="-110" width="220" height="120" rx="8" fill="#B7744A"/>
  <path d="M-110 -80 H110 M-110 -50 H110 M-110 -20 H110" stroke="#9A5E3A" stroke-width="4"/>
  <rect x="60" y="-190" width="28" height="70" fill="#9A5E3A"/><rect x="54" y="-200" width="40" height="18" rx="9" fill="#fff"/>
  <path d="M-140 -100 L0 -196 L140 -100 Z" fill="#8A4A32"/><path d="M-150 -98 Q-70 -170 0 -206 Q70 -170 150 -98 Q150 -84 136 -86 Q0 -110 -136 -86 Q-150 -84 -150 -98Z" fill="#fff"/>
  <rect x="-24" y="-60" width="44" height="70" rx="20" fill="#6A3A24"/>
  <rect x="30" y="-84" width="56" height="46" rx="8" fill="#FFD27A"/><path d="M58 -84 v46 M30 -61 h56" stroke="#B7744A" stroke-width="5"/>
  <rect x="-94" y="-84" width="50" height="46" rx="8" fill="#FFD27A"/><path d="M-69 -84 v46 M-94 -61 h50" stroke="#B7744A" stroke-width="5"/>
  ${[0, 1, 2, 3].map((i) => `<circle class="w-smoke" data-i="${i}" cx="74" cy="-210" r="14" fill="#fff"/>`).join('')}
</g>
<path d="M0 880 C 400 846 900 860 1300 890 C 1600 910 1800 890 1920 900 L1920 1080 L0 1080Z" fill="url(#snowA)"/>
<g transform="translate(1120 910)">
  <ellipse cx="0" cy="8" rx="60" ry="12" fill="#B8CBEA" opacity=".6"/>
  <circle cx="0" cy="-30" r="44" fill="url(#snowA)"/><circle cx="0" cy="-96" r="32" fill="url(#snowA)"/>
  <path d="M-30 -72 Q0 -60 30 -72 L32 -62 Q0 -48 -32 -62Z" fill="#E8434F"/><path d="M14 -66 l10 30 l-14 2Z" fill="#E8434F"/>
  <circle cx="-10" cy="-102" r="4" fill="#2B2E4A"/><circle cx="12" cy="-102" r="4" fill="#2B2E4A"/><path d="M0 -94 l18 5 l-18 3Z" fill="#FF9F1C"/>
  <circle cx="0" cy="-40" r="4" fill="#2B2E4A"/><circle cx="0" cy="-22" r="4" fill="#2B2E4A"/>
</g>
</svg>`;
    },
    animate(root, t) {
      root.querySelectorAll('.w-smoke').forEach((s) => {
        const i = +s.dataset.i; const k = ((t * 0.35 + i / 4) % 1);
        s.setAttribute('transform', `translate(${(Math.sin(k * 6 + i) * 14 + k * 30).toFixed(1)} ${(-k * 150).toFixed(1)}) scale(${(0.6 + k * 1.6).toFixed(3)})`);
        s.setAttribute('opacity', (0.85 * (1 - k)).toFixed(3));
      });
    },
  },

  /* ----------------------------------------------------------------- ocean */
  ocean: {
    mascot: 'axolotl', label: 'Océano', tone: 'dark',
    particles: { kind: 'bubble', count: 36, colors: ['#FFFFFF'] },
    build() {
      const r = rng(31);
      let kelp = '';
      [[90, 1, 1], [200, 0.8, 2], [1560, 1.1, 3], [1660, 0.9, 4], [1820, 1.2, 5], [760, 0.7, 6]].forEach(([x, s, p]) => {
        kelp += `<g class="w-kelp" data-x="${x}" data-p="${p}"><g transform="scale(${s})">
          <path d="M0 0 C -30 -120 30 -200 -10 -320 C -40 -420 20 -480 0 -560" stroke="url(#kelpG)" stroke-width="22" fill="none" stroke-linecap="round"/>
          ${[0, 1, 2, 3, 4].map((k) => { const ex = k % 2 ? 22 : -22; const ey = -90 - k * 95; return `<ellipse cx="${ex}" cy="${ey}" rx="28" ry="12" transform="rotate(${k % 2 ? -30 : 30} ${ex} ${ey})" fill="#3CC48A"/>`; }).join('')}
        </g></g>`;
      });
      const coralPiece = (x, y, c, s) => `<g transform="translate(${x} ${y}) scale(${s})" stroke="${c}" stroke-width="18" stroke-linecap="round" fill="none">
        <path d="M0 0 V-90 M0 -50 L-36 -90 V-120 M0 -60 L34 -104 V-130 M-36 -100 L-56 -120"/><circle cx="0" cy="-96" r="10" fill="${c}" stroke="none"/></g>`;
      let coral = coralPiece(620, 960, '#FF7FA8', 1.1) + coralPiece(1380, 980, '#FFB15E', 1.2) + coralPiece(1250, 960, '#B07BFF', 0.8);
      coral += `<g transform="translate(980 990)"><ellipse rx="80" ry="54" fill="#FF9F8A"/><path d="M-60 -10 q20 -20 40 0 t40 0 t40 0 M-50 14 q20 -16 40 0 t40 0 t36 0" stroke="#E8735E" stroke-width="6" fill="none"/></g>`;
      let fishes = '';
      ['#FFB15E', '#FFD34E', '#5BC8FF', '#FF7FA8'].forEach((c, k) => { fishes += fish(c, k); });
      let rays = '';
      for (let i = 0; i < 6; i++) { const x = (200 + i * 300 + r() * 80).toFixed(0); rays += `<path class="w-ray" data-p="${i}" d="M${x} -20 l140 0 l280 1020 l-240 0Z" fill="#E6FBFF" opacity=".08"/>`; }
      return `
<svg viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
<defs>
  <linearGradient id="seaD" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1FA3D4"/><stop offset=".4" stop-color="#11679E"/><stop offset=".78" stop-color="#0B3F72"/><stop offset="1" stop-color="#082C56"/></linearGradient>
  <linearGradient id="kelpG" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#1F7F5E"/><stop offset="1" stop-color="#3CC48A"/></linearGradient>
  <linearGradient id="sandO" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E8CF95"/><stop offset="1" stop-color="#B9955A"/></linearGradient>
  <radialGradient id="glowO"><stop offset="0" stop-color="#9FF0FF" stop-opacity=".35"/><stop offset="1" stop-color="#9FF0FF" stop-opacity="0"/></radialGradient>
</defs>
<rect width="1920" height="1080" fill="url(#seaD)"/>
<ellipse cx="960" cy="-40" rx="900" ry="260" fill="url(#glowO)"/>
${rays}
<path d="M0 820 C 200 760 400 800 600 780 C 800 760 1000 820 1300 790 C 1500 770 1700 800 1920 780 V1080 H0Z" fill="#0A3E6C" opacity=".7"/>
${kelp}
<path d="M0 930 C 400 900 900 940 1300 920 C 1600 905 1800 930 1920 920 V1080 H0Z" fill="url(#sandO)"/>
${coral}
<g transform="translate(1540 1010)"><path d="M-40 0 Q0 -60 40 0 Z" fill="#FFD6E0"/><path d="M-22 -2 L0 -40 L22 -2 M0 -2 V-44" stroke="#F4A9BC" stroke-width="3" fill="none"/><circle cx="0" cy="-14" r="9" fill="#FFF8F0"/></g>
${fishes}
</svg>`;
    },
    animate(root, t) {
      root.querySelectorAll('.w-ray').forEach((r) => { r.setAttribute('opacity', (0.05 + 0.05 * (0.5 + 0.5 * Math.sin(t * 0.7 + +r.dataset.p))).toFixed(3)); r.setAttribute('transform', `translate(${(Math.sin(t * 0.3 + +r.dataset.p) * 30).toFixed(1)} 0)`); });
      root.querySelectorAll('.w-kelp').forEach((k) => { const p = +k.dataset.p; k.setAttribute('transform', `translate(${k.dataset.x} 1000) rotate(${(Math.sin(t * 0.9 + p) * 5).toFixed(2)})`); });
      root.querySelectorAll('.w-fish').forEach((f) => {
        const k = +f.dataset.k; const dir = k % 2 ? -1 : 1; const sp = 60 + k * 18; const sc = 0.8 + (k % 2) * 0.3;
        const x = dir > 0 ? ((t * sp + k * 500) % 2300) - 200 : 2100 - ((t * sp + k * 500) % 2300);
        const y = 280 + k * 130 + Math.sin(t * 1.3 + k) * 22;
        f.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${(dir * sc).toFixed(2)} ${sc.toFixed(2)}) rotate(${(Math.sin(t * 2 + k) * 4).toFixed(2)})`);
      });
    },
  },

  /* ---------------------------------------------------------------- garden */
  garden: {
    mascot: 'cat', label: 'Jardín',
    particles: { kind: 'petal', count: 18, colors: ['#FF5FA8', '#FF9AC8', '#FFFFFF'] },
    build() {
      let pots = '';
      const potC = ['#2B6CB0', '#3E8EDB', '#2B6CB0'];
      const bloom = ['#E8434F', '#FF5FA8', '#FF7A3C'];
      [[880, 500], [1040, 500], [1200, 500], [1360, 500], [1520, 500], [960, 650], [1120, 650], [1280, 650], [1440, 650]].forEach(([x, y], i) => { pots += potFlower(x, y, 0.95, potC[i % 3], bloom[i % 3]); });
      const orange = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">
        <path d="M-50 0 H50 L40 -70 H-40 Z" fill="#D9663E"/><rect x="-56" y="-82" width="112" height="18" rx="6" fill="#E9784C"/>
        <rect x="-8" y="-170" width="16" height="96" rx="6" fill="#8A5A3C"/>
        <circle cx="0" cy="-236" r="90" fill="url(#leafG)"/><circle cx="-62" cy="-196" r="54" fill="url(#leafG)"/><circle cx="64" cy="-200" r="56" fill="url(#leafG)"/>
        ${[[-40, -260], [30, -280], [56, -210], [-70, -200], [0, -200], [-20, -300], [70, -250]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="13" fill="#FF9F1C"/><circle cx="${a - 4}" cy="${b - 4}" r="4" fill="#FFD28A"/>`).join('')}
      </g>`;
      let bougain = '';
      const rb = rng(41);
      for (let i = 0; i < 26; i++) { const x = (560 + rb() * 1360).toFixed(0); const y = (262 + rb() * 100).toFixed(0); bougain += `<ellipse cx="${x}" cy="${y}" rx="14" ry="8" fill="#3E9A4E" transform="rotate(${(rb() * 60 - 30).toFixed(0)} ${x} ${y})"/>`; }
      for (let i = 0; i < 80; i++) { const x = 560 + rb() * 1360; const y = 250 + Math.pow(rb(), 2) * 150; bougain += `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${(10 + rb() * 14).toFixed(0)}" fill="${['#E8337E', '#FF5FA8', '#C42A6E'][i % 3]}"/>`; }
      return `
<svg viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
<defs>
  <linearGradient id="skyJ" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7CC8FF"/><stop offset="1" stop-color="#E4F5FF"/></linearGradient>
  <linearGradient id="cloudG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".7" stop-color="#FFFFFF"/><stop offset="1" stop-color="#E4F1FF"/></linearGradient>
  <linearGradient id="wallJ" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFDF8"/><stop offset="1" stop-color="#F4EADB"/></linearGradient>
  <radialGradient id="leafG" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#6CCB5A"/><stop offset="1" stop-color="#2F8A3E"/></radialGradient>
  <radialGradient id="treeG" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#8FD866"/><stop offset="1" stop-color="#3F9A35"/></radialGradient>
  <linearGradient id="floorJ" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E9A27C"/><stop offset="1" stop-color="#C9764E"/></linearGradient>
  <pattern id="tileJ" width="70" height="70" patternUnits="userSpaceOnUse">
    <rect width="70" height="70" fill="#F7F3EA"/><rect x="2" y="2" width="66" height="66" rx="4" fill="#FFFFFF"/>
    <path d="M35 8 L62 35 L35 62 L8 35Z" fill="#2B6CB0"/><path d="M35 20 L50 35 L35 50 L20 35Z" fill="#FFC93C"/><circle cx="35" cy="35" r="6" fill="#2B6CB0"/>
    <path d="M0 0 L12 0 L0 12Z M70 0 L58 0 L70 12Z M0 70 L12 70 L0 58Z M70 70 L58 70 L70 58Z" fill="#3E9A8E"/>
  </pattern>
</defs>
<rect width="1920" height="1080" fill="url(#skyJ)"/>
${cloud(300, 140, 0.6, 'w-cloud')}${cloud(1300, 110, 0.5, 'w-cloud')}
<rect y="250" width="1920" height="640" fill="url(#wallJ)"/>
<path d="M0 250 H1920" stroke="#E8DCC8" stroke-width="10"/>
<path d="M110 740 V540 A120 120 0 0 1 350 540 V740Z" fill="#CFE8FA"/>
${tree(230, 740, 1.3)}
<path d="M110 740 V540 A120 120 0 0 1 350 540 V740" stroke="#2B6CB0" stroke-width="14" fill="none"/>
${bougain}
${pots}
<rect y="740" width="1920" height="150" fill="url(#tileJ)"/>
<rect y="736" width="1920" height="10" fill="#2B6CB0"/><rect y="884" width="1920" height="8" fill="#2B6CB0"/>
<path d="M0 890 H1920 V1080 H0Z" fill="url(#floorJ)"/>
<g stroke="#B9663F" stroke-width="3" opacity=".5">${Array.from({ length: 15 }, (_, i) => `<path d="M${960 + (i - 7) * 140} 890 L${960 + (i - 7) * 420} 1080"/>`).join('')}<path d="M0 940 H1920 M0 1006 H1920"/></g>
${orange(1780, 1010, 1.05)}${orange(620, 990, 0.7)}
</svg>`;
    },
    animate(root, t) { WORLDS.meadow.animate(root, t); },
  },

  /* ----------------------------------------------------------------- space */
  space: {
    mascot: 'bunny', label: 'Estrellas', tone: 'dark',
    ground: { kind: 'cloud' },
    particles: { kind: 'sparkle', count: 30, colors: ['#FFFFFF', '#FFE9A8', '#C9B8FF'] },
    build() {
      const r = rng(51);
      let stars = '';
      for (let i = 0; i < 160; i++) stars += `<circle class="w-star" data-p="${(r() * 6).toFixed(2)}" cx="${(r() * 1920).toFixed(0)}" cy="${(r() * 900).toFixed(0)}" r="${(0.8 + r() * 2.2).toFixed(1)}" fill="#fff"/>`;
      const puff = (x, y, s, c) => `<g transform="translate(${x} ${y}) scale(${s})" fill="${c}"><circle cx="-120" cy="0" r="80"/><circle cx="-20" cy="-50" r="110"/><circle cx="110" cy="-20" r="90"/><circle cx="210" cy="20" r="70"/><rect x="-200" y="0" width="480" height="140"/></g>`;
      return `
<svg viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
<defs>
  <linearGradient id="spaceG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0D0A2C"/><stop offset=".55" stop-color="#2A1C64"/><stop offset="1" stop-color="#55348C"/></linearGradient>
  <radialGradient id="nebA"><stop offset="0" stop-color="#FF7FD0" stop-opacity=".35"/><stop offset="1" stop-color="#FF7FD0" stop-opacity="0"/></radialGradient>
  <radialGradient id="nebB"><stop offset="0" stop-color="#5BC8FF" stop-opacity=".3"/><stop offset="1" stop-color="#5BC8FF" stop-opacity="0"/></radialGradient>
  <radialGradient id="moonG" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#FFFBE6"/><stop offset="1" stop-color="#FFE29A"/></radialGradient>
  <radialGradient id="moonGlow"><stop offset=".4" stop-color="#FFF1B8" stop-opacity=".35"/><stop offset="1" stop-color="#FFF1B8" stop-opacity="0"/></radialGradient>
  <mask id="crescent" maskContentUnits="userSpaceOnUse"><rect x="-300" y="-300" width="600" height="600" fill="#fff"/><circle cx="70" cy="-50" r="140" fill="#000"/></mask>
  <radialGradient id="planetA" cx=".35" cy=".3" r=".85"><stop offset="0" stop-color="#FFD6F0"/><stop offset="1" stop-color="#B07BFF"/></radialGradient>
  <radialGradient id="planetB" cx=".35" cy=".3" r=".85"><stop offset="0" stop-color="#D6FFF0"/><stop offset="1" stop-color="#3ED6C1"/></radialGradient>
</defs>
<rect width="1920" height="1080" fill="url(#spaceG)"/>
<circle cx="500" cy="420" r="420" fill="url(#nebA)"/><circle cx="1400" cy="560" r="460" fill="url(#nebB)"/>
${stars}
<circle cx="1560" cy="250" r="300" fill="url(#moonGlow)"/>
<g transform="translate(1560 250)"><circle r="150" fill="url(#moonG)" mask="url(#crescent)"/><circle cx="-70" cy="40" r="16" fill="#F2D27A" opacity=".6"/><circle cx="-40" cy="96" r="10" fill="#F2D27A" opacity=".6"/></g>
<g class="w-float" data-x="420" data-y="250" data-p="0"><circle r="70" fill="url(#planetA)"/><ellipse rx="120" ry="24" fill="none" stroke="#FFE08A" stroke-width="10" transform="rotate(-18)"/><path d="M-60 -36 A70 70 0 0 1 20 -68" stroke="#fff" stroke-opacity=".5" stroke-width="8" fill="none" stroke-linecap="round"/></g>
<g class="w-float" data-x="1100" data-y="170" data-p="2"><circle r="34" fill="url(#planetB)"/></g>
<g class="w-shoot" data-p="0"><path d="M0 0 L-160 -60" stroke="#FFF3C4" stroke-width="4" stroke-linecap="round"/><circle r="5" fill="#fff"/></g>
<g class="w-shoot" data-p="3.3"><path d="M0 0 L-120 -45" stroke="#fff" stroke-width="3" stroke-linecap="round"/><circle r="4" fill="#fff"/></g>
${puff(1560, 990, 1.0, '#8E76E0')}${puff(260, 1010, 0.9, '#8E76E0')}
${puff(1700, 1040, 1.1, '#B9A6FF')}${puff(900, 1070, 1.2, '#B9A6FF')}${puff(120, 1060, 1.0, '#B9A6FF')}
${puff(1300, 1110, 1.0, '#E3DAFF')}${puff(500, 1120, 1.1, '#E3DAFF')}
</svg>`;
    },
    animate(root, t) {
      WORLDS.fiesta.animate(root, t);
      WORLDS.clay.animate(root, t);
      root.querySelectorAll('.w-shoot').forEach((s) => {
        const p = +s.dataset.p; const k = ((t + p) % 6.5) / 1.2;
        if (k > 1) { s.setAttribute('opacity', '0'); return; }
        const x = 400 + p * 260 + k * 700; const y = 80 + p * 40 + k * 260;
        s.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)})`);
        s.setAttribute('opacity', Math.sin(k * Math.PI).toFixed(3));
      });
    },
  },

  /* ---------------------------------------------------------------- autumn */
  autumn: {
    mascot: 'alpaca', label: 'Otoño',
    particles: { kind: 'leaf', count: 24, colors: ['#FF8C42', '#E85D3F', '#F7C548', '#D9663E'] },
    build() {
      let trees = '';
      [[90, 780, 1.3, '#FF8C42', '#F7C548'], [380, 760, 1.0, '#E85D3F', '#FF8C42'], [1300, 770, 1.1, '#F7C548', '#FF8C42'], [1560, 790, 1.4, '#E85D3F', '#F7A13A'], [1820, 770, 1.1, '#FF8C42', '#F7C548'], [960, 740, 0.7, '#F7A13A', '#E85D3F']].forEach(([x, y, s, a, b]) => { trees += roundTree(x, y, s, a, b); });
      const mush = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-12" y="-36" width="24" height="40" rx="10" fill="#FFF4E2"/><path d="M-44 -32 Q0 -92 44 -32 Z" fill="#E8434F"/><circle cx="-16" cy="-50" r="7" fill="#fff"/><circle cx="14" cy="-58" r="6" fill="#fff"/><circle cx="26" cy="-40" r="4" fill="#fff"/></g>`;
      const pump = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="-22" cy="-30" rx="30" ry="32" fill="#F7882F"/><ellipse cx="22" cy="-30" rx="30" ry="32" fill="#F7882F"/><ellipse cx="0" cy="-30" rx="30" ry="34" fill="#FF9F45"/><rect x="-4" y="-70" width="8" height="16" rx="3" fill="#6A8A3A"/></g>`;
      return `
<svg viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
<defs>
  <linearGradient id="skyO" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFC48A"/><stop offset=".5" stop-color="#FFE0B8"/><stop offset="1" stop-color="#FFF3DE"/></linearGradient>
  <radialGradient id="sunG"><stop offset="0" stop-color="#FFF9DC"/><stop offset=".22" stop-color="#FFE8B0" stop-opacity=".9"/><stop offset="1" stop-color="#FFE0A0" stop-opacity="0"/></radialGradient>
  <linearGradient id="hillO1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F6C48E"/><stop offset="1" stop-color="#EFAE74"/></linearGradient>
  <linearGradient id="hillO2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E9A05E"/><stop offset="1" stop-color="#D98848"/></linearGradient>
  <linearGradient id="groundO" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#D99050"/><stop offset="1" stop-color="#B86E36"/></linearGradient>
</defs>
<rect width="1920" height="1080" fill="url(#skyO)"/>
<circle cx="1500" cy="220" r="340" fill="url(#sunG)"/><circle cx="1500" cy="220" r="66" fill="#FFF4D2"/>
<path d="M0 680 C 300 600 600 640 900 660 C 1200 680 1500 600 1920 640 V1080 H0Z" fill="url(#hillO1)"/>
<path d="M0 780 C 400 730 800 760 1100 780 C 1400 800 1700 740 1920 760 V1080 H0Z" fill="url(#hillO2)"/>
${trees}
<path d="M0 880 C 400 856 1300 870 1920 880 V1080 H0Z" fill="url(#groundO)"/>
<path d="M760 1080 C 820 980 900 930 1000 880 L1060 880 C 1000 940 960 1000 980 1080Z" fill="#F6DDB8" opacity=".85"/>
${mush(1400, 950, 1)}${mush(1460, 970, 0.7)}${mush(700, 960, 0.8)}${pump(1720, 990, 1.2)}${pump(1220, 1010, 0.8)}
${Array.from({ length: 30 }, (_, i) => { const x = (i * 67) % 1920; const y = 900 + (i * 37) % 170; return `<ellipse cx="${x}" cy="${y}" rx="10" ry="5" fill="${['#FF8C42', '#E85D3F', '#F7C548'][i % 3]}" opacity=".8" transform="rotate(${(i * 37) % 180} ${x} ${y})"/>`; }).join('')}
</svg>`;
    },
    animate() {},
  },
});

WORLDS.clay.mascot = 'bunny';
WORLDS.meadow.label = 'Prado'; WORLDS.fiesta.label = 'Fiesta'; WORLDS.clay.label = 'Pastel';
WORLDS.fiesta.tone = 'dark';
WORLDS.fiesta.ground = { kind: 'rug', colors: ['#FF5FA8', '#FFC93C', '#3ED6C1', '#8C7BFF'] };
WORLDS.clay.ground = { kind: 'pedestal' };

/* Daily rotation order (index = day % 10). Keep in sync with config.THEMES. */
const THEME_ORDER = ['meadow', 'fiesta', 'beach', 'snow', 'sunset', 'ocean', 'garden', 'space', 'autumn', 'clay'];
