/* Velocity mascots: shaded SVG characters with a shared rig.
   Rig parts (data-rig): root, head, eye, ear-l, ear-r, arm-l, arm-r, tail, mouth-open, mouth-closed, scarf.
   Each rotating part carries data-px / data-py (pivot). Coordinates: viewBox 0 0 400 460, feet on y=438. */

const MASCOT_EYE = (x, y, rx, ry, flip) => `
  <g transform="translate(${x} ${y})"><g data-rig="eye">
    <ellipse rx="${rx}" ry="${ry}" fill="url(#eye__ID__)"/>
    <path d="M${-rx * 0.66} ${ry * 0.34} q${rx * 0.66} ${ry * 0.58} ${rx * 1.32} 0 q${-rx * 0.66} ${ry * 0.3} ${-rx * 1.32} 0z" fill="#B49BFF" opacity=".55"/>
    <circle cx="${-rx * 0.33}" cy="${-ry * 0.4}" r="${rx * 0.38}" fill="#fff"/>
    <circle cx="${rx * 0.36}" cy="${ry * 0.3}" r="${rx * 0.17}" fill="#fff"/>
    <path d="M${flip * -rx * 0.92} ${-ry * 0.5} l${flip * -rx * 0.42} ${-ry * 0.3} M${flip * -rx * 1.0} ${-ry * 0.08} l${flip * -rx * 0.46} ${-ry * 0.02}" stroke="#2A1F36" stroke-width="3.4" stroke-linecap="round"/>
  </g></g>`;

