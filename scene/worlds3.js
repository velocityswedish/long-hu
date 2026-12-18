/* Ten more worlds (20 total). Loaded after worlds.js and worlds2.js. Every world animates. */

const sway = (root, t, amp) => root.querySelectorAll('.w-sway').forEach((g) => {
  const p = +g.dataset.p;
  g.setAttribute('transform', `translate(${g.dataset.x} ${g.dataset.y}) rotate(${(Math.sin(t * 1.1 + p) * (amp || 2.5)).toFixed(2)})`);
});

const blossomTree = (x, y, s, p, flip) => {
  const r = rng(Math.floor(x + y));
  let puffs = '';
  for (let i = 0; i < 26; i++) {
    const a = r() * Math.PI * 2; const d = Math.sqrt(r()) * 150;
    const cx = (Math.cos(a) * d * 1.35).toFixed(0); const cy = (-230 + Math.sin(a) * d * 0.7).toFixed(0);
    puffs += `<circle cx="${cx}" cy="${cy}" r="${(34 + r() * 30).toFixed(0)}" fill="${['#FFC2D6', '#FFD6E4', '#FFA8C5', '#FFE4EE'][i % 4]}"/>`;
  }
  return `<g class="w-sway" data-x="${x}" data-y="${y}" data-p="${p}"><g transform="scale(${flip ? -s : s} ${s})">
    <path d="M-16 0 C-10 -60 -30 -110 -10 -170 L10 -170 C0 -110 20 -60 18 0Z" fill="#7A4A52"/>
    <path d="M-6 -150 C-60 -180 -110 -190 -150 -230 M4 -160 C50 -200 100 -210 140 -250" stroke="#7A4A52" stroke-width="16" fill="none" stroke-linecap="round"/>
    ${puffs}</g></g>`;
};

const balloon = (c1, c2, k) => `<g class="w-balloon" data-k="${k}">
  <path d="M0 -150 C-84 -150 -96 -60 -60 -10 C-40 18 -22 34 -18 52 H18 C22 34 40 18 60 -10 C96 -60 84 -150 0 -150Z" fill="${c1}"/>
  <path d="M0 -150 C-30 -150 -36 -60 -22 -10 C-14 18 -8 34 -6 52 H6 C8 34 14 18 22 -10 C36 -60 30 -150 0 -150Z" fill="${c2}"/>
  <path d="M-70 -90 Q0 -70 70 -90 M-80 -40 Q0 -20 80 -40" stroke="#fff" stroke-opacity=".5" stroke-width="5" fill="none"/>
  <ellipse cx="-34" cy="-118" rx="16" ry="26" fill="#fff" opacity=".35" transform="rotate(-24 -34 -118)"/>
  <path d="M-16 54 L-14 74 M16 54 L14 74" stroke="#6A4A3A" stroke-width="3"/>
  <rect x="-20" y="72" width="40" height="28" rx="6" fill="#B07A4E"/><path d="M-20 82 h40" stroke="#8A5A3A" stroke-width="3"/>
</g>`;

const lantern = (k, c) => `<g class="w-lantern" data-k="${k}">
  <circle r="70" fill="url(#lanGlow)"/>
  <path d="M-22 -30 Q0 -40 22 -30 L26 26 Q0 36 -26 26Z" fill="${c}"/>
  <path d="M-10 -34 L-12 30 M10 -34 L12 30" stroke="#fff" stroke-opacity=".35" stroke-width="3"/>
  <rect x="-14" y="26" width="28" height="8" rx="3" fill="#8A3A1A"/><ellipse cx="0" cy="22" rx="12" ry="6" fill="#FFF1B0"/>
</g>`;

const lollipop = (x, y, s, c, p) => `<g transform="translate(${x} ${y}) scale(${s})">
  <rect x="-6" y="-200" width="12" height="200" rx="6" fill="#FFFFFF"/><path d="M-6 -180 l12 -10 M-6 -140 l12 -10 M-6 -100 l12 -10 M-6 -60 l12 -10" stroke="#FF8FB8" stroke-width="5"/>
  <g class="w-spin" data-p="${p}" transform="translate(0 -250)"><circle r="70" fill="${c}"/>
    <path d="M0 0 m-6 0 a6 6 0 1 1 12 0 a14 14 0 1 1 -28 0 a22 22 0 1 1 44 0 a30 30 0 1 1 -60 0 a38 38 0 1 1 76 0 a46 46 0 1 1 -92 0 a54 54 0 1 1 108 0" stroke="#fff" stroke-width="9" fill="none" opacity=".9"/>
    <ellipse cx="-26" cy="-34" rx="16" ry="9" fill="#fff" opacity=".5" transform="rotate(-30 -26 -34)"/></g>
</g>`;

const turret = (x, y, w, h, c, roof) => `<g transform="translate(${x} ${y})">
  <rect x="${-w / 2}" y="${-h}" width="${w}" height="${h}" fill="${c}"/>
  <rect x="${-w / 2 - 8}" y="${-h - 14}" width="${w + 16}" height="18" rx="4" fill="${c}"/>
  <path d="M${-w / 2 - 12} ${-h - 14} L0 ${-h - 14 - w * 1.3} L${w / 2 + 12} ${-h - 14}Z" fill="${roof}"/>
  <path d="M0 ${-h - 14 - w * 1.3} v-40" stroke="#8A6A9A" stroke-width="4"/>
  <g class="w-pennant" data-x="0" data-y="${-h - 14 - w * 1.3 - 40}" data-p="${(x % 7) / 2}"><path d="M0 0 L42 10 L0 22Z" fill="#FFD34E"/></g>
  <rect x="-10" y="${-h * 0.7}" width="20" height="30" rx="10" fill="#6A5A9A"/>
</g>`;

const birdsFly = (root, t) => root.querySelectorAll('.w-bird').forEach((g) => {
  const p = +g.dataset.p; const sp = +g.dataset.s;
  const x = ((+g.dataset.x + t * sp) % 2300) - 160;
  g.setAttribute('transform', `translate(${x.toFixed(1)} ${(+g.dataset.y + Math.sin(t * 1.2 + p) * 14).toFixed(1)}) scale(1 ${(0.6 + 0.4 * Math.sin(t * 7 + p)).toFixed(3)})`);
});
const bird = (x, y, p, s, c, sp) => `<g class="w-bird" data-x="${x}" data-y="${y}" data-p="${p}" data-s="${sp}"><path d="M${-20 * s} 0 q${10 * s} ${-12 * s} ${20 * s} 0 q${10 * s} ${-12 * s} ${20 * s} 0" stroke="${c}" stroke-width="${5 * s}" fill="none" stroke-linecap="round"/></g>`;

const SKYCLOUD = `<linearGradient id="cloudG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".7" stop-color="#FFFFFF"/><stop offset="1" stop-color="#EAF0FF"/></linearGradient>`;

