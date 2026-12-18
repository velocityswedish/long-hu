/* Velocity illustrated worlds. Each theme returns an SVG backdrop plus an animate(t) hook.
   Everything is deterministic in t so frame capture matches the live preview. */

function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let x = Math.imul(a ^ (a >>> 15), 1 | a);
    x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x;
    return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
  };
}

const cloud = (x, y, s, cls) => `
  <g class="${cls}" data-x="${x}" data-y="${y}" transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="0" cy="36" rx="150" ry="22" fill="#9CC9EE" opacity=".18"/>
    <circle cx="-86" cy="10" r="46" fill="url(#cloudG)"/><circle cx="-30" cy="-22" r="64" fill="url(#cloudG)"/>
    <circle cx="40" cy="-30" r="70" fill="url(#cloudG)"/><circle cx="104" cy="4" r="50" fill="url(#cloudG)"/>
    <rect x="-130" y="0" width="270" height="52" rx="26" fill="url(#cloudG)"/>
  </g>`;

const house = (x, y, w, h, roof) => `
  <g transform="translate(${x} ${y})">
    <rect x="0" y="${-h}" width="${w}" height="${h}" rx="3" fill="#FFFDF7"/>
    <rect x="${w * 0.62}" y="${-h}" width="${w * 0.38}" height="${h}" fill="#EFE7DA"/>
    <path d="M${-5} ${-h + 2} L${w / 2} ${-h - h * 0.48} L${w + 5} ${-h + 2} Z" fill="${roof}"/>
    <rect x="${w * 0.22}" y="${-h * 0.62}" width="${w * 0.2}" height="${h * 0.24}" rx="2" fill="#5B7FA6"/>
    <rect x="${w * 0.4}" y="${-h * 0.34}" width="${w * 0.2}" height="${h * 0.34}" rx="${w * 0.1}" fill="#8A5A3C"/>
  </g>`;

const tree = (x, y, s) => `
  <g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-5" y="-30" width="10" height="34" rx="5" fill="#9A6B4A"/>
    <circle cx="0" cy="-58" r="36" fill="url(#treeG)"/><circle cx="-18" cy="-42" r="24" fill="url(#treeG)"/><circle cx="20" cy="-44" r="26" fill="url(#treeG)"/>
    <circle cx="-10" cy="-70" r="10" fill="#fff" opacity=".22"/>
  </g>`;

const flower = (x, y, c, s) => `
  <g transform="translate(${x} ${y}) scale(${s})">
    <path d="M0 0 v18" stroke="#4E9E3A" stroke-width="3"/>
    <g fill="${c}"><circle cx="0" cy="-7" r="5.5"/><circle cx="6.7" cy="-2.2" r="5.5"/><circle cx="4.1" cy="5.7" r="5.5"/><circle cx="-4.1" cy="5.7" r="5.5"/><circle cx="-6.7" cy="-2.2" r="5.5"/></g>
    <circle r="3.6" fill="#FFD34E"/>
  </g>`;