const MASCOTS = {
  alpaca: {
    name: 'Lana',
    armScale: 0.32,
    svg: `
<svg class="mascot-svg" viewBox="0 0 400 460" xmlns="http://www.w3.org/2000/svg" overflow="visible">
<defs>
  <radialGradient id="wool__ID__" gradientUnits="userSpaceOnUse" cx="160" cy="200" r="270">
    <stop offset="0" stop-color="#FFFFFF"/><stop offset=".48" stop-color="#FFF6EA"/>
    <stop offset=".8" stop-color="#F2DCC3"/><stop offset="1" stop-color="#DEBF9E"/>
  </radialGradient>
  <radialGradient id="face__ID__" cx=".38" cy=".32" r=".78">
    <stop offset="0" stop-color="#FFFCF7"/><stop offset=".62" stop-color="#F9E8D3"/><stop offset="1" stop-color="#EACCAA"/>
  </radialGradient>
  <radialGradient id="snout__ID__" cx=".45" cy=".28" r=".85">
    <stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#F6E5D2"/>
  </radialGradient>
  <radialGradient id="eye__ID__" cx=".38" cy=".3" r=".85">
    <stop offset="0" stop-color="#6A5480"/><stop offset=".5" stop-color="#2C2038"/><stop offset="1" stop-color="#110B17"/>
  </radialGradient>
  <radialGradient id="blush__ID__"><stop offset="0" stop-color="#FF7F9C" stop-opacity=".8"/><stop offset="1" stop-color="#FF7F9C" stop-opacity="0"/></radialGradient>
  <linearGradient id="ear__ID__" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF5E8"/><stop offset="1" stop-color="#E3C3A0"/></linearGradient>
  <linearGradient id="inner__ID__" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFCAD5"/><stop offset="1" stop-color="#FF93AB"/></linearGradient>
  <linearGradient id="leg__ID__" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F1DCC2"/><stop offset="1" stop-color="#D2B18C"/></linearGradient>
  <linearGradient id="hoof__ID__" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9A7560"/><stop offset="1" stop-color="#6E5040"/></linearGradient>
  <radialGradient id="shadow__ID__"><stop offset="0" stop-color="#2E2140" stop-opacity=".32"/><stop offset="1" stop-color="#2E2140" stop-opacity="0"/></radialGradient>
  <linearGradient id="scarf__ID__" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F2545E"/><stop offset="1" stop-color="#C92E3E"/></linearGradient>
</defs>
<ellipse data-rig="shadow" cx="200" cy="440" rx="130" ry="18" fill="url(#shadow__ID__)"/>
<g data-rig="root">
  <g data-rig="tail" data-px="300" data-py="335">
    <circle cx="318" cy="322" r="24" fill="url(#wool__ID__)"/><circle cx="334" cy="342" r="19" fill="url(#wool__ID__)"/><circle cx="314" cy="348" r="18" fill="url(#wool__ID__)"/>
  </g>
  <rect x="122" y="370" width="32" height="64" rx="16" fill="#D2B392"/><rect x="122" y="420" width="32" height="16" rx="8" fill="#6E5040"/>
  <rect x="246" y="370" width="32" height="64" rx="16" fill="#D2B392"/><rect x="246" y="420" width="32" height="16" rx="8" fill="#6E5040"/>
  <g fill="url(#wool__ID__)">
    <circle cx="120" cy="318" r="54"/><circle cx="160" cy="280" r="58"/><circle cx="218" cy="274" r="60"/><circle cx="272" cy="292" r="54"/>
    <circle cx="294" cy="334" r="46"/><circle cx="258" cy="364" r="46"/><circle cx="198" cy="372" r="50"/><circle cx="140" cy="364" r="46"/><circle cx="108" cy="346" r="42"/>
    <circle cx="200" cy="322" r="78"/>
  </g>
  <path d="M118 338 q12 -10 24 -2 M262 350 q12 -10 24 0 M182 384 q12 -9 24 0" stroke="#E8CFB2" stroke-width="3.5" fill="none" stroke-linecap="round"/>
  <ellipse cx="200" cy="300" rx="70" ry="26" fill="#C9A47E" opacity=".28"/>
  <g><rect x="150" y="376" width="38" height="60" rx="19" fill="url(#leg__ID__)"/><rect x="150" y="420" width="38" height="17" rx="8.5" fill="url(#hoof__ID__)"/></g>
  <g data-rig="arm-r" data-px="232" data-py="392"><rect x="214" y="376" width="38" height="60" rx="19" fill="url(#leg__ID__)"/><rect x="214" y="420" width="38" height="17" rx="8.5" fill="url(#hoof__ID__)"/></g>
  <g data-rig="head" data-px="200" data-py="300">
    <rect x="156" y="196" width="88" height="124" rx="44" fill="url(#wool__ID__)"/>
    <g fill="url(#wool__ID__)"><circle cx="158" cy="250" r="24"/><circle cx="242" cy="250" r="24"/><circle cx="162" cy="292" r="27"/><circle cx="238" cy="292" r="27"/></g>
    <g data-rig="scarf">
      <path d="M146 268 Q200 292 254 268 L258 296 Q200 322 142 296 Z" fill="url(#scarf__ID__)"/>
      <path d="M144 282 Q200 307 256 282" stroke="#FFC93C" stroke-width="7" fill="none"/>
      <g data-rig="scarf-tail" data-px="234" data-py="300">
        <path d="M222 296 L252 300 L262 352 L232 350 Z" fill="url(#scarf__ID__)"/>
        <path d="M228 322 L258 326" stroke="#FFC93C" stroke-width="6"/>
        <path d="M234 350 v10 M243 351 v10 M252 352 v10" stroke="#C92E3E" stroke-width="4" stroke-linecap="round"/>
      </g>
    </g>
    <g data-rig="ear-l" data-px="146" data-py="144">
      <ellipse cx="118" cy="98" rx="20" ry="46" transform="rotate(-28 118 98)" fill="url(#ear__ID__)"/>
      <ellipse cx="120" cy="102" rx="9.5" ry="31" transform="rotate(-28 120 102)" fill="url(#inner__ID__)"/>
    </g>
    <g data-rig="ear-r" data-px="254" data-py="144">
      <ellipse cx="282" cy="98" rx="20" ry="46" transform="rotate(28 282 98)" fill="url(#ear__ID__)"/>
      <ellipse cx="280" cy="102" rx="9.5" ry="31" transform="rotate(28 280 102)" fill="url(#inner__ID__)"/>
    </g>
    <ellipse cx="200" cy="186" rx="97" ry="86" fill="url(#face__ID__)"/>
    <g fill="url(#wool__ID__)">
      <circle cx="148" cy="118" r="30"/><circle cx="176" cy="99" r="34"/><circle cx="213" cy="95" r="35"/><circle cx="247" cy="112" r="30"/>
      <circle cx="198" cy="124" r="30"/><circle cx="162" cy="137" r="22"/><circle cx="238" cy="135" r="22"/><circle cx="127" cy="141" r="17"/><circle cx="272" cy="141" r="17"/>
    </g>
    <path d="M168 112 q10 -12 22 -2 M206 104 q11 -11 22 0 M150 132 q8 -9 17 -1 M232 128 q9 -9 18 0" stroke="#EAD3B8" stroke-width="3" fill="none" stroke-linecap="round"/>
    <g transform="translate(262 116)">
      <g fill="#FFB8CF"><circle cx="0" cy="-11" r="8.5"/><circle cx="10.5" cy="-3.4" r="8.5"/><circle cx="6.5" cy="9" r="8.5"/><circle cx="-6.5" cy="9" r="8.5"/><circle cx="-10.5" cy="-3.4" r="8.5"/></g>
      <circle r="6" fill="#FFD34E"/><circle cx="-1.6" cy="-1.6" r="2" fill="#FFF3B0"/>
    </g>
    <ellipse cx="200" cy="230" rx="53" ry="38" fill="url(#snout__ID__)"/>
    <ellipse cx="136" cy="222" rx="26" ry="15" fill="url(#blush__ID__)"/>
    <ellipse cx="264" cy="222" rx="26" ry="15" fill="url(#blush__ID__)"/>
    ${MASCOT_EYE(158, 186, 21, 25, 1)}
    ${MASCOT_EYE(242, 186, 21, 25, -1)}
    <ellipse cx="189" cy="214" rx="4.2" ry="3" fill="#B98A78"/><ellipse cx="211" cy="214" rx="4.2" ry="3" fill="#B98A78"/>
    <g data-rig="mouth-closed"><path d="M200 220 v8 M186 230 q7 7 14 0 q7 7 14 0" stroke="#8C5A4C" stroke-width="3.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>
    <g data-rig="mouth-open" data-px="200" data-py="228">
      <path d="M183 227 Q200 232 217 227 Q215 256 200 256 Q185 256 183 227Z" fill="#7A2E3E"/>
      <ellipse cx="200" cy="249" rx="9.5" ry="5.5" fill="#FF8A9A"/>
      <path d="M200 219 v8" stroke="#8C5A4C" stroke-width="3.6" stroke-linecap="round"/>
    </g>
  </g>
</g>
</svg>`,
  },

  axolotl: {
    name: 'Ajo',
    svg: `
<svg class="mascot-svg" viewBox="0 0 400 460" xmlns="http://www.w3.org/2000/svg" overflow="visible">
<defs>
  <radialGradient id="skin__ID__" gradientUnits="userSpaceOnUse" cx="165" cy="160" r="320">
    <stop offset="0" stop-color="#FFEAF2"/><stop offset=".42" stop-color="#FFC6DB"/><stop offset=".78" stop-color="#FFA0C3"/><stop offset="1" stop-color="#EE79A8"/>
  </radialGradient>
  <radialGradient id="belly__ID__" cx=".45" cy=".35" r=".8"><stop offset="0" stop-color="#FFF6F9"/><stop offset="1" stop-color="#FFD6E5"/></radialGradient>
  <linearGradient id="gill__ID__" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stop-color="#E8408E"/><stop offset=".6" stop-color="#FF6FAE"/><stop offset="1" stop-color="#FF9CC8"/></linearGradient>
  <radialGradient id="eye__ID__" cx=".38" cy=".3" r=".85">
    <stop offset="0" stop-color="#5B4A86"/><stop offset=".5" stop-color="#271C42"/><stop offset="1" stop-color="#0F0A1C"/>
  </radialGradient>
  <radialGradient id="blush__ID__"><stop offset="0" stop-color="#FF5C93" stop-opacity=".7"/><stop offset="1" stop-color="#FF5C93" stop-opacity="0"/></radialGradient>
  <radialGradient id="shadow__ID__"><stop offset="0" stop-color="#2E2140" stop-opacity=".32"/><stop offset="1" stop-color="#2E2140" stop-opacity="0"/></radialGradient>
  <linearGradient id="fin__ID__" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFE0EC" stop-opacity=".95"/><stop offset="1" stop-color="#FFB3D0" stop-opacity=".8"/></linearGradient>
  <g id="frond__ID__">
    <path d="M0 0 C -26 -14 -58 -14 -84 -24 C -78 -4 -50 12 0 14 Z" fill="url(#gill__ID__)"/>
    <g fill="#FF8CC0"><ellipse cx="-24" cy="-12" rx="7" ry="4" transform="rotate(-25 -24 -12)"/><ellipse cx="-44" cy="-16" rx="7" ry="4" transform="rotate(-20 -44 -16)"/><ellipse cx="-64" cy="-21" rx="6.5" ry="3.6" transform="rotate(-15 -64 -21)"/></g>
    <g fill="#E8408E" opacity=".8"><ellipse cx="-30" cy="10" rx="6" ry="3.4" transform="rotate(20 -30 10)"/><ellipse cx="-52" cy="4" rx="5.5" ry="3" transform="rotate(25 -52 4)"/></g>
  </g>
</defs>
<ellipse data-rig="shadow" cx="200" cy="440" rx="138" ry="18" fill="url(#shadow__ID__)"/>
<g data-rig="root">
  <g data-rig="tail" data-px="270" data-py="390">
    <path d="M258 384 C330 404 380 360 366 292 C360 270 338 282 342 302 C350 346 312 366 262 352 Z" fill="url(#skin__ID__)"/>
    <path d="M348 300 C372 284 392 300 386 330 C380 360 352 382 320 390 C346 370 360 340 348 300Z" fill="url(#fin__ID__)"/>
  </g>
  <ellipse cx="150" cy="430" rx="32" ry="14" fill="#F48DB5"/><ellipse cx="250" cy="430" rx="32" ry="14" fill="#F48DB5"/>
  <g fill="#FFB2CE"><circle cx="128" cy="434" r="6"/><circle cx="142" cy="438" r="6"/><circle cx="272" cy="434" r="6"/><circle cx="258" cy="438" r="6"/></g>
  <ellipse cx="200" cy="345" rx="102" ry="94" fill="url(#skin__ID__)"/>
  <ellipse cx="200" cy="370" rx="66" ry="60" fill="url(#belly__ID__)"/>
  <path d="M160 352 q40 14 80 0 M166 378 q34 12 68 0 M176 402 q24 8 48 0" stroke="#FFCADD" stroke-width="3.5" fill="none" stroke-linecap="round"/>
  <g data-rig="arm-l" data-px="126" data-py="326">
    <ellipse cx="110" cy="360" rx="21" ry="34" transform="rotate(24 110 360)" fill="url(#skin__ID__)"/>
    <g fill="#F7A0C2"><circle cx="90" cy="388" r="7"/><circle cx="101" cy="395" r="7"/><circle cx="113" cy="396" r="6.5"/></g>
  </g>
  <g data-rig="arm-r" data-px="274" data-py="326">
    <ellipse cx="290" cy="360" rx="21" ry="34" transform="rotate(-24 290 360)" fill="url(#skin__ID__)"/>
    <g fill="#F7A0C2"><circle cx="310" cy="388" r="7"/><circle cx="299" cy="395" r="7"/><circle cx="287" cy="396" r="6.5"/></g>
  </g>
  <g data-rig="head" data-px="200" data-py="275">
    <g data-rig="ear-l" data-px="94" data-py="200">
      <use href="#frond__ID__" transform="translate(100 160) rotate(28)"/>
      <use href="#frond__ID__" transform="translate(88 198) rotate(2)"/>
      <use href="#frond__ID__" transform="translate(98 236) rotate(-24)"/>
    </g>
    <g data-rig="ear-r" data-px="306" data-py="200">
      <g transform="translate(400 0) scale(-1 1)">
        <use href="#frond__ID__" transform="translate(100 160) rotate(28)"/>
        <use href="#frond__ID__" transform="translate(88 198) rotate(2)"/>
        <use href="#frond__ID__" transform="translate(98 236) rotate(-24)"/>
      </g>
    </g>
    <ellipse cx="200" cy="200" rx="130" ry="102" fill="url(#skin__ID__)"/>
    <ellipse cx="168" cy="132" rx="56" ry="18" transform="rotate(-12 168 132)" fill="#fff" opacity=".45"/>
    <g fill="#F27FAE" opacity=".45"><circle cx="252" cy="128" r="6.5"/><circle cx="272" cy="146" r="4.5"/><circle cx="236" cy="114" r="3.5"/><circle cx="134" cy="150" r="4"/><circle cx="292" cy="170" r="3.5"/></g>
    <g transform="translate(296 118)">
      <g fill="#FF9F1C"><circle cx="0" cy="-13" r="10"/><circle cx="12.4" cy="-4" r="10"/><circle cx="7.6" cy="10.5" r="10"/><circle cx="-7.6" cy="10.5" r="10"/><circle cx="-12.4" cy="-4" r="10"/></g>
      <g fill="#FFC145"><circle cx="0" cy="-7" r="7"/><circle cx="6.6" cy="-2" r="7"/><circle cx="4" cy="5.6" r="7"/><circle cx="-4" cy="5.6" r="7"/><circle cx="-6.6" cy="-2" r="7"/></g>
      <circle r="4.5" fill="#E86A10"/>
    </g>
    <ellipse cx="114" cy="240" rx="28" ry="15" fill="url(#blush__ID__)"/>
    <ellipse cx="286" cy="240" rx="28" ry="15" fill="url(#blush__ID__)"/>
    ${MASCOT_EYE(140, 206, 18, 21, 1)}
    ${MASCOT_EYE(260, 206, 18, 21, -1)}
    <g data-rig="mouth-closed"><path d="M168 238 Q200 264 232 238" stroke="#9C3A62" stroke-width="5" fill="none" stroke-linecap="round"/></g>
    <g data-rig="mouth-open" data-px="200" data-py="238">
      <path d="M166 235 Q200 244 234 235 Q228 274 200 274 Q172 274 166 235Z" fill="#8A2450"/>
      <ellipse cx="200" cy="265" rx="14" ry="6.5" fill="#FF7FA6"/>
    </g>
  </g>
</g>
</svg>`,
  },

  cat: {
    name: 'Michi',
    svg: `
<svg class="mascot-svg" viewBox="0 0 400 460" xmlns="http://www.w3.org/2000/svg" overflow="visible">
<defs>
  <radialGradient id="fur__ID__" gradientUnits="userSpaceOnUse" cx="165" cy="170" r="320">
    <stop offset="0" stop-color="#FFE3BC"/><stop offset=".4" stop-color="#FFC27A"/><stop offset=".78" stop-color="#F7A04E"/><stop offset="1" stop-color="#E07F34"/>
  </radialGradient>
  <radialGradient id="cream__ID__" cx=".45" cy=".3" r=".85"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#FFEBD2"/></radialGradient>
  <linearGradient id="inner__ID__" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFC6D2"/><stop offset="1" stop-color="#FF97AE"/></linearGradient>
  <radialGradient id="eye__ID__" cx=".38" cy=".3" r=".85">
    <stop offset="0" stop-color="#3E7A4E"/><stop offset=".5" stop-color="#1D3A28"/><stop offset="1" stop-color="#0C1A12"/>
  </radialGradient>
  <radialGradient id="blush__ID__"><stop offset="0" stop-color="#FF6F8E" stop-opacity=".7"/><stop offset="1" stop-color="#FF6F8E" stop-opacity="0"/></radialGradient>
  <radialGradient id="shadow__ID__"><stop offset="0" stop-color="#2E2140" stop-opacity=".32"/><stop offset="1" stop-color="#2E2140" stop-opacity="0"/></radialGradient>
  <linearGradient id="collar__ID__" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4F86FF"/><stop offset="1" stop-color="#2F5FD6"/></linearGradient>
  <radialGradient id="bell__ID__" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#FFF6C2"/><stop offset=".5" stop-color="#FFC933"/><stop offset="1" stop-color="#D99A00"/></radialGradient>
</defs>
<ellipse data-rig="shadow" cx="200" cy="440" rx="132" ry="18" fill="url(#shadow__ID__)"/>
<g data-rig="root">
  <g data-rig="tail" data-px="280" data-py="400">
    <path d="M270 404 C340 410 372 360 352 300 C344 276 366 252 382 268" stroke="url(#fur__ID__)" stroke-width="30" fill="none" stroke-linecap="round"/>
    <path d="M362 276 C370 262 380 260 384 268" stroke="#FFF3E2" stroke-width="30" fill="none" stroke-linecap="round"/>
    <path d="M346 330 l22 -8 M338 362 l22 2" stroke="#E07F34" stroke-width="7" stroke-linecap="round" opacity=".7"/>
  </g>
  <path d="M110 420 C96 320 140 262 200 262 C260 262 304 320 290 420 Q200 446 110 420Z" fill="url(#fur__ID__)"/>
  <ellipse cx="200" cy="372" rx="58" ry="62" fill="url(#cream__ID__)"/>
  <path d="M122 330 q16 -4 24 8 M278 330 q-16 -4 -24 8 M118 370 q16 -4 24 8 M282 370 q-16 -4 -24 8" stroke="#E07F34" stroke-width="6" fill="none" stroke-linecap="round" opacity=".7"/>
  <ellipse cx="160" cy="428" rx="30" ry="17" fill="url(#cream__ID__)"/>
  <g data-rig="arm-r" data-px="250" data-py="340">
    <ellipse cx="244" cy="398" rx="26" ry="38" fill="url(#fur__ID__)"/>
    <ellipse cx="244" cy="428" rx="26" ry="16" fill="url(#cream__ID__)"/>
    <path d="M236 436 v-8 M252 436 v-8" stroke="#E9C9A8" stroke-width="3" stroke-linecap="round"/>
  </g>
  <path d="M152 436 v-8 M168 436 v-8" stroke="#E9C9A8" stroke-width="3" stroke-linecap="round"/>
  <g data-rig="head" data-px="200" data-py="280">
    <path d="M140 270 Q200 300 260 270 L262 288 Q200 318 138 288 Z" fill="url(#collar__ID__)"/>
    <circle cx="200" cy="304" r="15" fill="url(#bell__ID__)"/><path d="M190 306 h20" stroke="#9A6A00" stroke-width="3" stroke-linecap="round"/>
    <g data-rig="ear-l" data-px="132" data-py="140">
      <path d="M96 150 C88 96 104 62 120 58 C138 64 164 96 172 122 Z" fill="url(#fur__ID__)"/>
      <path d="M110 136 C106 104 114 84 122 82 C134 90 148 108 152 124 Z" fill="url(#inner__ID__)"/>
    </g>
    <g data-rig="ear-r" data-px="268" data-py="140">
      <path d="M304 150 C312 96 296 62 280 58 C262 64 236 96 228 122 Z" fill="url(#fur__ID__)"/>
      <path d="M290 136 C294 104 286 84 278 82 C266 90 252 108 248 124 Z" fill="url(#inner__ID__)"/>
    </g>
    <ellipse cx="200" cy="190" rx="122" ry="100" fill="url(#fur__ID__)"/>
    <path d="M82 200 l-18 -6 l16 16 l-14 4 l22 6 Z M318 200 l18 -6 l-16 16 l14 4 l-22 6 Z" fill="#F7A04E"/>
    <path d="M200 98 v26 M178 102 l6 22 M222 102 l-6 22" stroke="#E07F34" stroke-width="8" stroke-linecap="round" opacity=".75"/>
    <ellipse cx="168" cy="122" rx="40" ry="14" transform="rotate(-14 168 122)" fill="#fff" opacity=".3"/>
    <ellipse cx="200" cy="236" rx="58" ry="42" fill="url(#cream__ID__)"/>
    <ellipse cx="122" cy="228" rx="26" ry="15" fill="url(#blush__ID__)"/>
    <ellipse cx="278" cy="228" rx="26" ry="15" fill="url(#blush__ID__)"/>
    ${MASCOT_EYE(150, 188, 22, 26, 1)}
    ${MASCOT_EYE(250, 188, 22, 26, -1)}
    <path d="M191 216 h18 l-9 10 Z" fill="#FF8FA8" stroke="#FF8FA8" stroke-width="3" stroke-linejoin="round"/>
    <path d="M70 222 l52 4 M68 240 l54 -4 M330 222 l-52 4 M332 240 l-54 -4" stroke="#C98A5A" stroke-width="3" stroke-linecap="round" opacity=".7"/>
    <g data-rig="mouth-closed"><path d="M200 226 v6 M184 234 q8 8 16 0 q8 8 16 0" stroke="#8C4E3A" stroke-width="3.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>
    <g data-rig="mouth-open" data-px="200" data-py="232">
      <path d="M182 231 Q200 236 218 231 Q215 260 200 260 Q185 260 182 231Z" fill="#7A2E3E"/>
      <ellipse cx="200" cy="253" rx="10" ry="5.5" fill="#FF8A9A"/>
    </g>
  </g>
</g>
</svg>`,
  },

  bunny: {
    name: 'Coco',
    svg: `
<svg class="mascot-svg" viewBox="0 0 400 460" xmlns="http://www.w3.org/2000/svg" overflow="visible">
<defs>
  <radialGradient id="fur__ID__" gradientUnits="userSpaceOnUse" cx="165" cy="190" r="320">
    <stop offset="0" stop-color="#FFFFFF"/><stop offset=".5" stop-color="#F6F2FF"/><stop offset=".82" stop-color="#E4DAFA"/><stop offset="1" stop-color="#CDBFF0"/>
  </radialGradient>
  <radialGradient id="cream__ID__" cx=".45" cy=".3" r=".85"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#F8F2FF"/></radialGradient>
  <linearGradient id="inner__ID__" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFD3DE"/><stop offset="1" stop-color="#FF9FB8"/></linearGradient>
  <radialGradient id="eye__ID__" cx=".38" cy=".3" r=".85">
    <stop offset="0" stop-color="#7A4E6A"/><stop offset=".5" stop-color="#3A1F30"/><stop offset="1" stop-color="#1A0C15"/>
  </radialGradient>
  <radialGradient id="blush__ID__"><stop offset="0" stop-color="#FF7FA0" stop-opacity=".75"/><stop offset="1" stop-color="#FF7FA0" stop-opacity="0"/></radialGradient>
  <radialGradient id="shadow__ID__"><stop offset="0" stop-color="#2E2140" stop-opacity=".32"/><stop offset="1" stop-color="#2E2140" stop-opacity="0"/></radialGradient>
  <linearGradient id="bow__ID__" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FF7AA8"/><stop offset="1" stop-color="#E64B85"/></linearGradient>
</defs>
<ellipse data-rig="shadow" cx="200" cy="440" rx="130" ry="18" fill="url(#shadow__ID__)"/>
<g data-rig="root">
  <g data-rig="tail" data-px="290" data-py="380">
    <circle cx="300" cy="380" r="30" fill="url(#fur__ID__)"/><circle cx="312" cy="366" r="18" fill="#fff"/>
  </g>
  <ellipse cx="200" cy="352" rx="100" ry="90" fill="url(#fur__ID__)"/>
  <ellipse cx="200" cy="372" rx="60" ry="58" fill="url(#cream__ID__)"/>
  <g><ellipse cx="148" cy="428" rx="40" ry="18" fill="url(#fur__ID__)"/><ellipse cx="140" cy="430" rx="14" ry="8" fill="#FFC2D2"/></g>
  <g><ellipse cx="252" cy="428" rx="40" ry="18" fill="url(#fur__ID__)"/><ellipse cx="260" cy="430" rx="14" ry="8" fill="#FFC2D2"/></g>
  <g data-rig="arm-l" data-px="148" data-py="330"><ellipse cx="150" cy="372" rx="20" ry="30" transform="rotate(14 150 372)" fill="url(#fur__ID__)"/></g>
  <g data-rig="arm-r" data-px="252" data-py="330"><ellipse cx="250" cy="372" rx="20" ry="30" transform="rotate(-14 250 372)" fill="url(#fur__ID__)"/></g>
  <g data-rig="head" data-px="200" data-py="290">
    <g data-rig="ear-l" data-px="164" data-py="130">
      <ellipse cx="146" cy="62" rx="30" ry="86" transform="rotate(-12 146 62)" fill="url(#fur__ID__)"/>
      <ellipse cx="146" cy="70" rx="15" ry="64" transform="rotate(-12 146 70)" fill="url(#inner__ID__)"/>
    </g>
    <g data-rig="ear-r" data-px="236" data-py="130">
      <g transform="rotate(30 240 120)">
        <ellipse cx="254" cy="62" rx="30" ry="86" transform="rotate(12 254 62)" fill="url(#fur__ID__)"/>
        <ellipse cx="254" cy="70" rx="15" ry="64" transform="rotate(12 254 70)" fill="url(#inner__ID__)"/>
      </g>
      <g transform="translate(250 118)">
        <path d="M0 0 C-30 -26 -42 6 -30 16 C-20 24 -8 10 0 0 Z M0 0 C30 -26 42 6 30 16 C20 24 8 10 0 0 Z" fill="url(#bow__ID__)"/>
        <circle r="9" fill="#FF9DC0"/><circle cx="-26" cy="-4" r="4" fill="#fff" opacity=".5"/>
      </g>
    </g>
    <ellipse cx="200" cy="204" rx="112" ry="96" fill="url(#fur__ID__)"/>
    <ellipse cx="166" cy="140" rx="40" ry="14" transform="rotate(-14 166 140)" fill="#fff" opacity=".6"/>
    <ellipse cx="200" cy="246" rx="44" ry="32" fill="url(#cream__ID__)"/>
    <ellipse cx="126" cy="238" rx="26" ry="15" fill="url(#blush__ID__)"/>
    <ellipse cx="274" cy="238" rx="26" ry="15" fill="url(#blush__ID__)"/>
    ${MASCOT_EYE(154, 198, 21, 25, 1)}
    ${MASCOT_EYE(246, 198, 21, 25, -1)}
    <ellipse cx="200" cy="230" rx="9" ry="6.5" fill="#FF8FA8"/>
    <g data-rig="mouth-closed"><path d="M200 236 v6 M188 244 q6 6 12 0 q6 6 12 0" stroke="#8C4E5E" stroke-width="3.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>
    <g data-rig="mouth-open" data-px="200" data-py="242">
      <path d="M184 241 Q200 245 216 241 Q214 266 200 266 Q186 266 184 241Z" fill="#7A2E4E"/>
      <rect x="193" y="241" width="6.5" height="8" rx="1.5" fill="#fff"/><rect x="200.5" y="241" width="6.5" height="8" rx="1.5" fill="#fff"/>
      <ellipse cx="200" cy="260" rx="8" ry="4.5" fill="#FF8AA6"/>
    </g>
  </g>
</g>
</svg>`,
  },
};