Object.assign(WORLDS, {
  /* ---------------------------------------------------------------- sakura */
  sakura: {
    mascot: 'panda', buddy: 'bunny', label: 'Sakura',
    particles: { kind: 'petal', count: 34, colors: ['#FFB3C8', '#FFD6E2', '#FFFFFF', '#FF9DBB'] },
    build() {
      return `
<svg viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
<defs>
  <linearGradient id="skyK" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9FD2FF"/><stop offset=".55" stop-color="#FFE0EC"/><stop offset="1" stop-color="#FFF4F0"/></linearGradient>
  ${SKYCLOUD}
  <linearGradient id="mtK" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#B7B9F0"/><stop offset="1" stop-color="#E5D8F6"/></linearGradient>
  <linearGradient id="pondK" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8FD4F2"/><stop offset="1" stop-color="#5FB6E0"/></linearGradient>
  <linearGradient id="grassK" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C8EBA0"/><stop offset="1" stop-color="#8FCB6E"/></linearGradient>
</defs>
<rect width="1920" height="1080" fill="url(#skyK)"/>
<circle cx="1500" cy="200" r="80" fill="#FFF6E8" opacity=".9"/>
${cloud(300, 160, 0.7, 'w-cloud')}${cloud(1100, 110, 0.55, 'w-cloud')}
<path d="M520 720 L960 330 Q980 314 1000 330 L1440 720Z" fill="url(#mtK)"/>
<path d="M880 400 L960 330 Q980 314 1000 330 L1080 400 L1046 420 L1020 400 L990 428 L960 404 L930 426 L906 408Z" fill="#FFFFFF"/>
<path d="M0 760 C 300 700 600 720 960 740 C 1300 760 1600 700 1920 730 V1080 H0Z" fill="url(#grassK)"/>
<ellipse cx="1180" cy="900" rx="520" ry="80" fill="url(#pondK)"/>
<g class="w-shim2">${Array.from({ length: 14 }, (_, i) => `<rect data-p="${i}" x="${760 + (i * 61) % 820}" y="${870 + (i * 23) % 60}" width="${30 + (i % 3) * 14}" height="4" rx="2" fill="#fff" opacity=".6"/>`).join('')}</g>
<g transform="translate(1180 880)">
  <path d="M-260 10 Q0 -120 260 10" stroke="#E8434F" stroke-width="22" fill="none"/>
  <path d="M-260 30 Q0 -100 260 30" stroke="#C92E3E" stroke-width="10" fill="none"/>
  ${[-200, -120, -40, 40, 120, 200].map((x) => `<rect x="${x - 5}" y="${-86 + Math.abs(x) * 0.36 - 0.0009 * x * x * 100}" width="10" height="${50}" fill="#C92E3E"/>`).join('')}
</g>
<g class="w-koi" data-k="0"><ellipse rx="34" ry="14" fill="#FF8A3C"/><path d="M-30 0 L-56 -14 L-50 0 L-56 14Z" fill="#FF8A3C"/><circle cx="8" cy="-4" r="7" fill="#fff"/></g>
<g class="w-koi" data-k="1"><ellipse rx="30" ry="12" fill="#FFFFFF"/><path d="M-26 0 L-50 -12 L-44 0 L-50 12Z" fill="#FFFFFF"/><circle cx="6" cy="-2" r="7" fill="#E8434F"/></g>
${blossomTree(90, 860, 1.25, 0, false)}${blossomTree(1820, 880, 1.35, 2, true)}${blossomTree(640, 760, 0.7, 4, false)}
<path d="M0 960 C 500 930 1400 960 1920 950 V1080 H0Z" fill="#9FD27A"/>
<g fill="#FFC2D6" opacity=".9">${Array.from({ length: 40 }, (_, i) => `<ellipse cx="${(i * 97) % 1920}" cy="${980 + (i * 31) % 90}" rx="7" ry="4" transform="rotate(${(i * 47) % 180} ${(i * 97) % 1920} ${980 + (i * 31) % 90})"/>`).join('')}</g>
</svg>`;
    },
    animate(root, t) {
      WORLDS.meadow.animate(root, t);
      sway(root, t, 1.6);
      root.querySelectorAll('.w-koi').forEach((k) => {
        const i = +k.dataset.k; const a = t * (0.35 + i * 0.12) + i * 3;
        const x = 1180 + Math.cos(a) * (300 - i * 80); const y = 905 + Math.sin(a) * 34;
        const dx = -Math.sin(a); const ang = Math.atan2(Math.cos(a) * 34, dx * (300 - i * 80)) * 180 / Math.PI;
        k.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${ang.toFixed(1)})`);
      });
      root.querySelectorAll('.w-shim2 rect').forEach((s) => s.setAttribute('opacity', (0.2 + 0.6 * (0.5 + 0.5 * Math.sin(t * 2 + +s.dataset.p))).toFixed(3)));
    },
  },

  /* ---------------------------------------------------------------- jungle */
  jungle: {
    mascot: 'axolotl', buddy: 'panda', label: 'Selva',
    particles: { kind: 'firefly', count: 26, colors: ['#FFF59A', '#C8FF8A'] },
    build() {
      const leaf = (x, y, r, s, c) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M0 0 C40 -60 140 -70 220 -20 C140 10 60 20 0 0Z" fill="${c}"/><path d="M0 0 C70 -22 140 -30 214 -20" stroke="#fff" stroke-opacity=".25" stroke-width="4" fill="none"/></g>`;
      let leaves = '';
      const r = rng(77);
      for (let i = 0; i < 22; i++) {
        const left = i % 2 === 0;
        leaves += leaf(left ? -40 + r() * 140 : 1980 - r() * 140, 80 + r() * 700, left ? -20 + r() * 50 : 160 + r() * 50, 0.8 + r() * 0.8, ['#2E9A52', '#3FB565', '#1F7A44', '#56C46E'][i % 4]);
      }
      let vines = '';
      [220, 420, 1500, 1700].forEach((x, i) => {
        vines += `<g class="w-sway" data-x="${x}" data-y="-10" data-p="${i}"><path d="M0 0 C 20 120 -20 220 10 ${300 + i * 40}" stroke="#2F8A4A" stroke-width="7" fill="none"/>
          ${[60, 130, 200, 260].map((y, k) => `<ellipse cx="${k % 2 ? 14 : -10}" cy="${y}" rx="16" ry="8" transform="rotate(${k % 2 ? 30 : -30} ${k % 2 ? 14 : -10} ${y})" fill="#4FC46E"/>`).join('')}</g>`;
      });
      return `
<svg viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
<defs>
  <linearGradient id="skyJg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9BE8D2"/><stop offset=".6" stop-color="#D8F7E4"/><stop offset="1" stop-color="#EFFFF2"/></linearGradient>
  <linearGradient id="farJ" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8FD6A8"/><stop offset="1" stop-color="#6CC48E"/></linearGradient>
  <linearGradient id="fallJ" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#BFF3FF"/><stop offset="1" stop-color="#7FD8F2"/></linearGradient>
  <linearGradient id="groundJ" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6BBF5A"/><stop offset="1" stop-color="#3E9A44"/></linearGradient>
</defs>
<rect width="1920" height="1080" fill="url(#skyJg)"/>
<circle cx="980" cy="150" r="220" fill="#FFFBD8" opacity=".55"/>
<path d="M0 640 C 200 520 400 560 600 600 C 800 640 1000 520 1300 560 C 1500 590 1700 520 1920 560 V1080 H0Z" fill="url(#farJ)"/>
<path d="M1240 300 C1250 280 1330 280 1340 300 L1360 900 H1220Z" fill="#7A9A86"/>
<g class="w-fall"><rect x="1250" y="300" width="84" height="600" fill="url(#fallJ)"/>${[0, 1, 2, 3, 4, 5].map((i) => `<rect class="w-fs" data-i="${i}" x="${1258 + i * 12}" y="300" width="6" height="90" rx="3" fill="#fff" opacity=".8"/>`).join('')}</g>
<ellipse cx="1292" cy="905" rx="150" ry="30" fill="#E8FBFF"/>
${[0, 1, 2, 3].map((i) => `<circle class="w-foam2" data-i="${i}" cx="${1240 + i * 34}" cy="900" r="22" fill="#fff"/>`).join('')}
${vines}
<path d="M0 880 C 400 850 900 870 1300 880 C 1600 890 1800 870 1920 880 V1080 H0Z" fill="url(#groundJ)"/>
${leaves}
${[[860, 930], [1500, 960], [1100, 1000]].map(([x, y], i) => `<g transform="translate(${x} ${y})"><path d="M0 0 C-10 -40 10 -60 0 -80" stroke="#2E9A52" stroke-width="5" fill="none"/><g fill="${['#FF5FA8', '#FFB02E', '#B07BFF'][i]}"><circle cx="0" cy="-90" r="14"/><circle cx="-14" cy="-82" r="12"/><circle cx="14" cy="-82" r="12"/></g><circle cx="0" cy="-86" r="6" fill="#FFF2A0"/></g>`).join('')}
${[0, 1].map((k) => `<g class="w-butterfly" data-k="${k}"><path d="M0 0 C-30 -40 -50 -6 0 0 C-40 20 -20 40 0 0Z" fill="${k ? '#5BC8FF' : '#FF8A3C'}"/><path d="M0 0 C30 -40 50 -6 0 0 C40 20 20 40 0 0Z" fill="${k ? '#3FA8E8' : '#F26A2A'}"/><rect x="-2" y="-12" width="4" height="24" rx="2" fill="#3A2A1A"/></g>`).join('')}
</svg>`;
    },
    animate(root, t) {
      sway(root, t, 3);
      root.querySelectorAll('.w-fs').forEach((s) => { const i = +s.dataset.i; s.setAttribute('y', (300 + ((t * 420 + i * 97) % 520)).toFixed(1)); });
      root.querySelectorAll('.w-foam2').forEach((f) => { const i = +f.dataset.i; f.setAttribute('r', (18 + 8 * Math.sin(t * 5 + i * 1.7)).toFixed(1)); });
      root.querySelectorAll('.w-butterfly').forEach((b) => {
        const k = +b.dataset.k; const a = t * 0.5 + k * 3;
        const x = (k ? 1650 : 300) + Math.sin(a) * 160; const y = 380 + k * 120 + Math.sin(a * 2.3) * 60;
        b.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${(0.3 + 0.7 * Math.abs(Math.sin(t * 9 + k))).toFixed(3)} 1)`);
      });
    },
  },

  /* ----------------------------------------------------------------- candy */
  candy: {
    mascot: 'bunny', buddy: 'panda', label: 'Dulces',
    ground: { kind: 'pedestal' },
    particles: { kind: 'sparkle', count: 26, colors: ['#FFFFFF', '#FFD1EA', '#C9F2FF'] },
    build() {
      const puff = (x, y, s, c) => `<g transform="translate(${x} ${y}) scale(${s})" fill="${c}"><circle cx="-90" r="70"/><circle cx="0" cy="-40" r="90"/><circle cx="100" cy="-10" r="74"/><rect x="-160" y="0" width="330" height="70"/></g>`;
      const gum = (x, y, s, c) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-60 0 C-60 -80 60 -80 60 0Z" fill="${c}"/><ellipse cx="-20" cy="-44" rx="14" ry="8" fill="#fff" opacity=".5"/><g fill="#fff" opacity=".7"><circle cx="10" cy="-20" r="4"/><circle cx="-30" cy="-14" r="3"/><circle cx="30" cy="-40" r="3"/></g></g>`;
      return `
<svg viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
<defs>
  <linearGradient id="skyC" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFC6E6"/><stop offset=".55" stop-color="#E9D6FF"/><stop offset="1" stop-color="#D2F4FF"/></linearGradient>
  ${SKYCLOUD}
  <linearGradient id="hillC" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE3F2"/><stop offset="1" stop-color="#FFC1DF"/></linearGradient>
  <linearGradient id="choc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#B07A5A"/><stop offset="1" stop-color="#8A5A3E"/></linearGradient>
</defs>
<rect width="1920" height="1080" fill="url(#skyC)"/>
<g class="w-float" data-x="1540" data-y="190" data-p="0"><circle r="64" fill="#FFF4B0"/><circle r="40" fill="#FFE57A"/></g>
${cloud(260, 170, 0.7, 'w-cloud')}${cloud(1000, 120, 0.6, 'w-cloud')}
<path d="M560 760 L760 420 Q780 396 800 420 L1000 760Z" fill="#FFF0D6"/><path d="M700 520 Q780 480 860 520 L820 460 L780 430 L740 460Z" fill="#FF8FB8"/><circle cx="780" cy="410" r="20" fill="#E8434F"/>
<path d="M1100 760 L1280 470 Q1300 446 1320 470 L1500 760Z" fill="#FFE2B8"/><path d="M1220 560 Q1300 520 1380 560 L1340 500 L1300 480 L1260 500Z" fill="#9FE0FF"/>
${puff(1700, 760, 1.2, '#FFD6EC')}${puff(300, 780, 1.3, '#E4D6FF')}
<path d="M0 820 C 300 770 700 790 1000 810 C 1300 830 1600 780 1920 800 V1080 H0Z" fill="url(#hillC)"/>
<path d="M0 920 C 500 890 1300 910 1920 900 V1080 H0Z" fill="url(#choc)"/>
<path d="M0 920 C 120 950 180 900 300 940 C 420 970 500 900 640 944 C 760 980 860 906 980 946 C 1100 980 1200 900 1340 942 C 1460 976 1560 904 1700 944 C 1800 970 1860 920 1920 930 V900 C 1300 910 500 890 0 920Z" fill="#FFF3F8"/>
${lollipop(1800, 900, 0.9, '#FF6FA8', 0)}${lollipop(1560, 920, 0.65, '#6FD4FF', 1)}${lollipop(120, 920, 0.8, '#B48CFF', 2)}
${gum(1000, 1010, 1, '#FF6B8B')}${gum(1240, 1040, 0.8, '#6FD4A8')}${gum(1420, 1000, 0.9, '#FFC93C')}${gum(760, 1050, 0.7, '#9C8CFF')}
<g transform="translate(1680 1010)"><path d="M-12 0 V-120 A40 40 0 0 1 68 -120" stroke="#fff" stroke-width="22" fill="none" stroke-linecap="round"/><path d="M-12 -10 V-120 A40 40 0 0 1 68 -120" stroke="#E8434F" stroke-width="22" fill="none" stroke-linecap="round" stroke-dasharray="14 18"/></g>
</svg>`;
    },
    animate(root, t) {
      WORLDS.meadow.animate(root, t);
      WORLDS.clay.animate(root, t);
      root.querySelectorAll('.w-spin').forEach((s) => { const p = +s.dataset.p; s.setAttribute('transform', `translate(0 -250) rotate(${((t * 30 + p * 60) % 360).toFixed(1)})`); });
    },
  },

  /* ---------------------------------------------------------------- aurora */
  aurora: {
    mascot: 'penguin', buddy: 'fox', label: 'Aurora', tone: 'dark',
    particles: { kind: 'snow', count: 40, colors: ['#FFFFFF'] },
    build() {
      const r = rng(88);
      let stars = '';
      for (let i = 0; i < 120; i++) stars += `<circle class="w-star" data-p="${(r() * 6).toFixed(2)}" cx="${(r() * 1920).toFixed(0)}" cy="${(r() * 620).toFixed(0)}" r="${(0.8 + r() * 1.8).toFixed(1)}" fill="#fff"/>`;
      const band = (i, c1, c2, y) => `<g class="w-band" data-i="${i}" data-y="${y}"><path d="M-200 0 C 200 -120 500 120 900 -20 C 1300 -160 1600 80 2120 -60 L2120 180 C 1600 300 1300 60 900 200 C 500 340 200 100 -200 220Z" fill="url(#aur${i})" opacity=".75"/></g>`;
      let pines = '';
      [[80, 900, 1.1], [200, 880, 0.8], [1640, 890, 1.2], [1780, 900, 0.9], [1480, 870, 0.7]].forEach(([x, y, s]) => {
        pines += `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 -190 L50 -110 H28 L66 -50 H38 L80 0 H-80 L-38 -50 H-66 L-28 -110 H-50Z" fill="#183452"/><path d="M0 -190 L24 -152 Q0 -140 -24 -152Z M-36 -104 Q0 -92 36 -104 L46 -90 Q0 -78 -46 -90Z" fill="#E6F2FF"/></g>`;
      });
      return `
<svg viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
<defs>
  <linearGradient id="skyA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#071A3A"/><stop offset=".6" stop-color="#123A6A"/><stop offset="1" stop-color="#2A5A8A"/></linearGradient>
  <linearGradient id="aur0" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5BFFC8" stop-opacity="0"/><stop offset=".4" stop-color="#5BFFC8" stop-opacity=".8"/><stop offset="1" stop-color="#3EC8FF" stop-opacity="0"/></linearGradient>
  <linearGradient id="aur1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#B07BFF" stop-opacity="0"/><stop offset=".5" stop-color="#C98BFF" stop-opacity=".7"/><stop offset="1" stop-color="#FF7FD0" stop-opacity="0"/></linearGradient>
  <linearGradient id="aur2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7DFFAA" stop-opacity="0"/><stop offset=".5" stop-color="#9BFF8A" stop-opacity=".55"/><stop offset="1" stop-color="#5BFFC8" stop-opacity="0"/></linearGradient>
  <linearGradient id="snowAu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E6F0FF"/><stop offset="1" stop-color="#A9C2E8"/></linearGradient>
  <linearGradient id="snowAu2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C9DAF4"/><stop offset="1" stop-color="#8FAAD6"/></linearGradient>
  <radialGradient id="igG"><stop offset="0" stop-color="#FFD27A" stop-opacity=".9"/><stop offset="1" stop-color="#FFD27A" stop-opacity="0"/></radialGradient>
</defs>
<rect width="1920" height="1080" fill="url(#skyA)"/>
${stars}
${band(0, '', '', 220)}${band(1, '', '', 140)}${band(2, '', '', 300)}
<circle cx="1600" cy="150" r="46" fill="#FFF6DA"/>
<path d="M0 760 L260 560 L420 680 L640 500 L900 740Z" fill="url(#snowAu2)"/><path d="M980 760 L1240 540 L1420 680 L1640 520 L1920 740Z" fill="url(#snowAu2)"/>
<path d="M0 820 C 400 760 800 790 1200 800 C 1500 810 1700 770 1920 790 V1080 H0Z" fill="url(#snowAu)"/>
<g transform="translate(1260 880)"><circle cx="0" cy="-40" r="120" fill="url(#igG)"/><path d="M-110 0 A110 100 0 0 1 110 0Z" fill="#F4F8FF"/><path d="M-110 0 A110 100 0 0 1 110 0" fill="none" stroke="#C9D8F0" stroke-width="4"/>
  <path d="M-100 -36 H100 M-80 -68 H80 M-40 -90 H40 M-60 0 V-36 M0 0 V-36 M60 0 V-36 M-30 -36 V-68 M30 -36 V-68" stroke="#C9D8F0" stroke-width="4"/>
  <path d="M-34 0 V-34 A34 34 0 0 1 34 -34 V0Z" fill="#FFB84A"/></g>
${pines}
<path d="M0 940 C 500 910 1300 930 1920 920 V1080 H0Z" fill="#EEF4FF"/>
</svg>`;
    },
    animate(root, t) {
      WORLDS.fiesta.animate(root, t);
      root.querySelectorAll('.w-band').forEach((b) => {
        const i = +b.dataset.i;
        const x = Math.sin(t * 0.18 + i * 2) * 160 - 40;
        const sy = 1 + 0.25 * Math.sin(t * 0.5 + i);
        b.setAttribute('transform', `translate(${x.toFixed(1)} ${b.dataset.y}) scale(1 ${sy.toFixed(3)})`);
        b.setAttribute('opacity', (0.55 + 0.45 * (0.5 + 0.5 * Math.sin(t * 0.7 + i * 1.7))).toFixed(3));
      });
    },
  },

  /* -------------------------------------------------------------- balloons */
  balloons: {
    mascot: 'alpaca', buddy: 'cat', label: 'Globos',
    ground: { kind: 'rug', colors: ['#FFB02E', '#FFFFFF', '#FF6B8B', '#FFFFFF'] },
    particles: { kind: 'sparkle', count: 16, colors: ['#FFFFFF', '#FFF2B8'] },
    build() {
      const patches = [];
      const r = rng(9);
      for (let i = 0; i < 24; i++) {
        const x = (i % 8) * 260 - 60 + r() * 40; const y = 800 + Math.floor(i / 8) * 70;
        patches.push(`<path d="M${x} ${y} l250 -6 l10 64 l-256 8Z" fill="${['#A8DC7A', '#C6E88E', '#E9D88A', '#8FCB6E', '#D8EBA0'][i % 5]}"/>`);
      }
      return `
<svg viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
<defs>
  <linearGradient id="skyBl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5EC2FF"/><stop offset=".6" stop-color="#BDE8FF"/><stop offset="1" stop-color="#F2FBFF"/></linearGradient>
  ${SKYCLOUD}
  <radialGradient id="sunG"><stop offset="0" stop-color="#FFF9DC"/><stop offset=".22" stop-color="#FFF1B8" stop-opacity=".9"/><stop offset="1" stop-color="#FFE9A8" stop-opacity="0"/></radialGradient>
  <linearGradient id="hillBl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#B5E08A"/><stop offset="1" stop-color="#7FC25C"/></linearGradient>
</defs>
<rect width="1920" height="1080" fill="url(#skyBl)"/>
<circle cx="300" cy="160" r="300" fill="url(#sunG)"/><circle cx="300" cy="160" r="60" fill="#FFF7D0"/>
${cloud(700, 260, 0.6, 'w-cloud')}${cloud(1400, 160, 0.8, 'w-cloud')}${cloud(-100, 420, 0.5, 'w-cloud')}
<path d="M0 760 C 300 720 700 740 1000 760 C 1300 780 1600 730 1920 750 V1080 H0Z" fill="url(#hillBl)"/>
${patches.join('')}
${balloon('#FF6B8B', '#FFD34E', 0)}${balloon('#4F86FF', '#FFFFFF', 1)}${balloon('#3ED6C1', '#FF9F1C', 2)}${balloon('#B07BFF', '#FFC2E0', 3)}${balloon('#FF9F1C', '#E8434F', 4)}
<path d="M0 930 C 500 900 1300 920 1920 910 V1080 H0Z" fill="#9CD06E"/>
${[200, 520, 1460, 1760].map((x, i) => roundTree(x, 950 + (i % 2) * 20, 0.7 + (i % 2) * 0.2, '#6CC24A', '#8FD866')).join('')}
</svg>`;
    },
    animate(root, t) {
      WORLDS.meadow.animate(root, t);
      const spots = [[1500, 0.9], [1780, 0.6], [1120, 0.5], [700, 0.45], [260, 0.7]];
      root.querySelectorAll('.w-balloon').forEach((b) => {
        const k = +b.dataset.k; const [x0, s] = spots[k];
        const y = 820 - (((t * (14 + k * 5) + k * 230) % 1100));
        b.setAttribute('transform', `translate(${(x0 + Math.sin(t * 0.4 + k) * 40).toFixed(1)} ${y.toFixed(1)}) scale(${s}) rotate(${(Math.sin(t * 0.8 + k) * 3).toFixed(2)})`);
      });
    },
  },

  /* -------------------------------------------------------------- lanterns */
  lanterns: {
    mascot: 'fox', buddy: 'panda', label: 'Linternas', tone: 'dark',
    ground: { kind: 'rug', colors: ['#E8434F', '#FFC93C', '#FF7A3C', '#FFE08A'] },
    particles: { kind: 'firefly', count: 22, colors: ['#FFD978', '#FFB84A'] },
    build() {
      const r = rng(61);
      let stars = '';
      for (let i = 0; i < 90; i++) stars += `<circle class="w-star" data-p="${(r() * 6).toFixed(2)}" cx="${(r() * 1920).toFixed(0)}" cy="${(r() * 520).toFixed(0)}" r="${(0.8 + r() * 1.6).toFixed(1)}" fill="#fff"/>`;
      let lans = '';
      for (let k = 0; k < 16; k++) lans += lantern(k, ['#FF8A3C', '#FFB02E', '#E8434F', '#FF6B5A'][k % 4]);
      return `
<svg viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
<defs>
  <linearGradient id="skyL" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1A1240"/><stop offset=".55" stop-color="#3A2470"/><stop offset="1" stop-color="#7A3A7A"/></linearGradient>
  <radialGradient id="lanGlow"><stop offset="0" stop-color="#FFC266" stop-opacity=".55"/><stop offset="1" stop-color="#FFC266" stop-opacity="0"/></radialGradient>
  <linearGradient id="lakeL" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4A2A70"/><stop offset="1" stop-color="#22184A"/></linearGradient>
</defs>
<rect width="1920" height="1080" fill="url(#skyL)"/>
${stars}
<circle cx="1640" cy="170" r="70" fill="#FFF1CC"/><circle cx="1640" cy="170" r="140" fill="#FFF1CC" opacity=".12"/>
<path d="M0 700 C 200 620 380 650 560 680 C 760 600 960 620 1160 690 C 1360 620 1600 640 1920 680 V760 H0Z" fill="#2A1A54"/>
<rect y="740" width="1920" height="200" fill="url(#lakeL)"/>
${Array.from({ length: 12 }, (_, i) => `<rect class="w-refl" data-p="${i}" x="${(i * 173) % 1800}" y="${760 + (i * 29) % 150}" width="${40 + (i % 4) * 20}" height="5" rx="3" fill="#FFC266" opacity=".4"/>`).join('')}
${lans}
<path d="M0 920 C 500 900 1300 910 1920 900 V1080 H0Z" fill="#2E1E4E"/>
<path d="M0 960 H1920" stroke="#4A2E6E" stroke-width="4"/>
</svg>`;
    },
    animate(root, t) {
      WORLDS.fiesta.animate(root, t);
      root.querySelectorAll('.w-lantern').forEach((l) => {
        const k = +l.dataset.k; const rk = rng(k * 13 + 5); const x0 = rk() * 1920; const sp = 18 + rk() * 22; const s = 0.5 + rk() * 0.7;
        const y = 900 - ((t * sp + k * 160) % 1050);
        l.setAttribute('transform', `translate(${(x0 + Math.sin(t * 0.6 + k) * 30).toFixed(1)} ${y.toFixed(1)}) scale(${s.toFixed(2)})`);
        l.setAttribute('opacity', Math.min(1, (y + 150) / 300).toFixed(3));
      });
      root.querySelectorAll('.w-refl').forEach((r) => r.setAttribute('opacity', (0.15 + 0.4 * (0.5 + 0.5 * Math.sin(t * 1.8 + +r.dataset.p))).toFixed(3)));
    },
  },

  /* -------------------------------------------------------------- lavender */
  lavender: {
    mascot: 'cat', buddy: 'alpaca', label: 'Lavanda',
    particles: { kind: 'petal', count: 20, colors: ['#B48CFF', '#D9C2FF', '#FFFFFF'] },
    build() {
      let rows = '';
      for (let i = -10; i <= 10; i++) {
        const xb = 960 + i * 220; const xt = 960 + i * 26;
        rows += `<path d="M${xt - 8} 760 L${xt + 8} 760 L${xb + 70} 1080 L${xb - 70} 1080Z" fill="${i % 2 ? '#9A6ADE' : '#8A5AD0'}"/>`;
        rows += `<path d="M${xt} 760 L${xb} 1080" stroke="#C9A8FF" stroke-width="${3 + Math.abs(i) * 0.3}" opacity=".6"/>`;
      }
      const cypress = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 -260 C30 -200 36 -80 20 0 H-20 C-36 -80 -30 -200 0 -260Z" fill="#3E7A4A"/><path d="M0 -240 C14 -190 18 -100 10 -10" stroke="#5A9A62" stroke-width="6" fill="none"/></g>`;
      return `
<svg viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
<defs>
  <linearGradient id="skyLv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8FC4FF"/><stop offset=".5" stop-color="#FFD9C2"/><stop offset="1" stop-color="#FFEFD6"/></linearGradient>
  ${SKYCLOUD}
  <radialGradient id="sunG"><stop offset="0" stop-color="#FFF9DC"/><stop offset=".22" stop-color="#FFE8B0" stop-opacity=".9"/><stop offset="1" stop-color="#FFE0A0" stop-opacity="0"/></radialGradient>
  <linearGradient id="hillLv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#D8C79A"/><stop offset="1" stop-color="#BFAE7A"/></linearGradient>
</defs>
<rect width="1920" height="1080" fill="url(#skyLv)"/>
<circle cx="960" cy="600" r="420" fill="url(#sunG)"/><circle cx="960" cy="640" r="80" fill="#FFF2CC"/>
${cloud(300, 180, 0.6, 'w-cloud')}${cloud(1300, 140, 0.7, 'w-cloud')}
<path d="M0 720 C 300 660 700 690 960 700 C 1300 710 1600 650 1920 690 V780 H0Z" fill="url(#hillLv)"/>
<g transform="translate(1460 735)"><rect x="-90" y="-80" width="180" height="80" fill="#F4E6CC"/><path d="M-104 -78 L0 -130 L104 -78Z" fill="#D9734E"/><rect x="-60" y="-56" width="30" height="30" fill="#7AA8D6"/><rect x="30" y="-56" width="30" height="30" fill="#7AA8D6"/><rect x="-14" y="-40" width="28" height="40" fill="#8A5A3C"/></g>
${cypress(1600, 760, 0.8)}${cypress(1660, 765, 0.6)}${cypress(380, 760, 0.7)}
<rect y="760" width="1920" height="320" fill="#7A4EC0"/>
${rows}
${[[150, 900], [1780, 940], [1500, 1020], [420, 1040]].map(([x, y], i) => `<g transform="translate(${x} ${y})"><path d="M0 0 V-120" stroke="#5A9A3E" stroke-width="7"/><g class="w-spin2" data-p="${i}" transform="translate(0 -130)">${Array.from({ length: 12 }, (_, k) => `<ellipse cx="0" cy="-30" rx="10" ry="24" fill="#FFC93C" transform="rotate(${k * 30})"/>`).join('')}<circle r="20" fill="#7A4A2A"/></g></g>`).join('')}
${[0, 1].map((k) => `<g class="w-butterfly" data-k="${k}"><path d="M0 0 C-30 -40 -50 -6 0 0 C-40 20 -20 40 0 0Z" fill="#FFFFFF"/><path d="M0 0 C30 -40 50 -6 0 0 C40 20 20 40 0 0Z" fill="#FFE4F0"/><rect x="-2" y="-12" width="4" height="24" rx="2" fill="#5A4A6A"/></g>`).join('')}
</svg>`;
    },
    animate(root, t) {
      WORLDS.meadow.animate(root, t);
      WORLDS.jungle.animate(root, t);
      root.querySelectorAll('.w-spin2').forEach((s) => s.setAttribute('transform', `translate(0 -130) rotate(${(Math.sin(t * 0.8 + +s.dataset.p) * 8).toFixed(2)})`));
    },
  },

  /* ------------------------------------------------------------------ rain */
  rain: {
    mascot: 'panda', buddy: 'cat', label: 'Lluvia',
    ground: { kind: 'rug', colors: ['#D9734E', '#F4C26A', '#D9734E', '#F4E6CC'] },
    particles: { kind: 'sparkle', count: 10, colors: ['#FFE9B0'] },
    build() {
      let city = '';
      const r = rng(5);
      for (let i = 0; i < 14; i++) {
        const x = 560 + i * 64; const h = 120 + r() * 180;
        city += `<rect x="${x}" y="${560 - h}" width="58" height="${h}" fill="${i % 2 ? '#2E3A66' : '#28325A'}"/>`;
        for (let k = 0; k < 6; k++) if (r() > 0.45) city += `<rect class="w-win2" data-p="${(r() * 6).toFixed(2)}" x="${x + 8 + (k % 2) * 24}" y="${560 - h + 14 + Math.floor(k / 2) * 34}" width="14" height="18" fill="#FFD27A"/>`;
      }
      let drops = '';
      for (let i = 0; i < 70; i++) drops += `<path class="w-drop" data-x="${(560 + r() * 880).toFixed(0)}" data-p="${(r() * 10).toFixed(2)}" d="M0 0 l-4 26" stroke="#BFE0FF" stroke-width="3" stroke-linecap="round" opacity=".7"/>`;
      return `
<svg viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
<defs>
  <linearGradient id="wallR" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FCEBD6"/><stop offset="1" stop-color="#F2D7B8"/></linearGradient>
  <linearGradient id="nightR" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2A3A6E"/><stop offset="1" stop-color="#4A5A8E"/></linearGradient>
  <linearGradient id="floorR" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C98A5A"/><stop offset="1" stop-color="#A86A3E"/></linearGradient>
  <radialGradient id="lampG"><stop offset="0" stop-color="#FFE2A0" stop-opacity=".8"/><stop offset="1" stop-color="#FFE2A0" stop-opacity="0"/></radialGradient>
  <clipPath id="winClip"><rect x="540" y="140" width="920" height="560" rx="30"/></clipPath>
</defs>
<rect width="1920" height="1080" fill="url(#wallR)"/>
<g opacity=".25" stroke="#E2BF98" stroke-width="3">${Array.from({ length: 24 }, (_, i) => `<path d="M${i * 84} 0 V880"/>`).join('')}</g>
<g clip-path="url(#winClip)"><rect x="540" y="140" width="920" height="560" fill="url(#nightR)"/><circle cx="1300" cy="230" r="40" fill="#F4F0FF" opacity=".7"/>${city}${drops}</g>
<rect x="540" y="140" width="920" height="560" rx="30" fill="none" stroke="#FFFFFF" stroke-width="26"/>
<path d="M1000 140 V700 M540 420 H1460" stroke="#FFFFFF" stroke-width="18"/>
<rect x="510" y="690" width="980" height="34" rx="10" fill="#FFFFFF"/>
<g transform="translate(640 690)"><path d="M-40 0 h80 l-10 -60 h-60z" fill="#E9784C"/><g fill="#4FAE5A"><ellipse cx="-20" cy="-90" rx="16" ry="40" transform="rotate(-20 -20 -90)"/><ellipse cx="18" cy="-96" rx="16" ry="44" transform="rotate(16 18 -96)"/><ellipse cx="0" cy="-110" rx="14" ry="44"/></g></g>
<g transform="translate(1360 690)"><rect x="-30" y="-50" width="60" height="50" rx="10" fill="#FFFFFF"/><path d="M30 -38 q24 0 24 16 q0 14 -24 14" stroke="#FFFFFF" stroke-width="9" fill="none"/>${[0, 1, 2].map((i) => `<path class="w-steam" data-i="${i}" d="M${-12 + i * 12} -60 q-10 -20 0 -40 q10 -20 0 -40" stroke="#FFFFFF" stroke-width="6" fill="none" stroke-linecap="round" opacity=".7"/>`).join('')}</g>
<g transform="translate(1700 880)"><circle cx="0" cy="-470" r="260" fill="url(#lampG)"/><rect x="-6" y="-440" width="12" height="440" fill="#5A4030"/><path d="M-80 -440 L80 -440 L50 -540 L-50 -540Z" fill="#FFC266"/><ellipse cx="0" cy="0" rx="70" ry="14" fill="#5A4030"/></g>
<g transform="translate(150 880)">
  <rect x="-130" y="-560" width="260" height="560" rx="12" fill="#B9764A"/>
  ${[0, 1, 2, 3].map((k) => `<rect x="-114" y="${-540 + k * 136}" width="228" height="120" fill="#8A5A3C"/>${Array.from({ length: 7 }, (_, j) => `<rect x="${-108 + j * 31}" y="${-530 + k * 136 + (j % 3) * 8}" width="26" height="${108 - (j % 3) * 8}" rx="3" fill="${['#FF6B8B', '#4F86FF', '#FFC93C', '#3ED6C1', '#B07BFF', '#FF9F1C', '#6CC24A'][(j + k) % 7]}"/>`).join('')}`).join('')}
</g>
<rect y="880" width="1920" height="200" fill="url(#floorR)"/>
<g stroke="#946039" stroke-width="3" opacity=".6">${Array.from({ length: 12 }, (_, i) => `<path d="M${i * 180} 880 V1080"/>`).join('')}<path d="M0 960 H1920 M0 1030 H1920"/></g>
</svg>`;
    },
    animate(root, t) {
      root.querySelectorAll('.w-drop').forEach((d) => { const p = +d.dataset.p; const y = 120 + ((t * 620 + p * 97) % 620); d.setAttribute('transform', `translate(${(+d.dataset.x - (y - 120) * 0.12).toFixed(1)} ${y.toFixed(1)})`); });
      root.querySelectorAll('.w-win2').forEach((w) => w.setAttribute('opacity', (0.55 + 0.45 * (Math.sin(t * 0.4 + +w.dataset.p * 2) > -0.6 ? 1 : 0.2)).toFixed(2)));
      root.querySelectorAll('.w-steam').forEach((s) => { const i = +s.dataset.i; const k = (t * 0.6 + i / 3) % 1; s.setAttribute('transform', `translate(0 ${(-k * 30).toFixed(1)})`); s.setAttribute('opacity', (0.7 * Math.sin(k * Math.PI)).toFixed(3)); });
    },
  },

  /* ---------------------------------------------------------------- castle */
  castle: {
    mascot: 'alpaca', buddy: 'axolotl', label: 'Castillo',
    particles: { kind: 'sparkle', count: 24, colors: ['#FFFFFF', '#FFE9A8', '#FFD1EA'] },
    build() {
      const rb = ['#FF6B8B', '#FF9F1C', '#FFD34E', '#6CC24A', '#3EB8E8', '#8C7BFF'];
      return `
<svg viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
<defs>
  <linearGradient id="skyCs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8ED0FF"/><stop offset=".6" stop-color="#E8E0FF"/><stop offset="1" stop-color="#FFF0F6"/></linearGradient>
  ${SKYCLOUD}
  <linearGradient id="hillCs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#A8E07A"/><stop offset="1" stop-color="#6CC24A"/></linearGradient>
  <linearGradient id="hillCs2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C6EE9A"/><stop offset="1" stop-color="#94D46A"/></linearGradient>
</defs>
<rect width="1920" height="1080" fill="url(#skyCs)"/>
<g class="w-rainbow" opacity=".75">${rb.map((c, i) => `<path d="M${180 + i * 24} 820 A${780 - i * 24} ${640 - i * 24} 0 0 1 ${1740 - i * 24} 820" stroke="${c}" stroke-width="26" fill="none"/>`).join('')}</g>
${cloud(160, 760, 0.9, '')}${cloud(1620, 760, 0.9, '')}
${cloud(500, 160, 0.6, 'w-cloud')}${cloud(1300, 230, 0.5, 'w-cloud')}
<path d="M0 860 C 300 780 600 800 960 700 C 1300 800 1600 780 1920 840 V1080 H0Z" fill="url(#hillCs2)"/>
<g transform="translate(1180 720)">
  <rect x="-170" y="-170" width="340" height="170" fill="#F6EEFF"/>
  ${[-170, -120, -70, -20, 30, 80, 130].map((x) => `<rect x="${x}" y="-196" width="34" height="30" fill="#F6EEFF"/>`).join('')}
  <path d="M-40 0 V-80 A40 40 0 0 1 40 -80 V0Z" fill="#8A6ABE"/>
  ${turret(-200, 0, 90, 260, '#EFE4FF', '#FF7FB0')}${turret(200, 0, 90, 260, '#EFE4FF', '#FF7FB0')}${turret(0, -170, 110, 180, '#F6EEFF', '#8C7BFF')}
  ${turret(-90, -170, 60, 110, '#EFE4FF', '#5BC8FF')}${turret(90, -170, 60, 110, '#EFE4FF', '#5BC8FF')}
</g>
<path d="M0 900 C 400 860 900 880 1300 900 C 1600 915 1800 880 1920 890 V1080 H0Z" fill="url(#hillCs)"/>
<path d="M1100 1080 C 1120 1000 1160 940 1180 900 L1220 900 C 1220 950 1240 1010 1300 1080Z" fill="#F4E2C2"/>
${[[300, 980], [520, 1010], [1500, 990], [1700, 1030], [880, 1040]].map(([x, y], i) => flower(x, y, ['#FF6B8B', '#FFD34E', '#B07BFF', '#FF9F1C', '#5BC8FF'][i], 1.4)).join('')}
</svg>`;
    },
    animate(root, t) {
      WORLDS.meadow.animate(root, t);
      root.querySelectorAll('.w-pennant').forEach((p) => p.setAttribute('transform', `translate(${p.dataset.x} ${p.dataset.y}) scale(1 ${(0.75 + 0.25 * Math.sin(t * 5 + +p.dataset.p)).toFixed(3)}) skewY(${(Math.sin(t * 4 + +p.dataset.p) * 8).toFixed(2)})`));
      root.querySelectorAll('.w-rainbow').forEach((r) => r.setAttribute('opacity', (0.6 + 0.2 * Math.sin(t * 0.6)).toFixed(3)));
    },
  },

  /* ------------------------------------------------------------------ city */
  city: {
    mascot: 'fox', buddy: 'penguin', label: 'Ciudad',
    ground: { kind: 'rug', colors: ['#3ED6C1', '#FFFFFF', '#FF7A3C', '#FFFFFF'] },
    particles: { kind: 'sparkle', count: 14, colors: ['#FFF3C4', '#FFFFFF'] },
    build() {
      const r = rng(17);
      const layer = (y0, hmin, hmax, c, win, seed) => {
        const rr = rng(seed); let s = ''; let x = -20;
        while (x < 1940) {
          const w = 70 + rr() * 90; const h = hmin + rr() * (hmax - hmin);
          s += `<rect x="${x.toFixed(0)}" y="${(y0 - h).toFixed(0)}" width="${w.toFixed(0)}" height="${(h + 300).toFixed(0)}" fill="${c}"/>`;
          if (rr() > 0.6) s += `<path d="M${(x + w / 2).toFixed(0)} ${(y0 - h).toFixed(0)} v-40" stroke="${c}" stroke-width="5"/>`;
          if (win) for (let k = 0; k < 10; k++) if (rr() > 0.55) s += `<rect class="w-win2" data-p="${(rr() * 6).toFixed(2)}" x="${(x + 10 + (k % 3) * (w - 20) / 3).toFixed(0)}" y="${(y0 - h + 16 + Math.floor(k / 3) * 36).toFixed(0)}" width="12" height="18" fill="#FFE29A"/>`;
          x += w + 6;
        }
        return s;
      };
      void r;
      return `
<svg viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
<defs>
  <linearGradient id="skyCt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6A8CE0"/><stop offset=".45" stop-color="#F7A6A0"/><stop offset=".8" stop-color="#FFD39A"/><stop offset="1" stop-color="#FFE9C0"/></linearGradient>
  <radialGradient id="sunCt"><stop offset="0" stop-color="#FFF6D0"/><stop offset=".3" stop-color="#FFD9A0" stop-opacity=".8"/><stop offset="1" stop-color="#FFB88A" stop-opacity="0"/></radialGradient>
  <linearGradient id="roofCt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C9A98A"/><stop offset="1" stop-color="#A9876A"/></linearGradient>
</defs>
<rect width="1920" height="1080" fill="url(#skyCt)"/>
<circle cx="1200" cy="620" r="420" fill="url(#sunCt)"/><circle cx="1200" cy="640" r="90" fill="#FFF0C8"/>
${layer(700, 120, 300, '#E59A9A', false, 3)}
${layer(780, 80, 260, '#B9729A', true, 4)}
${layer(860, 60, 200, '#7A5A9A', true, 5)}
${bird(300, 260, 0, 1, '#5A3A6A', 50)}${bird(380, 300, 1.4, 0.7, '#5A3A6A', 50)}${bird(1500, 220, 2.2, 0.9, '#5A3A6A', 36)}
<rect y="860" width="1920" height="220" fill="url(#roofCt)"/>
<g stroke="#9A7A5E" stroke-width="3" opacity=".6">${Array.from({ length: 16 }, (_, i) => `<path d="M${960 + (i - 8) * 130} 860 L${960 + (i - 8) * 360} 1080"/>`).join('')}<path d="M0 920 H1920 M0 1000 H1920"/></g>
<path d="M0 860 H1920" stroke="#E8D6C2" stroke-width="14"/>
<path d="M0 430 Q 240 500 480 440 Q 720 500 960 450 Q 1200 500 1440 440 Q 1680 500 1920 430" stroke="#3A2A3A" stroke-width="3" fill="none"/>
${Array.from({ length: 17 }, (_, i) => { const x = i * 120; const y = 432 + 52 * Math.sin((i % 2 ? 0.5 : 0) * Math.PI) + (i % 2 ? 22 : 18); return `<circle class="w-glow" data-p="${i}" cx="${x}" cy="${y}" r="13" fill="${['#FFE08A', '#FF9DC0', '#9FE8FF'][i % 3]}"/>`; }).join('')}
${[[90, 1000, 1.1], [1820, 1020, 1.2], [1640, 1050, 0.8]].map(([x, y, s]) => potFlower(x, y, s, '#E9784C', '#FF6B8B')).join('')}
</svg>`;
    },
    animate(root, t) {
      WORLDS.fiesta.animate(root, t);
      birdsFly(root, t);
      root.querySelectorAll('.w-win2').forEach((w) => w.setAttribute('opacity', (Math.sin(t * 0.3 + +w.dataset.p * 2) > -0.5 ? 1 : 0.25).toFixed(2)));
    },
  },
});

/* Character pairs for the first ten worlds: native speaker (mascot) + English buddy. */
Object.assign(WORLDS.meadow, { buddy: 'bunny' });
Object.assign(WORLDS.fiesta, { buddy: 'fox' });
Object.assign(WORLDS.beach, { buddy: 'penguin' });
Object.assign(WORLDS.snow, { buddy: 'penguin' });
Object.assign(WORLDS.sunset, { buddy: 'fox' });
Object.assign(WORLDS.ocean, { buddy: 'penguin' });
Object.assign(WORLDS.garden, { buddy: 'bunny' });
Object.assign(WORLDS.space, { buddy: 'panda' });
Object.assign(WORLDS.autumn, { mascot: 'fox', buddy: 'alpaca' });
Object.assign(WORLDS.clay, { buddy: 'cat' });
WORLDS.snow.mascot = 'bunny';
WORLDS.beach.buddy = 'axolotl';

THEME_ORDER.push('sakura', 'jungle', 'candy', 'aurora', 'balloons', 'lanterns', 'lavender', 'rain', 'castle', 'city');