const WORLDS = {
  /* ---------------------------------------------------------------- meadow */
  meadow: {
    mascot: 'alpaca',
    build() {
      const r = rng(7);
      let village = '';
      const roofs = ['#E07A4F', '#D9663E', '#EC8A5C'];
      const spots = [[1190, 640, 46, 40], [1246, 628, 40, 46], [1296, 644, 50, 38], [1352, 622, 42, 52], [1404, 640, 48, 40], [1460, 650, 40, 34], [1100, 660, 40, 34]];
      spots.forEach(([x, y, w, h], i) => { village += house(x, y, w, h, roofs[i % 3]); });
      village += `<g transform="translate(1322 610)"><rect x="0" y="-120" width="34" height="120" fill="#FFFDF7"/><rect x="22" y="-120" width="12" height="120" fill="#EFE7DA"/>
        <path d="M-6 -118 L17 -160 L40 -118Z" fill="#D9663E"/><rect x="10" y="-100" width="14" height="22" rx="7" fill="#5B7FA6"/></g>`;
      let flowers = '';
      for (let i = 0; i < 70; i++) {
        const x = r() * 1920;
        const y = 905 + r() * 175 + (x < 700 ? -40 : 0);
        flowers += flower(x, y, ['#FF8FB1', '#FFFFFF', '#FFC94A', '#B99CFF'][i % 4], 0.6 + r() * 0.7);
      }
      let trees = '';
      [[640, 836, 0.8], [1020, 828, 0.62], [1640, 800, 1.0], [1760, 812, 0.8], [1840, 822, 0.65]].forEach(([x, y, s]) => { trees += tree(x, y, s); });
      return `
<svg viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
<defs>
  <linearGradient id="skyG" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#74C2FF"/><stop offset=".38" stop-color="#A8DCFF"/><stop offset=".66" stop-color="#DDF2FF"/><stop offset="1" stop-color="#FFF1D2"/>
  </linearGradient>
  <radialGradient id="sunG"><stop offset="0" stop-color="#FFF9DC"/><stop offset=".22" stop-color="#FFF1B8" stop-opacity=".9"/><stop offset="1" stop-color="#FFE9A8" stop-opacity="0"/></radialGradient>
  <linearGradient id="cloudG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".7" stop-color="#FFFFFF"/><stop offset="1" stop-color="#E4F1FF"/></linearGradient>
  <linearGradient id="farG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#D3EEB6"/><stop offset="1" stop-color="#B7E098"/></linearGradient>
  <linearGradient id="midG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#AEE086"/><stop offset="1" stop-color="#86C95E"/></linearGradient>
  <linearGradient id="nearG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#93D66C"/><stop offset="1" stop-color="#5FAE3E"/></linearGradient>
  <radialGradient id="treeG" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#8FD866"/><stop offset="1" stop-color="#3F9A35"/></radialGradient>
</defs>
<rect width="1920" height="1080" fill="url(#skyG)"/>
<circle cx="1590" cy="190" r="380" fill="url(#sunG)"/>
<circle cx="1590" cy="190" r="74" fill="#FFF7D0"/>
${cloud(300, 200, 0.9, 'w-cloud')}${cloud(980, 130, 0.7, 'w-cloud')}${cloud(1500, 330, 0.55, 'w-cloud')}${cloud(-200, 380, 0.5, 'w-cloud')}${cloud(700, 420, 0.42, 'w-cloud')}
<path d="M0 700 C 240 610 520 620 780 670 C 1040 720 1180 600 1420 610 C 1640 618 1800 660 1920 640 L1920 1080 L0 1080Z" fill="url(#farG)"/>
${village}
<path d="M0 790 C 300 720 600 760 900 790 C 1200 820 1500 740 1920 760 L1920 1080 L0 1080Z" fill="url(#midG)"/>
${trees}
<path d="M0 880 C 220 846 520 850 760 880 C 1100 922 1500 900 1920 920 L1920 1080 L0 1080Z" fill="url(#nearG)"/>
<path d="M0 880 C 220 846 520 850 760 880 C 1100 922 1500 900 1920 920" stroke="#B4EC8E" stroke-width="6" fill="none" opacity=".7"/>
${flowers}
</svg>`;
    },
    animate(root, t) {
      root.querySelectorAll('.w-cloud').forEach((c, i) => {
        const x0 = +c.dataset.x;
        const span = 2400;
        const x = ((x0 + 200 + t * (8 + i * 3)) % span + span) % span - 300;
        const sc = c.getAttribute('transform').match(/scale\(([^)]+)\)/)[1];
        c.setAttribute('transform', `translate(${x.toFixed(1)} ${(+c.dataset.y + Math.sin(t * 0.3 + i) * 4).toFixed(1)}) scale(${sc})`);
      });
    },
    particles: { kind: 'petal', count: 22, colors: ['#FFB3C8', '#FFFFFF', '#FFD6E2', '#FFE7A3'] },
  },

  /* ---------------------------------------------------------------- fiesta */
  fiesta: {
    mascot: 'axolotl',
    build() {
      const r = rng(11);
      let stars = '';
      for (let i = 0; i < 90; i++) stars += `<circle class="w-star" data-p="${(r() * 6).toFixed(2)}" cx="${(r() * 1920).toFixed(0)}" cy="${(r() * 620).toFixed(0)}" r="${(0.8 + r() * 2).toFixed(1)}" fill="#fff"/>`;
      const flagColors = ['#FF4FA0', '#FFC93C', '#3ED6C1', '#8C7BFF', '#FF7A3C', '#5BC8FF'];
      const flagRow = (y0, sag, n, w, h, off) => {
        let out = `<path d="M-20 ${y0} Q960 ${y0 + sag * 2} 1940 ${y0}" stroke="#F6E7FF" stroke-opacity=".5" stroke-width="2.5" fill="none"/>`;
        for (let i = 0; i < n; i++) {
          const u = (i + 0.5) / n;
          const x = -20 + u * 1960;
          const y = y0 + sag * 4 * u * (1 - u) * 0.5 * 2;
          const c = flagColors[(i + off) % flagColors.length];
          out += `<g class="w-flag" data-x="${x.toFixed(1)}" data-y="${y.toFixed(1)}" data-p="${(i * 0.7 + off).toFixed(2)}" transform="translate(${x} ${y})">
            <path d="M${-w / 2} 0 H${w / 2} V${h - 14} l${-w / 8} 14 l${-w / 8} -14 l${-w / 8} 14 l${-w / 8} -14 l${-w / 8} 14 l${-w / 8} -14 l${-w / 8} 14 l${-w / 8} -14 Z" fill="${c}" opacity=".95" mask="url(#cut)"/>
          </g>`;
        }
        return out;
      };
      let bulbs = '';
      const bulbRow = (y0, sag, n, off) => {
        let s = `<path d="M-20 ${y0} Q960 ${y0 + sag * 2} 1940 ${y0}" stroke="#1B1033" stroke-width="3" fill="none"/>`;
        for (let i = 0; i < n; i++) {
          const u = (i + 0.5) / n;
          const x = -20 + u * 1960;
          const y = y0 + sag * 4 * u * (1 - u) * 0.5 * 2 + 10;
          const k = (i + off) % 4;
          const c = ['#FFD27A', '#FFB0D6', '#9CF0FF', '#FFE9A8'][k];
          s += `<circle class="w-glow" data-p="${(i * 1.3 + off).toFixed(2)}" cx="${x}" cy="${y}" r="42" fill="url(#bulb${k})" opacity=".9"/>
                <circle cx="${x}" cy="${y}" r="9" fill="${c}"/><circle cx="${x - 3}" cy="${y - 3}" r="3" fill="#fff" opacity=".8"/>`;
        }
        return s;
      };
      bulbs = bulbRow(150, 60, 26, 0);
      let windows = '';
      const roofs = [[0, 860, 220], [210, 820, 180], [380, 880, 160], [1360, 840, 200], [1550, 800, 170], [1710, 860, 230]];
      roofs.forEach(([x, y, w]) => {
        for (let k = 0; k < 3; k++) {
          const wx = x + 30 + k * (w / 3.2);
          windows += `<rect class="w-win" data-p="${(x * 0.01 + k).toFixed(2)}" x="${wx}" y="${y + 40}" width="${w / 7}" height="${w / 5}" rx="${w / 14}" fill="#FFC86B"/>`;
        }
      });
      return `
<svg viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
<defs>
  <linearGradient id="nightG" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#1E1550"/><stop offset=".45" stop-color="#3B1F6E"/><stop offset=".8" stop-color="#6A2A70"/><stop offset="1" stop-color="#933B66"/>
  </linearGradient>
  <radialGradient id="moonG"><stop offset="0" stop-color="#FFF4D6"/><stop offset=".15" stop-color="#FFE8B8" stop-opacity=".55"/><stop offset="1" stop-color="#FFB8E0" stop-opacity="0"/></radialGradient>
  ${['#FFD27A', '#FFB0D6', '#9CF0FF', '#FFE9A8'].map((c, k) => `<radialGradient id="bulb${k}"><stop offset="0" stop-color="${c}" stop-opacity=".75"/><stop offset=".3" stop-color="${c}" stop-opacity=".25"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`).join('')}
  <radialGradient id="bokehG"><stop offset="0" stop-color="#FFB3E6" stop-opacity=".35"/><stop offset="1" stop-color="#FFB3E6" stop-opacity="0"/></radialGradient>
  <mask id="cut" maskContentUnits="userSpaceOnUse">
    <rect x="-80" y="-10" width="160" height="200" fill="#fff"/>
    <g fill="#000"><circle cx="0" cy="40" r="12"/><path d="M-30 70 l10 -10 l10 10 l-10 10z"/><path d="M10 70 l10 -10 l10 10 l-10 10z"/><circle cx="-26" cy="30" r="5"/><circle cx="26" cy="30" r="5"/><path d="M-14 96 q14 -16 28 0 q-14 10 -28 0z"/></g>
  </mask>
  <linearGradient id="floorG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4A2266"/><stop offset="1" stop-color="#2A1240"/></linearGradient>
</defs>
<rect width="1920" height="1080" fill="url(#nightG)"/>
${stars}
<circle cx="1660" cy="250" r="300" fill="url(#moonG)"/>
<circle cx="1660" cy="250" r="56" fill="#FFF3D4"/>
<circle cx="1640" cy="238" r="12" fill="#F2DFB8" opacity=".6"/><circle cx="1680" cy="268" r="8" fill="#F2DFB8" opacity=".6"/>
<circle cx="260" cy="520" r="160" fill="url(#bokehG)"/><circle cx="1500" cy="600" r="200" fill="url(#bokehG)"/><circle cx="900" cy="460" r="120" fill="url(#bokehG)"/>
<path d="M0 860 h220 v-40 h-10 l100 -60 l100 60 h-10 v40 h80 l0 -60 l40 -40 l40 40 v60 h40 V1080 H0Z" fill="#26103F"/>
<path d="M1360 840 h200 v-40 l85 -55 l85 55 v40 h50 v-70 l60 -50 l60 50 v130 H1920 V1080 H1360Z" fill="#26103F"/>
${windows}
<path d="M0 940 C 400 910 1500 910 1920 940 L1920 1080 L0 1080Z" fill="url(#floorG)"/>
<g opacity=".25" stroke="#C59CFF" stroke-width="2">${Array.from({ length: 13 }, (_, i) => `<path d="M${960 + (i - 6) * 70} 930 L${960 + (i - 6) * 260} 1080"/>`).join('')}</g>
${flagRow(-6, 46, 16, 92, 118, 0)}
${bulbs}
</svg>`;
    },
    animate(root, t) {
      root.querySelectorAll('.w-flag').forEach((f) => {
        const p = +f.dataset.p;
        const a = Math.sin(t * 1.6 + p) * 5;
        f.setAttribute('transform', `translate(${f.dataset.x} ${f.dataset.y}) rotate(${a.toFixed(2)})`);
      });
      root.querySelectorAll('.w-glow').forEach((g) => {
        const p = +g.dataset.p;
        g.setAttribute('opacity', (0.6 + 0.4 * (0.5 + 0.5 * Math.sin(t * 2.2 + p))).toFixed(3));
      });
      root.querySelectorAll('.w-star').forEach((s) => {
        const p = +s.dataset.p;
        s.setAttribute('opacity', (0.35 + 0.65 * (0.5 + 0.5 * Math.sin(t * 1.7 + p * 3))).toFixed(3));
      });
      root.querySelectorAll('.w-win').forEach((w) => {
        const p = +w.dataset.p;
        w.setAttribute('opacity', (0.7 + 0.3 * Math.sin(t * 0.9 + p * 2)).toFixed(3));
      });
    },
    particles: { kind: 'firefly', count: 34, colors: ['#FFE38A', '#FFB0E0', '#9CF0FF'] },
  },

  /* ------------------------------------------------------------------ clay */
  clay: {
    mascot: 'alpaca',
    build() {
      const shapes = [
        ['sphere', 180, 240, 70, '#FFB199'], ['ring', 1700, 210, 64, '#B9A6FF'], ['pill', 1500, 560, 54, '#8EE3C8'],
        ['star', 980, 150, 46, '#FFE08A'], ['sphere', 1820, 700, 40, '#9FD5FF'], ['ring', 620, 160, 36, '#FFB199'],
        ['sphere', 1180, 900, 30, '#B9A6FF'], ['star', 90, 640, 34, '#FFB0D0'], ['pill', 760, 960, 40, '#FFE08A'],
      ];
      let out = '';
      shapes.forEach(([k, x, y, s, c], i) => {
        let inner = '';
        if (k === 'sphere') inner = `<circle r="${s}" fill="url(#clay${i})"/><ellipse cx="${-s * 0.35}" cy="${-s * 0.4}" rx="${s * 0.28}" ry="${s * 0.16}" fill="#fff" opacity=".7" transform="rotate(-30 ${-s * 0.35} ${-s * 0.4})"/>`;
        if (k === 'ring') inner = `<circle r="${s}" fill="none" stroke="url(#clay${i})" stroke-width="${s * 0.55}"/><path d="M${-s * 0.8} ${-s * 0.55} A${s} ${s} 0 0 1 ${s * 0.1} ${-s * 1.05}" stroke="#fff" stroke-opacity=".7" stroke-width="${s * 0.12}" fill="none" stroke-linecap="round"/>`;
        if (k === 'pill') inner = `<rect x="${-s * 1.6}" y="${-s * 0.55}" width="${s * 3.2}" height="${s * 1.1}" rx="${s * 0.55}" fill="url(#clay${i})" transform="rotate(-28)"/><rect x="${-s * 1.2}" y="${-s * 0.42}" width="${s * 1.4}" height="${s * 0.2}" rx="${s * 0.1}" fill="#fff" opacity=".65" transform="rotate(-28)"/>`;
        if (k === 'star') {
          let d = '';
          for (let j = 0; j < 10; j++) { const a = -Math.PI / 2 + j * Math.PI / 5; const rr = j % 2 ? s * 0.5 : s; d += `${j ? 'L' : 'M'}${(Math.cos(a) * rr).toFixed(1)} ${(Math.sin(a) * rr).toFixed(1)} `; }
          inner = `<path d="${d}Z" fill="url(#clay${i})" stroke="url(#clay${i})" stroke-width="${s * 0.25}" stroke-linejoin="round"/><circle cx="${-s * 0.2}" cy="${-s * 0.38}" r="${s * 0.12}" fill="#fff" opacity=".7"/>`;
        }
        out += `<radialGradient id="clay${i}" cx=".32" cy=".28" r=".9"><stop offset="0" stop-color="#FFFFFF" stop-opacity=".9"/><stop offset=".25" stop-color="${c}"/><stop offset="1" stop-color="${c}" stop-opacity="1"/></radialGradient>
          <g class="w-float" data-x="${x}" data-y="${y}" data-p="${i * 0.9}"><g filter="url(#claySh)">${inner}</g></g>`;
      });
      return `
<svg viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
<defs>
  <linearGradient id="pastelG" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#FFE3F0"/><stop offset=".5" stop-color="#ECE4FF"/><stop offset="1" stop-color="#D8F6EC"/>
  </linearGradient>
  <radialGradient id="glowA"><stop offset="0" stop-color="#FFFFFF" stop-opacity=".85"/><stop offset="1" stop-color="#FFFFFF" stop-opacity="0"/></radialGradient>
  <filter id="claySh" x="-50%" y="-50%" width="200%" height="200%"><feDropShadow dx="10" dy="18" stdDeviation="14" flood-color="#7A5FB0" flood-opacity=".22"/></filter>
  <linearGradient id="pedTop" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#F1E8FF"/></linearGradient>
  <linearGradient id="pedSide" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#E3D6FF"/><stop offset=".5" stop-color="#F4EEFF"/><stop offset="1" stop-color="#D4C4FA"/></linearGradient>
</defs>
<rect width="1920" height="1080" fill="url(#pastelG)"/>
<circle cx="420" cy="760" r="520" fill="url(#glowA)"/>
<circle cx="1500" cy="380" r="440" fill="url(#glowA)" opacity=".7"/>
${out}
</svg>`;
    },
    animate(root, t) {
      root.querySelectorAll('.w-float').forEach((g) => {
        const p = +g.dataset.p;
        const y = +g.dataset.y + Math.sin(t * 0.9 + p) * 16;
        const x = +g.dataset.x + Math.cos(t * 0.6 + p) * 8;
        g.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(Math.sin(t * 0.5 + p) * 10).toFixed(2)})`);
      });
    },
    particles: { kind: 'sparkle', count: 26, colors: ['#FFFFFF', '#FFD9EC', '#D9CCFF'] },
  },
};