let MASCOT_SEQ = 0;

function mountMascot(el, kind) {
  const def = MASCOTS[kind] || MASCOTS.alpaca;
  const id = 'm' + (++MASCOT_SEQ);
  el.innerHTML = def.svg.replace(/__ID__/g, id);
  const svg = el.querySelector('svg');
  const rig = {};
  svg.querySelectorAll('[data-rig]').forEach((n) => {
    const k = n.dataset.rig;
    (rig[k] = rig[k] || []).push(n);
  });
  el._rig = rig;
  el._armScale = def.armScale || 1;
  return rig;
}

/* state: look (-1..1), talk (0..1 mouth open), wave (0..1), point (0..1), jump (px up), squash (0..1),
   tilt (deg), perk (0..1 ears up), happy (0..1), phase (seconds offset) */
function poseMascot(el, t, s) {
  const rig = el && el._rig;
  const armK = (el && el._armScale) || 1;
  if (!rig) return;
  s = s || {};
  const ph = s.phase || 0;
  const rot = (n, deg) => {
    if (!n) return;
    n.setAttribute('transform', `rotate(${deg.toFixed(2)} ${n.dataset.px} ${n.dataset.py})`);
  };
  const breathe = Math.sin((t + ph) * 2.4);
  const jump = s.jump || 0;
  const squash = s.squash || 0;
  const sy = 1 + breathe * 0.012 - squash * 0.12 + Math.min(jump, 40) * 0.0015;
  const sx = 1 - breathe * 0.008 + squash * 0.1;
  rig.root.forEach((n) => n.setAttribute('transform',
    `translate(${200 * (1 - sx)} ${438 * (1 - sy) - jump}) scale(${sx.toFixed(4)} ${sy.toFixed(4)})`));
  if (rig.shadow) rig.shadow.forEach((n) => {
    const k = Math.max(0.45, 1 - jump / 160);
    n.setAttribute('transform', `translate(${200 * (1 - k)} ${440 * (1 - k)}) scale(${k})`);
    n.setAttribute('opacity', k.toFixed(3));
  });

  const tilt = (s.tilt || 0) + Math.sin((t + ph) * 1.3) * 2.2;
  (rig.head || []).forEach((n) => rot(n, tilt));

  const perk = s.perk || 0;
  const flap = Math.sin((t + ph) * 3.1) * 4;
  (rig['ear-l'] || []).forEach((n) => rot(n, -6 + flap - perk * 10));
  (rig['ear-r'] || []).forEach((n) => rot(n, 6 - flap * 0.8 + perk * 10));
  (rig.tail || []).forEach((n) => rot(n, Math.sin((t + ph) * 2.6) * 8 + (s.happy || 0) * Math.sin(t * 14) * 10));
  (rig['scarf-tail'] || []).forEach((n) => rot(n, Math.sin((t + ph) * 2.2) * 6 - jump * 0.15));

  const wave = s.wave || 0;
  const point = s.point || 0;
  const armR = (-wave * (70 + 22 * Math.sin(t * 11)) - point * 58) * armK + Math.sin((t + ph) * 2) * 3;
  (rig['arm-r'] || []).forEach((n) => rot(n, armR));
  (rig['arm-l'] || []).forEach((n) => rot(n, (s.happy || 0) * (40 + 16 * Math.sin(t * 12)) + Math.sin((t + ph) * 2 + 1) * 3));

  const p = (t + ph) % 4.3;
  let blink = p < 0.16 ? Math.max(0.08, 1 - Math.sin((p / 0.16) * Math.PI) * 0.92) : 1;
  if (s.happy > 0.6) blink = Math.min(blink, 0.35);
  const look = (s.look || 0) * 5;
  (rig.eye || []).forEach((n) => n.setAttribute('transform', `translate(${look} ${s.lookY || 0}) scale(1 ${blink.toFixed(3)})`));

  const talk = Math.max(0, Math.min(1, s.talk || 0));
  (rig['mouth-open'] || []).forEach((n) => {
    n.setAttribute('transform', `translate(0 ${n.dataset.py * (1 - talk)}) scale(1 ${Math.max(0.001, talk).toFixed(3)})`);
    n.setAttribute('opacity', talk > 0.04 ? '1' : '0');
  });
  (rig['mouth-closed'] || []).forEach((n) => n.setAttribute('opacity', talk > 0.04 ? '0' : '1'));
}
