(() => {
  'use strict';

  const T = window.__TIMELINE__;
  if (!T) { console.warn('scene.js: no timeline injected'); return; }

  const $ = (id) => document.getElementById(id);
  const clamp01 = (v) => Math.max(0, Math.min(1, v));
  const seg = (t, a, b) => clamp01((t - a) / Math.max(b - a, 1e-6));
  const lerp = (a, b, u) => a + (b - a) * u;
  const easeOutCubic = (x) => 1 - Math.pow(1 - x, 3);
  const easeInOut = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
  const easeOutBack = (x) => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); };
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const fmtTime = (s) => { s = Math.max(0, s); return `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`; };
  const tf = (el, x, y, s, r) => { el.style.transform = `translate(${(x || 0).toFixed(1)}px, ${(y || 0).toFixed(1)}px) scale(${(s == null ? 1 : s).toFixed(4)}) rotate(${(r || 0).toFixed(2)}deg)`; };
  const op = (el, o) => { el.style.opacity = String(Math.max(0, Math.min(1, o)).toFixed(3)); };
  const pop = (u) => (u > 0 ? easeOutBack(u) : 0.001);
  const hexToRgb = (hex) => { const h = hex.replace('#', ''); return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)); };
  const shade = (hex, k) => `rgb(${hexToRgb(hex).map((c) => Math.max(0, Math.min(255, Math.round(c * (1 + k))))).join(',')})`;

  /* ---------------------------------------------------------------- theme */

  const params = new URLSearchParams(location.search);
  const THEME = params.get('theme') || window.__THEME__ || T.theme || 'meadow';
  const W = WORLDS[THEME] || WORLDS.meadow;
  const MASCOT = params.get('mascot') || window.__MASCOT__ || T.mascot_kind || W.mascot;
  const stage = $('stage');
  stage.dataset.theme = THEME;
  stage.dataset.tone = W.tone || 'light';
  const DARK = W.tone === 'dark';
  $('world').innerHTML = W.build();

  const PALETTE_KEY = THEME === 'clay' ? 'clay' : DARK ? 'fiesta' : 'meadow';
  const LETTER_COLORS = {
    meadow: ['#FF6B8B', '#FF9F1C', '#FFC21A', '#4CC35E', '#22B8D6', '#4F86FF', '#9466FF', '#F25FC8'],
    fiesta: ['#FF5FA8', '#FFC93C', '#3ED6C1', '#8C7BFF', '#FF7A3C', '#5BC8FF', '#FF5FA8', '#FFC93C'],
    clay: ['#FF8FA3', '#FFAE70', '#F7C948', '#6FD4A8', '#6CC2F5', '#9C8CFF', '#D98CF5', '#FF8FC4'],
  }[PALETTE_KEY];
  const CONFETTI = {
    meadow: ['#FF6B8B', '#FFC21A', '#4CC35E', '#22B8D6', '#9466FF', '#FFFFFF', '#FF9F1C'],
    fiesta: ['#FF5FA8', '#FFC93C', '#3ED6C1', '#8C7BFF', '#FF7A3C', '#FFFFFF'],
    clay: ['#FF8FA3', '#FFAE70', '#F7C948', '#6FD4A8', '#6CC2F5', '#9C8CFF', '#FFFFFF'],
  }[PALETTE_KEY];

  /* --------------------------------------------------------------- static */

  document.querySelectorAll('[data-icon]').forEach((el) => { el.innerHTML = makeIcon(el.dataset.icon); });

  const G = W.ground || {};
  const GSVG = (inner) => `<svg viewBox="0 0 400 460" style="position:absolute;left:0;top:0;width:400px;height:460px;overflow:visible">${inner}</svg>`;
  const GROUND = {
    rug: () => GSVG(`<ellipse cx="200" cy="446" rx="196" ry="44" fill="#2A1240" opacity=".35"/>
      ${(G.colors || ['#FF5FA8', '#FFC93C', '#3ED6C1', '#8C7BFF']).map((c, i) => `<ellipse cx="200" cy="440" rx="${190 - i * 32}" ry="${40 - i * 7.5}" fill="${c}"/>`).join('')}
      <ellipse cx="200" cy="440" rx="190" ry="40" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="3" stroke-dasharray="6 10"/>`),
    cloud: () => GSVG(`<g fill="#F1EAFF"><ellipse cx="200" cy="452" rx="200" ry="40"/><circle cx="70" cy="432" r="46"/><circle cx="150" cy="418" r="56"/><circle cx="250" cy="420" r="58"/><circle cx="330" cy="436" r="44"/></g>
      <g fill="#FFFFFF"><circle cx="140" cy="410" r="30"/><circle cx="240" cy="408" r="34"/></g><ellipse cx="200" cy="476" rx="190" ry="18" fill="#C9B8FF" opacity=".6"/>`),
    pedestal: () => `<svg viewBox="0 0 400 460" style="position:absolute;left:0;top:0;width:400px;height:460px;overflow:visible">
      <defs><linearGradient id="pedSideH" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#DCCBFF"/><stop offset=".45" stop-color="#F6F0FF"/><stop offset="1" stop-color="#CDB9FA"/></linearGradient>
      <linearGradient id="pedTopH" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#EFE6FF"/></linearGradient>
      <radialGradient id="pedShH"><stop offset="0" stop-color="#6A4FA8" stop-opacity=".28"/><stop offset="1" stop-color="#6A4FA8" stop-opacity="0"/></radialGradient></defs>
      <ellipse cx="216" cy="530" rx="260" ry="50" fill="url(#pedShH)"/>
      <path d="M-10 444 v64 a210 50 0 0 0 420 0 v-64z" fill="url(#pedSideH)"/>
      <ellipse cx="200" cy="444" rx="210" ry="50" fill="url(#pedTopH)"/>
      <ellipse cx="200" cy="444" rx="176" ry="38" fill="none" stroke="#E2D4FF" stroke-width="5"/></svg>`,
  }[G.kind];
  const GROUND_HTML = GROUND ? GROUND() : '';

  const BUDDY_KIND = (() => { const b = params.get('buddy') || W.buddy || 'bunny'; return b === MASCOT ? (MASCOT === 'bunny' ? 'cat' : 'bunny') : b; })();
  const mkActor = (id, kind) => {
    const el = $(id);
    el.innerHTML = GROUND_HTML + '<div class="mascot-box" style="position:absolute;left:0;top:0"></div>';
    const box = el.querySelector('.mascot-box');
    mountMascot(box, kind);
    return { el, box };
  };
  const hero = $('hero');
  const actM = mkActor('hero', MASCOT);
  const actB = mkActor('buddy', BUDDY_KIND);
  const brandFace = $('brandFace');
  mountMascot(brandFace, MASCOT);

  $('brandTop').textContent = T.brand_top;
  $('brandBottom').textContent = T.brand_bottom;
  $('ribbonText').textContent = T.brand_bottom;
  $('footHandle').textContent = T.handle;
  $('ctaHandle').textContent = T.handle;
  $('natLabelText').textContent = T.language.native_label;
  const LANG = T.language;
  if (LANG.flag) { $('natFlag').src = `flags/${LANG.flag}.png`; $('natFlag').onerror = () => { $('natFlag').style.display = 'none'; }; } else $('natFlag').style.display = 'none';
  $('introEyebrow').textContent = `DAILY ${LANG.name.toUpperCase()} LESSON`;
  $('outroTitle').textContent = LANG.encouragement || 'You did it!';
  $('outroSub').textContent = LANG.encouragement ? 'You did it! See you tomorrow.' : 'See you tomorrow.';
  $('sayLabel').textContent = T.language.translit_label;
  $('introTag').innerHTML = `Learn ${esc(T.language.name)}, <b>one cozy chapter at a time</b>`;
  $('logo').innerHTML = T.brand_top.split('').map((c, i) => `<span style="color:${LETTER_COLORS[i % LETTER_COLORS.length]}">${esc(c)}</span>`).join('');
  const letters = Array.from($('logo').children);

  $('introChips').innerHTML = T.chapters.map((ch) => `
    <div class="chip"><span class="chip-ico" style="background:${ch.accent}">${makeIcon(ch.icon)}</span>${esc(ch.english)}</div>`).join('');
  $('introStats').innerHTML = `<span class="stat"><b>${T.phrases.length}</b> phrases</span><span class="stat">·</span>
    <span class="stat"><b>${T.chapters.length}</b> chapters</span><span class="stat">·</span><span class="stat"><b>${T.minutes.toFixed(0)}</b> min</span>`;

  const trail = $('trail');
  trail.insertAdjacentHTML('beforeend', T.chapters.map((ch, i) => `
    <div class="node" data-i="${i}" style="--node-c:${ch.accent}"><span class="nico">${makeIcon(ch.icon)}</span></div>`).join(''));
  const nodes = Array.from(trail.querySelectorAll('.node'));

  $('outroStats').innerHTML = [
    ['book', '#FF6B8B', T.phrases.length, 'PHRASES'],
    ['star', '#FFB21A', T.chapters.length, 'CHAPTERS'],
    ['clock', '#4F86FF', T.minutes.toFixed(0), 'MINUTES'],
  ].map(([ic, c, v, l]) => `<div class="ostat"><span class="ostat-ico" style="background:${c}">${makeIcon(ic)}</span><div><b>${v}</b><span>${l}</span></div></div>`).join('');
  $('outroRecap').innerHTML = T.chapters.map((ch) => `
    <div class="chip"><span class="chip-ico" style="background:${ch.accent}">${makeIcon(ch.icon)}</span>${esc(ch.english)}</div>`).join('');
  $('outroEyebrow').textContent = 'LESSON COMPLETE';

  /* ------------------------------------------------------------- accents */

  let accentFor = null;
  function applyAccent(ch) {
    if (!ch || accentFor === ch.index) return;
    accentFor = ch.index;
    stage.style.setProperty('--accent', ch.accent);
    stage.style.setProperty('--accent-deep', shade(ch.accent, -0.25));
    stage.style.setProperty('--accent-soft', ch.ambient);
  }

  /* ------------------------------------------------------------ particles */

  const fx = $('fx').getContext('2d');
  const P = W.particles;
  const parts = (() => {
    const r = rng(2026);
    return Array.from({ length: P.count }, () => ({
      x: r() * 1920, y: r() * 1080, s: 0.6 + r() * 0.9, sp: 0.5 + r() * 0.8, ph: r() * 6.28, c: P.colors[Math.floor(r() * P.colors.length)],
    }));
  })();
  function drawParticles(t) {
    fx.clearRect(0, 0, 1920, 1080);
    for (const p of parts) {
      fx.save();
      if (P.kind === 'petal') {
        const y = ((p.y + t * 38 * p.sp) % 1200 + 1200) % 1200 - 60;
        const x = ((p.x + t * 24 * p.sp + Math.sin(t * 0.9 + p.ph) * 60) % 2040 + 2040) % 2040 - 60;
        fx.translate(x, y); fx.rotate(t * 1.4 * p.sp + p.ph); fx.scale(1, 0.55 + 0.45 * Math.sin(t * 2 + p.ph));
        fx.globalAlpha = 0.85; fx.fillStyle = p.c;
        fx.beginPath(); fx.ellipse(0, 0, 9 * p.s, 5.5 * p.s, 0, 0, 7); fx.fill();
      } else if (P.kind === 'firefly') {
        const x = p.x + Math.sin(t * 0.35 * p.sp + p.ph) * 70;
        const y = 380 + (p.y % 640) + Math.cos(t * 0.42 * p.sp + p.ph) * 50;
        const a = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(t * 2.4 * p.sp + p.ph * 3));
        const g = fx.createRadialGradient(x, y, 0, x, y, 22 * p.s);
        g.addColorStop(0, p.c); g.addColorStop(1, 'rgba(255,255,255,0)');
        fx.globalAlpha = a; fx.fillStyle = g; fx.fillRect(x - 24 * p.s, y - 24 * p.s, 48 * p.s, 48 * p.s);
        fx.fillStyle = '#fff'; fx.beginPath(); fx.arc(x, y, 2.4 * p.s, 0, 7); fx.fill();
      } else if (P.kind === 'snow') {
        const y = ((p.y + t * 50 * p.sp) % 1140 + 1140) % 1140 - 30;
        const x = ((p.x + Math.sin(t * 0.8 + p.ph) * 40 + t * 10) % 1980 + 1980) % 1980 - 30;
        const g = fx.createRadialGradient(x, y, 0, x, y, 7 * p.s);
        g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(1, 'rgba(255,255,255,0)');
        fx.globalAlpha = 0.95; fx.fillStyle = g; fx.beginPath(); fx.arc(x, y, 7 * p.s, 0, 7); fx.fill();
      } else if (P.kind === 'bubble') {
        const y = 1100 - ((p.y + t * 70 * p.sp) % 1160);
        const x = p.x + Math.sin(t * 1.5 + p.ph) * 18;
        const r = (5 + 9 * p.s);
        fx.globalAlpha = 0.6; fx.strokeStyle = 'rgba(220,250,255,.9)'; fx.lineWidth = 2.5;
        fx.beginPath(); fx.arc(x, y, r, 0, 7); fx.stroke();
        fx.fillStyle = 'rgba(255,255,255,.85)'; fx.beginPath(); fx.arc(x - r * 0.35, y - r * 0.35, r * 0.25, 0, 7); fx.fill();
      } else if (P.kind === 'leaf') {
        const y = ((p.y + t * 46 * p.sp) % 1200 + 1200) % 1200 - 60;
        const x = ((p.x - t * 30 * p.sp + Math.sin(t * 1.1 + p.ph) * 80) % 2040 + 2040) % 2040 - 60;
        fx.translate(x, y); fx.rotate(t * 1.8 * p.sp + p.ph); fx.scale(1, 0.4 + 0.6 * Math.abs(Math.sin(t * 2.2 + p.ph)));
        fx.globalAlpha = 0.95; fx.fillStyle = p.c; const s = 13 * p.s;
        fx.beginPath(); fx.moveTo(0, -s); fx.quadraticCurveTo(s * 0.9, 0, 0, s); fx.quadraticCurveTo(-s * 0.9, 0, 0, -s); fx.fill();
        fx.strokeStyle = 'rgba(0,0,0,.18)'; fx.lineWidth = 1.5; fx.beginPath(); fx.moveTo(0, -s); fx.lineTo(0, s); fx.stroke();
      } else {
        const y = ((p.y - t * 14 * p.sp) % 1140 + 1140) % 1140 - 30;
        const x = p.x + Math.sin(t * 0.5 + p.ph) * 20;
        const k = Math.pow(0.5 + 0.5 * Math.sin(t * 2.2 * p.sp + p.ph), 2);
        const r = (6 + 10 * k) * p.s;
        fx.translate(x, y); fx.globalAlpha = 0.3 + 0.7 * k; fx.fillStyle = p.c;
        fx.beginPath(); fx.moveTo(0, -r); fx.quadraticCurveTo(0, 0, r, 0); fx.quadraticCurveTo(0, 0, 0, r); fx.quadraticCurveTo(0, 0, -r, 0); fx.quadraticCurveTo(0, 0, 0, -r); fx.fill();
      }
      fx.restore();
    }
  }

  const top = $('fxTop').getContext('2d');
  const bursts = (T.fx || []).map((b, bi) => {
    const r = rng(1000 + bi * 97);
    const n = Math.round((b.count || 34) * (b.power || 1));
    return {
      t: b.t, x: b.x, y: b.y,
      parts: Array.from({ length: n }, () => {
        const ang = -Math.PI / 2 + (r() - 0.5) * 2.4;
        const spd = 380 + r() * 900;
        return { vx: Math.cos(ang) * spd + (r() - 0.5) * 180, vy: Math.sin(ang) * spd, w: 10 + r() * 14, h: 7 + r() * 10, rot: r() * 6.28, vr: (r() - 0.5) * 14,
          life: 1.1 + r() * 1.2, c: CONFETTI[Math.floor(r() * CONFETTI.length)], kind: r() > 0.66 ? 'heart' : r() > 0.4 ? 'round' : 'rect' };
      }),
    };
  });
  const extraBursts = [];
  function drawConfetti(t) {
    top.clearRect(0, 0, 1920, 1080);
    for (const b of bursts.concat(extraBursts)) {
      const dt = t - b.t;
      if (dt < 0 || dt > 2.6) continue;
      for (const p of b.parts) {
        if (dt > p.life) continue;
        const x = b.x + p.vx * dt;
        const y = b.y + p.vy * dt + 750 * dt * dt;
        if (y > 1150) continue;
        top.save();
        top.globalAlpha = 1 - clamp01((dt - p.life * 0.5) / (p.life * 0.5));
        top.translate(x, y); top.rotate(p.rot + p.vr * dt); top.fillStyle = p.c;
        if (p.kind === 'heart') {
          const s = p.w * 0.06;
          top.scale(s, s); top.beginPath(); top.moveTo(0, 6); top.bezierCurveTo(-14, -4, -8, -16, 0, -8); top.bezierCurveTo(8, -16, 14, -4, 0, 6); top.fill();
        } else if (p.kind === 'round') { top.beginPath(); top.arc(0, 0, p.w * 0.4, 0, 7); top.fill(); }
        else top.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        top.restore();
      }
    }
  }
  // small heart pops when a phrase is completed
  T.phrases.forEach((p, i) => {
    const r = rng(5000 + i);
    extraBursts.push({ t: p.vi_repeat_end + 0.05, x: 330, y: 560, parts: Array.from({ length: 14 }, () => {
      const ang = -Math.PI / 2 + (r() - 0.5) * 1.8; const spd = 260 + r() * 420;
      return { vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd, w: 14 + r() * 10, h: 10, rot: (r() - 0.5) * 0.6, vr: (r() - 0.5) * 3, life: 0.9 + r() * 0.6,
        c: CONFETTI[Math.floor(r() * CONFETTI.length)], kind: r() > 0.4 ? 'heart' : 'round' };
    }) });
  });

  /* ------------------------------------------------------------- segments */

  const SEGS = [{ type: 'intro', start: 0, end: T.intro.end }];
  T.chapters.forEach((ch) => {
    SEGS.push({ type: 'chapter', start: ch.intro_start, end: ch.intro_end, ch });
    SEGS.push({ type: 'phrase', start: ch.phrase_start, end: ch.phrase_end, ch });
  });
  SEGS.push({ type: 'outro', start: T.outro.start, end: T.outro.end });
  const segAt = (t) => { for (let i = SEGS.length - 1; i >= 0; i--) if (t >= SEGS[i].start) return i; return 0; };

  const POSE_M = {
    intro: { cx: 1640, by: 940, s: 1.24 },
    chapter: { cx: 410, by: 978, s: 1.02 },
    phrase: { cx: 410, by: 978, s: 1.02 },
    outro: { cx: 1640, by: 940, s: 1.2 },
  };
  const POSE_B = {
    intro: { cx: 1350, by: 912, s: 0.9 },
    chapter: { cx: 160, by: 940, s: 0.78 },
    phrase: { cx: 160, by: 940, s: 0.78 },
    outro: { cx: 1370, by: 912, s: 0.9 },
  };

  function actorPlace(t, POSE, delay) {
    const i = segAt(t);
    const cur = POSE[SEGS[i].type];
    const prev = i > 0 ? POSE[SEGS[i - 1].type] : cur;
    const t0 = SEGS[i].start + (delay || 0);
    const u = seg(t, t0, t0 + 0.9);
    const moving = prev !== cur && (prev.cx !== cur.cx || prev.by !== cur.by);
    let { cx, by, s } = cur;
    let jump = 0;
    let squash = 0;
    if (moving && u < 1) {
      const e = easeInOut(u);
      cx = lerp(prev.cx, cur.cx, e); by = lerp(prev.by, cur.by, e); s = lerp(prev.s, cur.s, e);
      jump = Math.sin(Math.PI * u) * 220;
    }
    const land = t - (t0 + (moving ? 0.9 : 0));
    if (moving && land >= 0 && land < 0.3) squash = Math.sin((land / 0.3) * Math.PI) * 0.7;
    return { cx, by, s, jump, squash, seg: SEGS[i], segIndex: i };
  }

  /* ---------------------------------------------------------------- text */

  const fitEn = (text) => {
    const el = $('enText');
    let size = text.length <= 26 ? 60 : text.length <= 44 ? 54 : text.length <= 64 ? 48 : 42;
    el.style.fontSize = size + 'px';
    while (size > 28 && (el.offsetHeight > size * 1.15 * 2.2 || el.scrollWidth > el.clientWidth + 1)) { size -= 2; el.style.fontSize = size + 'px'; }
  };

  function sayHtml(text) {
    return String(text).split(/\s+/).filter(Boolean).map((w) => {
      let h = esc(w).replace(/-/g, '\u0001');
      h = h.replace(/(\p{Lu}{2,})/gu, '<span class="st">$1</span>');
      return h.replace(/\u0001/g, '<span class="sy">·</span>');
    }).join(' ');
  }

  function fitSay() {
    const tx = $('sayText');
    let size = 36;
    tx.style.fontSize = size + 'px';
    while (size > 22 && (tx.offsetHeight > size * 1.25 * 2.15 || tx.scrollWidth > tx.clientWidth + 1)) { size -= 2; tx.style.fontSize = size + 'px'; }
  }

  /* Native text units: words, or for scripts without spaces (char_tiles) word-like groups of grapheme clusters.
     For char_tiles, word timings are per cluster, so each unit keeps its cluster range. */
  const GRAPH = (typeof Intl !== 'undefined' && Intl.Segmenter) ? new Intl.Segmenter(LANG.code || undefined, { granularity: 'grapheme' }) : null;
  let WORDSEG = null;
  try { WORDSEG = new Intl.Segmenter(LANG.code || undefined, { granularity: 'word' }); } catch (e) { WORDSEG = null; }
  const clusters = (text) => { const c = String(text).replace(/\s+/g, ''); return GRAPH ? Array.from(GRAPH.segment(c), (x) => x.segment) : Array.from(c); };
  const KANA_RE = /^[\p{Script=Hiragana}\p{Script=Katakana}ー]$/u;
  function wordUnits(text) {
    const plain = String(text);
    if (!LANG.char_tiles) {
      // Scripts written without spaces (Thai, Lao, Khmer, Burmese): one timed "word" can be a whole clause.
      // Split it visually into dictionary words and share the word's time between them by length.
      const NOSPACE = /[\u0E00-\u0EFF\u1000-\u109F\u1780-\u17FF]/;
      const out = [];
      plain.split(/\s+/).filter(Boolean).forEach((w, i) => {
        if (!WORDSEG || !NOSPACE.test(w) || clusters(w).length < 7) { out.push({ text: w, start: i, end: i + 1 }); return; }
        const parts = [];
        for (const part of WORDSEG.segment(w)) {
          if (!part.segment.trim()) continue;
          if (parts.length && part.isWordLike === false) parts[parts.length - 1] += part.segment; else parts.push(part.segment);
        }
        const total = parts.reduce((a, x) => a + clusters(x).length, 0) || 1;
        let acc = 0;
        parts.forEach((x) => { const n = clusters(x).length; out.push({ text: x, start: i, end: i + 1, fa: acc / total, fb: (acc + n) / total }); acc += n; });
      });
      return out;
    }
    if (!WORDSEG) { const n = clusters(plain).length; return [{ text: plain.replace(/\s+/g, ''), start: 0, end: n }]; }
    const units = []; let cursor = 0;
    for (const part of WORDSEG.segment(plain)) {
      const sg = part.segment;
      if (!sg || !sg.trim()) continue;
      const width = clusters(sg).length;
      if (units.length && part.isWordLike === false) { units[units.length - 1].text += sg; continue; }
      if (units.length && width === 1 && KANA_RE.test(sg)) { units[units.length - 1].text += sg; units[units.length - 1].end += width; }
      else units.push({ text: sg, start: cursor, end: cursor + width });
      cursor += width;
    }
    if (!units.length) units.push({ text: plain.replace(/\s+/g, ''), start: 0, end: clusters(plain).length });
    return units;
  }

  let tiles = [];
  let tileRanges = [];
  function layoutNative(text, startSize) {
    const box = $('natText');
    const units = wordUnits(text);
    box.dir = LANG.rtl ? 'rtl' : 'ltr';
    box.classList.remove('lines');
    box.classList.toggle('tight', !!LANG.char_tiles || units.some((u) => u.fa != null));
    box.innerHTML = units.map((u) => `<span class="tile"><span class="tile-bg"></span><span class="tile-tx">${esc(u.text)}</span></span>`).join('');
    const els = Array.from(box.querySelectorAll('.tile'));
    const avail = box.clientWidth;
    const MIN = 34;
    const widest = (rows) => Math.max(...rows.map((row) => row.reduce((a, e) => a + e.offsetWidth, 0) + 4 * (row.length - 1)));
    const split = (count) => {
      if (count === 1 || els.length < 2) return [els];
      const n = els.length;
      // balanced split into `count` rows that minimises the widest row (greedy on prefix widths)
      const w = els.map((e) => e.offsetWidth + 4);
      const total = w.reduce((a, b) => a + b, 0);
      let best = null; let bw = Infinity;
      const rec = (startIdx, rowsLeft, acc) => {
        if (rowsLeft === 1) { const rows = [...acc, els.slice(startIdx)]; const ww = widest(rows); if (ww < bw) { bw = ww; best = rows; } return; }
        for (let i = startIdx + 1; i <= n - rowsLeft + 1; i++) rec(i, rowsLeft - 1, [...acc, els.slice(startIdx, i)]);
      };
      if (n <= 22) rec(0, Math.min(count, n), []);
      else {
        const target = total / count; const rows = []; let row = []; let acc = 0;
        els.forEach((e, i) => { if (acc + w[i] > target && row.length && rows.length < count - 1) { rows.push(row); row = []; acc = 0; } row.push(e); acc += w[i]; });
        rows.push(row); best = rows;
      }
      return best || [els];
    };
    const build = (rows) => {
      box.innerHTML = '';
      if (rows.length === 1) { box.classList.remove('lines'); rows[0].forEach((e) => box.appendChild(e)); return; }
      box.classList.add('lines');
      rows.forEach((row) => { const line = document.createElement('div'); line.className = 'tile-line'; row.forEach((e) => line.appendChild(e)); box.appendChild(line); });
    };
    let done = false;
    for (const count of [1, 2, 3, 4]) {
      if (els.length < count) break;
      let size = startSize;
      box.style.fontSize = size + 'px';
      const w0 = widest(split(count));
      if (w0 > avail) size = Math.max(MIN, Math.floor(startSize * (avail / w0)));
      if (count === 1 && size < startSize * 0.8 && els.length > 1) continue;
      while (size >= MIN) {
        box.style.fontSize = size + 'px';
        const rows = split(count);
        if (widest(rows) <= avail + 0.5) { build(rows); done = true; break; }
        size -= 2;
      }
      if (done) break;
    }
    if (!done) {
      // last resort: keep shrinking until the widest row fits (never cut)
      const rows = split(Math.min(4, els.length));
      let size = MIN;
      box.style.fontSize = size + 'px';
      while (size > 18 && widest(rows) > avail + 0.5) { size -= 2; box.style.fontSize = size + 'px'; }
      build(rows);
    }
    tiles = Array.from(box.querySelectorAll('.tile'));
    tileRanges = units.map((u) => ({ start: u.start, end: u.end, fa: u.fa, fb: u.fb }));
  }

  const tileTime = (i, words) => {
    if (!words) return null;
    const r = tileRanges[i];
    if (!r) return null;
    const a = words[r.start]; const b = words[Math.min(r.end, words.length) - 1];
    if (!a || !b) return null;
    if (r.fa != null) { const d = a.t1 - a.t0; return { t0: a.t0 + d * r.fa, t1: a.t0 + d * r.fb }; }
    return { t0: a.t0, t1: b.t1 };
  };

  const flowH = (el) => { const cs = getComputedStyle(el); return el.offsetHeight + parseFloat(cs.marginTop || 0) + parseFloat(cs.marginBottom || 0); };
  let heights = { nat: 0, say: 0, turn: 0 };
  let curPhrase = -1;
  let enWords = [];

  function setPhrase(p) {
    if (curPhrase === p.index) return;
    curPhrase = p.index;
    const ch = T.chapters[p.chapter];
    applyAccent(ch);
    $('enText').innerHTML = p.english.split(/\s+/).map((w) => `<span class="w">${esc(w)}</span>`).join(' ');
    enWords = Array.from($('enText').querySelectorAll('.w'));
    fitEn(p.english);
    $('sayText').innerHTML = sayHtml(p.transliteration || '');
    $('say').style.display = p.transliteration ? 'flex' : 'none';
    if (p.transliteration) fitSay();
    const n = p.native.length;
    let size = n <= 14 ? 124 : n <= 24 ? 110 : n <= 36 ? 96 : n <= 50 ? 84 : n <= 72 ? 72 : 62;
    const stack = $('stack');
    for (let k = 0; k < 12; k++) {
      layoutNative(p.native, size);
      if (stack.scrollHeight <= stack.clientHeight + 1 || size <= 36) break;
      size -= 8;
    }
    heights = { nat: flowH($('natCard')) + 24, say: p.transliteration ? flowH($('say')) + 24 : 0, turn: flowH($('turn')) + 24 };
    $('dots').innerHTML = Array.from({ length: ch.count }, () => '<span class="dot"></span>').join('');
  }

  /* --------------------------------------------------------- word timing */

  function activeIdx(words, t) {
    if (!words) return -1;
    for (let i = words.length - 1; i >= 0; i--) {
      if (t >= words[i].t0) {
        const next = words[i + 1];
        const end = next ? Math.min(words[i].t1 + 0.25, next.t0 + 0.05) : words[i].t1 + 0.3;
        return t <= end ? i : -1;
      }
    }
    return -1;
  }
  const VOICE = T.voice || {};
  function talkAmount(t, lists) {
    for (const words of lists) {
      if (!words) continue;
      for (const w of words) {
        if (t >= w.t0 - 0.03 && t <= w.t1) {
          const local = t - w.t0;
          const edge = Math.min(clamp01((t - w.t0 + 0.03) / 0.06), clamp01((w.t1 - t) / 0.06));
          return edge * (0.3 + 0.7 * Math.abs(Math.sin((Math.PI * local) / 0.17)));
        }
      }
    }
    return 0;
  }
  const eq = (el, t, on) => { Array.from(el.children).forEach((b, i) => { b.style.height = (on ? 6 + 16 * Math.abs(Math.sin(t * 8 + i * 1.3)) : 6).toFixed(1) + 'px'; }); };

  const PRAISE = (LANG.praise || []).filter(Boolean).length ? LANG.praise.filter(Boolean) : [LANG.encouragement || 'Great job!'];
  const EN_PRAISE = ['Great job!', 'Nice one!', 'Perfect!', 'Well done!', 'Awesome!', 'You got it!'];

  /* ---------------------------------------------------------------- intro */

  function renderIntro(t) {
    const exit = seg(t, T.intro.end - 0.6, T.intro.end);
    op($('sceneIntro'), 1 - exit);
    $('sceneIntro').style.transform = `translateY(${(-30 * exit).toFixed(1)}px)`;
    const a = seg(t, 0.2, 0.6);
    tf($('introEyebrow'), 0, (1 - pop(a)) * 30, 1, 0); op($('introEyebrow'), a * 1.6);
    letters.forEach((sp, i) => {
      const u = seg(t, 0.45 + i * 0.07, 0.95 + i * 0.07);
      const wob = u >= 1 ? Math.sin(t * 2.2 + i * 0.8) * 3 : 0;
      tf(sp, 0, (1 - pop(u)) * 120 + (u >= 1 ? Math.sin(t * 2.2 + i * 0.8) * 5 : 0), 0.4 + 0.6 * pop(u), wob + (1 - u) * (i % 2 ? 18 : -18));
      op(sp, u * 2);
    });
    const rb = seg(t, 1.1, 1.5);
    tf($('ribbon'), 0, 0, pop(rb), (1 - rb) * -8 - 2); op($('ribbon'), rb * 2);
    const tg = seg(t, 1.35, 1.75);
    tf($('introTag'), 0, (1 - easeOutCubic(tg)) * 26, 1, 0); op($('introTag'), tg);
    Array.from($('introChips').children).forEach((c, i) => {
      const u = seg(t, 1.7 + i * 0.12, 2.1 + i * 0.12);
      tf(c, 0, (1 - pop(u)) * 30, 0.6 + 0.4 * pop(u), 0); op(c, u * 2);
    });
    const st = seg(t, 2.4, 2.8);
    tf($('introStats'), 0, (1 - easeOutCubic(st)) * 16, 1, 0); op($('introStats'), st);
  }

  /* -------------------------------------------------------------- chapter */

  let chapShown = -1;
  function setChapter(ch) {
    if (chapShown === ch.index) return;
    chapShown = ch.index;
    applyAccent(ch);
    $('chapterNum').textContent = ch.index + 1;
    $('chapterIcon').innerHTML = makeIcon(ch.icon);
    $('chapterEyebrow').textContent = `CHAPTER ${ch.index + 1} OF ${T.chapters.length}`;
    const card = $('chapterCard');
    const title = $('chapterTitle');
    title.textContent = ch.english;
    let fs = ch.english.length > 18 ? 76 : ch.english.length > 12 ? 90 : 104;
    title.style.fontSize = fs + 'px';
    while (fs > 46 && (title.scrollWidth > title.clientWidth + 1 || title.offsetHeight > fs * 1.02 * 2.15)) { fs -= 4; title.style.fontSize = fs + 'px'; }
    const nat = $('chapterNative');
    nat.textContent = ch.native === ch.english ? '' : ch.native;
    let ns = 46; nat.style.fontSize = ns + 'px';
    while (ns > 26 && (nat.scrollWidth > nat.clientWidth + 1 || nat.offsetHeight > ns * 1.2 * 2.15)) { ns -= 2; nat.style.fontSize = ns + 'px'; }
    $('chapterCount').textContent = `${ch.count} PHRASES`;
    const rows = T.phrases.slice(ch.first_phrase, ch.first_phrase + Math.min(3, ch.count));
    const list = $('chapterList');
    const over = () => card.scrollHeight > card.clientHeight + 1;
    const draw = (n, size) => {
      list.innerHTML = rows.slice(0, n).map((p, i) => `
        <div class="prow"><span class="prow-n">${i + 1}</span><span class="prow-t" style="font-size:${size}px">${esc(p.english)}<small dir="auto">${esc(p.native)}</small></span></div>`).join('')
        + (ch.count > n ? `<div class="prow-more">+ ${ch.count - n} MORE PHRASES</div>` : '');
    };
    let n = rows.length;
    let size = 25;
    draw(n, size);
    while (over()) {
      if (size > 18) size -= 1;
      else if (n > 1) { n -= 1; size = 25; }
      else if (fs > 40) { fs -= 4; title.style.fontSize = fs + 'px'; }
      else break;
      draw(n, size);
    }
  }

  function renderChapter(ch, t) {
    const u = t - ch.intro_start;
    const D = ch.intro_end - ch.intro_start;
    const exit = seg(u, D - 0.6, D);
    const c = seg(u, 0.35, 0.95);
    tf($('chapterCard'), (1 - pop(c)) * 900 - exit * 60, 0, 1, (1 - c) * 4);
    op($('chapterCard'), clamp01(c * 2) * (1 - exit));
    const b = seg(u, 0.75, 1.25);
    tf($('chapterBadge'), 0, 0, pop(b), (1 - b) * -90 + Math.sin(u * 1.5) * 2);
    const e = seg(u, 0.9, 1.25);
    tf($('chapterEyebrow'), (1 - easeOutCubic(e)) * 30, 0, 1, 0); op($('chapterEyebrow'), e);
    const ti = seg(u, 1.0, 1.4);
    tf($('chapterTitle'), 0, (1 - easeOutCubic(ti)) * 34, 1, 0); op($('chapterTitle'), ti);
    const na = seg(u, 1.15, 1.5);
    tf($('chapterNative'), 0, (1 - easeOutCubic(na)) * 24, 1, 0); op($('chapterNative'), na);
    const co = seg(u, 1.3, 1.65);
    tf($('chapterCount'), 0, 0, pop(co), 0); op($('chapterCount'), co * 2);
    Array.from($('chapterList').children).forEach((r, i) => {
      const k = seg(u, 1.5 + i * 0.14, 1.9 + i * 0.14);
      tf(r, 0, (1 - pop(k)) * 26, 0.85 + 0.15 * pop(k), 0); op(r, k * 2);
    });
  }

  /* --------------------------------------------------------------- phrase */

  function renderPhrase(p, t) {
    const u = t - p.start;
    const exit = seg(t, p.end - 0.4, p.end);
    const nr = p.nat_reveal;
    const ease = (x) => x * x * (3 - 2 * x);

    const a = seg(u, 0, 0.5);
    tf($('enCard'), (1 - pop(a)) * 120, -exit * 30, 0.92 + 0.08 * pop(a), 0);
    op($('enCard'), a * 2 * (1 - exit));

    const n = seg(t, nr, nr + 0.55);
    tf($('natCard'), 0, (1 - pop(n)) * 90 - exit * 40, 0.85 + 0.15 * pop(n), (1 - n) * -2);
    op($('natCard'), n * 1.8 * (1 - exit));
    tiles.forEach((el, i) => {
      const s = seg(t, nr + 0.06 + i * 0.05, nr + 0.46 + i * 0.05);
      tf(el, 0, (1 - pop(s)) * 34, 0.7 + 0.3 * pop(s), 0); op(el, s * 2);
    });

    const repeating = t >= p.vi_repeat_start - 0.1;
    const words = repeating ? p.vi_words_repeat : p.vi_words;
    const tw = tiles.map((_, i) => tileTime(i, words));
    let ai = -1;
    for (let i = tw.length - 1; i >= 0; i--) {
      const w = tw[i];
      if (w && t >= w.t0) {
        let nx = null; for (let j = i + 1; j < tw.length; j++) if (tw[j]) { nx = tw[j]; break; }
        const end = nx ? Math.min(w.t1 + 0.25, nx.t0 + 0.05) : w.t1 + 0.3;
        ai = t <= end ? i : -1;
        break;
      }
    }
    tiles.forEach((el, i) => {
      const w = tw[i];
      let on = 0; let done = 0;
      if (w) {
        if (i === ai) on = clamp01((t - w.t0 + 0.04) / 0.1);
        done = t > w.t1 ? 1 : 0;
      }
      el.style.setProperty('--on', on.toFixed(3));
      el.style.setProperty('--done', String(done));
      if (on > 0) el.style.transform += ` translateY(${(-6 * on).toFixed(1)}px) scale(${(1 + 0.05 * on).toFixed(3)})`;
    });

    enWords.forEach((el, i) => {
      const w = p.en_words && p.en_words[i];
      el.style.setProperty('--u', w ? clamp01((t - w.t0) / Math.max(0.05, w.t1 - w.t0)).toFixed(3) : '0');
    });

    const enOn = t >= p.en_start - 0.05 && t <= p.en_end + 0.05;
    const viOn = (t >= p.vi_start - 0.05 && t <= p.vi_end + 0.05) || (t >= p.vi_repeat_start - 0.05 && t <= p.vi_repeat_end + 0.05);
    eq($('enEq'), t, enOn); eq($('natEq'), t, viOn);

    const sy = p.transliteration ? seg(t, nr + 0.35, nr + 0.8) : 0;
    tf($('say'), (1 - easeOutCubic(sy)) * -30, -exit * 30, 1, 0); op($('say'), sy * (1 - exit));

    const rs = p.vi_repeat_start - 0.45;
    const rp = seg(t, rs, rs + 0.45);
    const pulse = rp >= 1 ? 1 + 0.02 * Math.sin((t - rs) * 6) : 1;
    tf($('turn'), 0, (1 - pop(rp)) * 30 - exit * 24, pop(rp) * pulse, (1 - rp) * 6); op($('turn'), rp * 2 * (1 - exit));
    const fill = seg(t, p.vi_repeat_start, p.vi_repeat_end);
    $('turnFill').style.strokeDashoffset = (157.08 * (1 - fill)).toFixed(2);

    const hidden = (1 - ease(n)) * heights.nat + (1 - ease(sy)) * heights.say + (1 - ease(rp)) * heights.turn;
    $('stack').style.transform = `translateY(${(hidden * 0.5).toFixed(1)}px)`;

    const ch = T.chapters[p.chapter];
    Array.from($('dots').children).forEach((d, i) => {
      const k = i + 1;
      const done = k < p.number || (k === p.number && t >= p.vi_repeat_end);
      d.classList.toggle('done', done);
      d.classList.toggle('current', k === p.number && !done);
    });
    $('counterText').textContent = `${p.number} / ${ch.count}`;
  }

  /* ---------------------------------------------------------------- outro */

  function renderOutro(t) {
    const o = t - T.outro.start;
    const end = T.outro.end - T.outro.start;
    const exit = seg(o, end - 0.9, end);
    op($('sceneOutro'), 1 - exit);
    const c = seg(o, 0.1, 0.7);
    tf($('outroCard'), (1 - pop(c)) * -700, 0, 1, (1 - c) * -3); op($('outroCard'), c * 2);
    const e = seg(o, 0.5, 0.85);
    op($('outroEyebrow'), e);
    const ti = seg(o, 0.6, 1.0);
    tf($('outroTitle'), 0, 0, pop(ti), 0); op($('outroTitle'), ti * 2);
    const sb = seg(o, 0.8, 1.15);
    op($('outroSub'), sb);
    Array.from($('outroStats').children).forEach((s, i) => {
      const k = seg(o, 1.0 + i * 0.14, 1.4 + i * 0.14); tf(s, 0, (1 - pop(k)) * 30, 0.7 + 0.3 * pop(k), 0); op(s, k * 2);
    });
    Array.from($('outroRecap').children).forEach((s, i) => {
      const k = seg(o, 1.4 + i * 0.08, 1.75 + i * 0.08); tf(s, 0, (1 - pop(k)) * 20, 1, 0); op(s, k * 2);
    });
    const ct = seg(o, 2.0, 2.4);
    const pu = ct >= 1 ? 1 + 0.025 * Math.sin((o - 2.0) * 5) : 1;
    tf($('cta'), 0, (1 - pop(ct)) * 30, pop(ct) * pu, 0); op($('cta'), ct * 2);
  }

  /* ------------------------------------------------------------ hero/HUD */

  /* Two characters: the buddy speaks English, the mascot speaks the target language. */
  function actorStates(t, pm) {
    const sg = pm.seg;
    const m = { phase: 0.3, jump: pm.jump, squash: pm.squash };
    const b = { phase: 1.7 };
    let bm = null; let bb = null;
    if (sg.type === 'intro') {
      const gn = VOICE.intro_native; const we = VOICE.intro_en;
      const g0 = gn ? gn.start : 2.0; const g1 = gn ? gn.end + 0.35 : 4.4;
      const w0 = we ? we.start : 4.5;
      m.wave = seg(t, g0 - 0.1, g0 + 0.3) * (1 - seg(t, g1, g1 + 0.4));
      m.look = -0.6; m.happy = seg(t, g0 - 0.1, g0 + 0.1) * 0.3;
      if (gn) m.talk = talkAmount(t, [gn.words]);
      if (LANG.greeting) bm = { text: LANG.greeting, start: g0 - 0.1, end: Math.min(g1 + 0.6, w0 + 0.4) };
      b.look = 1; b.perk = seg(t, g0, g0 + 0.4);
      b.wave = seg(t, w0, w0 + 0.4) * (1 - seg(t, T.intro.end - 0.8, T.intro.end - 0.4));
      if (we) {
        b.talk = talkAmount(t, [we.words]);
        const k = we.marks.length > 1 && t >= we.marks[1].t0 - 0.05 ? 1 : 0;
        bb = { text: we.parts[k], start: k ? we.marks[1].t0 - 0.05 : w0 - 0.1, end: k ? T.intro.end - 0.3 : we.marks[1] ? we.marks[1].t0 - 0.05 : T.intro.end - 0.3 };
      } else {
        bb = { text: `Let's learn ${LANG.name}!`, start: 4.5, end: T.intro.end - 0.3 };
      }
      const hop = t - (g0 - 1.0); if (hop > 0 && hop < 0.5) m.jump += Math.sin((hop / 0.5) * Math.PI) * 60;
      const hop2 = t - (w0 - 0.1); if (hop2 > 0 && hop2 < 0.45) b.jumpExtra = Math.sin((hop2 / 0.45) * Math.PI) * 50;
    } else if (sg.type === 'chapter') {
      const u = t - sg.start;
      m.look = 1; m.perk = 1; b.look = 1; b.perk = 1;
      if (u > 1.0 && u < 1.45) m.jump += Math.sin(((u - 1.0) / 0.45) * Math.PI) * 70;
      if (u > 1.15 && u < 1.6) b.jumpExtra = Math.sin(((u - 1.15) / 0.45) * Math.PI) * 56;
      m.happy = u > 1.0 && u < 1.6 ? 1 : 0;
      bb = { text: "Let's go!", start: sg.start + 1.2, end: sg.end - 0.5 };
    } else if (sg.type === 'phrase') {
      const p = T.phrases.find((x) => t >= x.start && t < x.end) || T.phrases[sg.ch.first_phrase];
      // buddy asks in English, mascot listens
      b.talk = talkAmount(t, [p.en_words]);
      if (t < p.nat_reveal) {
        b.look = 1; b.tilt = 4; b.perk = 0.6;
        m.look = -1; m.perk = seg(t, p.en_start, p.en_start + 0.3); m.tilt = -7 * m.perk;
      } else {
        m.look = 1; b.look = 1; b.perk = 1; b.tilt = -5;
      }
      m.talk = talkAmount(t, [p.vi_words, p.vi_words_repeat]);
      const rs = p.vi_repeat_start - 0.45;
      if (t >= rs && t < p.vi_repeat_end + 0.1) {
        b.point = seg(t, rs, rs + 0.3); b.look = 0; b.lookY = 1; m.look = 0; m.lookY = 1;
        bb = { text: 'Your turn!', start: rs, end: p.vi_repeat_end };
      }
      if (t >= p.vi_repeat_end + 0.05) {
        const h = t - p.vi_repeat_end - 0.05;
        m.happy = 1; m.look = 0; b.happy = 1; b.look = 0;
        if (h < 0.45) m.jump += Math.sin((h / 0.45) * Math.PI) * 64;
        if (h > 0.12 && h < 0.57) b.jumpExtra = Math.sin(((h - 0.12) / 0.45) * Math.PI) * 50;
        bm = { text: PRAISE[p.index % PRAISE.length], start: p.vi_repeat_end + 0.05, end: p.end - 0.1 };
      }
    } else {
      const o = t - T.outro.start;
      m.happy = 1; m.look = -0.5; b.happy = 1; b.look = 1;
      const k = (o % 0.9) / 0.9;
      if (o > 0.8) m.jump += Math.max(0, Math.sin(k * Math.PI)) * 80;
      const k2 = ((o + 0.45) % 0.9) / 0.9;
      if (o > 1.2) b.jumpExtra = Math.max(0, Math.sin(k2 * Math.PI)) * 60;
      const on = VOICE.outro_native; const oe = VOICE.outro_en;
      const e0 = oe ? oe.start : T.outro.start + 6.6;
      m.wave = seg(o, 1.0, 1.3);
      b.wave = seg(t, e0, e0 + 0.3);
      if (on) m.talk = talkAmount(t, [on.words]);
      bm = { text: LANG.encouragement || 'Great job!', start: T.outro.start + 0.9, end: e0 - 0.2 };
      if (oe) {
        b.talk = talkAmount(t, [oe.words]);
        const k = oe.marks.length > 1 && t >= oe.marks[1].t0 - 0.05 ? 1 : 0;
        bb = { text: oe.parts[k], start: k ? oe.marks[1].t0 - 0.05 : e0 - 0.1, end: k ? T.outro.end - 0.8 : oe.marks[1] ? oe.marks[1].t0 - 0.05 : T.outro.end - 0.8 };
      } else {
        bb = { text: 'See you tomorrow!', start: T.outro.start + 6.6, end: T.outro.end - 0.8 };
      }
    }
    const minX = sg.type === 'intro' ? 1000 : sg.type === 'outro' ? 1240 : 0;
    if (minX) { if (bm) bm.minX = minX; if (bb) bb.minX = minX; }
    return { m, b, bm, bb };
  }

  function placeActor(act, place, st) {
    act.el.style.transform = `translate(${(place.cx - 200).toFixed(1)}px, ${(place.by - 438).toFixed(1)}px) scale(${place.s.toFixed(4)})`;
    poseMascot(act.box, T.__t, st);
  }

  const bubbleCache = new Map();
  function drawBubble(id, textId, bubble, place, st, t) {
    const bub = $(id);
    if (bubble && t >= bubble.start && t < bubble.end) {
      const minX = bubble.minX || 20;
      const key = bubble.text + '|' + minX;
      if (bubbleCache.get(id) !== key) {
        bubbleCache.set(id, key);
        $(textId).textContent = bubble.text;
        // keep clear of the intro copy / outro card; long lines wrap instead of covering them
        bub.style.maxWidth = minX > 20 ? `${1900 - minX}px` : '';
        bub.style.whiteSpace = minX > 20 ? 'normal' : '';
        bub.style.textAlign = minX > 20 ? 'center' : '';
      }
      const k = pop(seg(t, bubble.start, bubble.start + 0.35)) * (1 - seg(t, bubble.end - 0.2, bubble.end));
      const headTop = place.by - (438 - 60 + (st.jump || 0)) * place.s;
      const w = bub.offsetWidth;
      const x = Math.max(minX, Math.min(1900 - w, place.cx - w / 2));
      const tail = place.cx - x;
      bub.style.setProperty('--tail', tail.toFixed(1) + 'px');
      const y = headTop - bub.offsetHeight - 26 + Math.sin(t * 2.4) * 4;
      bub.style.transformOrigin = `${tail.toFixed(1)}px 100%`;
      bub.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) scale(${Math.max(0.001, k).toFixed(3)}) rotate(${((1 - k) * -8).toFixed(2)}deg)`;
      op(bub, Math.min(1, k * 2));
    } else {
      op(bub, 0);
    }
  }

  function renderHero(t) {
    T.__t = t;
    const pm = actorPlace(t, POSE_M, 0);
    const pb = actorPlace(t, POSE_B, 0.18);
    const { m, b, bm, bb } = actorStates(t, pm);
    b.jump = pb.jump + (b.jumpExtra || 0); b.squash = pb.squash;
    placeActor(actM, pm, m);
    placeActor(actB, pb, b);
    poseMascot(brandFace, t, { phase: 1.1, look: 0.3 });
    drawBubble('bubble', 'bubbleText', bm, pm, m, t);
    drawBubble('bubble2', 'bubble2Text', bb, pb, b, t);
  }

  function renderHud(t, type) {
    const show = type === 'intro' ? seg(t, T.intro.end - 1.0, T.intro.end - 0.4) : 1;
    op($('hud'), show);
    $('hud').style.transform = `translateY(${((1 - show) * -30).toFixed(1)}px)`;
    const n = T.chapters.length;
    let prog = 0;
    T.chapters.forEach((ch, i) => {
      const done = t >= ch.phrase_end;
      const cur = t >= ch.intro_start && t < ch.phrase_end;
      nodes[i].classList.toggle('done', done);
      nodes[i].classList.toggle('current', cur);
      if (cur) {
        prog = (i + seg(t, ch.phrase_start, ch.phrase_end)) / Math.max(1, n - 1);
        const k = 1 + 0.06 * Math.sin(t * 4);
        nodes[i].style.transform = `scale(${(1.14 * k).toFixed(3)})`;
      } else nodes[i].style.transform = '';
      if (done) prog = Math.max(prog, (i + 1) / Math.max(1, n - 1));
    });
    $('trailFill').style.width = (clamp01(prog) * 100).toFixed(2) + '%';
    if (type === 'chapter') {
      const ch = T.chapters.find((c) => t >= c.intro_start && t < c.intro_end);
      $('counterText').textContent = `0 / ${ch.count}`;
    }
    if (type === 'outro') $('counterText').textContent = `${T.phrases.length} ✓`;
  }

  /* ----------------------------------------------------------------- seek */

  let active = '';
  const fitted = {};
  function fitIntro() {
    const copy = document.querySelector('.intro-copy');
    const chips = $('introChips');
    let fs = 26;
    while (copy.offsetTop + copy.offsetHeight > 1050 && fs > 16) { fs -= 1; chips.querySelectorAll('.chip').forEach((c) => { c.style.fontSize = fs + 'px'; }); }
    while (copy.offsetTop + copy.offsetHeight > 1050 && chips.children.length > 3) chips.lastElementChild.remove();
  }
  function fitOutro() {
    const title = $('outroTitle');
    let fs = 128; title.style.fontSize = fs + 'px';
    while (fs > 56 && (title.scrollWidth > title.clientWidth + 1 || title.offsetHeight > fs * 1.05 * 1.1)) { fs -= 6; title.style.fontSize = fs + 'px'; }
    const recap = $('outroRecap'); const cta = $('cta');
    // the subscribe button stays on one line: shrink its text for long handles
    cta.style.whiteSpace = 'nowrap';
    let fz = parseFloat(getComputedStyle(cta).fontSize); const hd = $('ctaHandle'); let hz = 26;
    while (cta.scrollWidth > cta.clientWidth + 1 && fz > 18) { fz -= 1; hz = Math.max(18, hz - 1); cta.style.fontSize = fz + 'px'; hd.style.fontSize = hz + 'px'; }
    let cs = 22;
    const over = () => recap.offsetTop + recap.offsetHeight > cta.offsetTop - 18;
    while (over() && cs > 15) { cs -= 1; recap.querySelectorAll('.chip').forEach((c) => { c.style.fontSize = cs + 'px'; }); }
    while (over() && recap.children.length > 1) recap.lastElementChild.remove();
  }
  function show(name) {
    if (active === name) return;
    active = name;
    ['Intro', 'Chapter', 'Phrase', 'Outro'].forEach((k) => $('scene' + k).classList.toggle('active', name === k.toLowerCase()));
    if (name === 'intro' && !fitted.intro) { fitted.intro = 1; fitIntro(); }
    if (name === 'outro' && !fitted.outro) { fitted.outro = 1; fitOutro(); }
  }

  function seek(t) {
    t = Math.max(0, Math.min(T.duration, t));
    const sg = SEGS[segAt(t)];
    if (sg.type === 'intro') { show('intro'); applyAccent(T.chapters[0]); renderIntro(t); }
    else if (sg.type === 'outro') { show('outro'); renderOutro(t); }
    else if (sg.type === 'chapter') { show('chapter'); setChapter(sg.ch); renderChapter(sg.ch, t); }
    else {
      const p = T.phrases.find((x) => t >= x.start && t < x.end) || T.phrases[T.phrases.length - 1];
      show('phrase'); setPhrase(p); renderPhrase(p, t);
    }
    renderHud(t, sg.type);
    renderHero(t);
    W.animate($('world'), t);
    drawParticles(t);
    drawConfetti(t);
    window.currentTime = t;
  }

  window.seek = seek;
  window.timeline = T;

  /* -------------------------------------------------------------- preview */

  function setupPreview(src) {
    const audio = src ? new Audio(src) : null;
    const bar = document.createElement('div');
    bar.id = 'previewBar';
    bar.innerHTML = `<button id="ppBtn">Play</button><input id="scrub" type="range" min="0" max="${T.duration}" step="0.01" value="0"><span id="ptime">0:00 / ${fmtTime(T.duration)}</span>`;
    document.body.appendChild(bar);
    const btn = bar.querySelector('#ppBtn');
    const scrub = bar.querySelector('#scrub');
    const tm = bar.querySelector('#ptime');
    let playing = false; let t0 = 0; let base = 0;
    const now = () => (audio ? audio.currentTime : base + (performance.now() - t0) / 1000);
    (function tick() {
      if (playing) { const v = now(); seek(v); scrub.value = String(v); tm.textContent = `${fmtTime(v)} / ${fmtTime(T.duration)}`; }
      requestAnimationFrame(tick);
    })();
    btn.onclick = () => {
      playing = !playing;
      if (playing) { base = parseFloat(scrub.value); t0 = performance.now(); if (audio) { audio.currentTime = base; audio.play(); } btn.textContent = 'Pause'; }
      else { if (audio) audio.pause(); base = now(); btn.textContent = 'Play'; }
    };
    scrub.oninput = () => { const v = parseFloat(scrub.value); base = v; t0 = performance.now(); if (audio) audio.currentTime = v; seek(v); tm.textContent = `${fmtTime(v)} / ${fmtTime(T.duration)}`; };
    document.addEventListener('keydown', (e) => { if (e.code === 'Space') { e.preventDefault(); btn.click(); } });
  }

  const ready = () => {
    try { seek(0); } catch (e) { console.error(e); }
    window.sceneReady = true;
    if (window.__AUDIO_SRC__ !== undefined || params.has('preview')) setupPreview(window.__AUDIO_SRC__ || null);
  };
  const ALL_TEXT = [LANG.native_label, LANG.greeting, LANG.encouragement, ...(LANG.praise || []),
    ...T.chapters.map((c) => c.native), ...T.phrases.map((p) => p.native + ' ' + (p.transliteration || ''))].join(' ');
  const FONT_LOADS = [];
  ['1000', '900', '800'].forEach((w) => ['Nunito', 'Script', 'Noto'].forEach((f) => FONT_LOADS.push(`${w} 60px ${f}`)));
  Promise.all(FONT_LOADS.map((f) => document.fonts.load(f, ALL_TEXT + ' ABCabc123').catch(() => null)))
    .then(() => document.fonts.ready).then(ready).catch(ready);
})();
