/* Three more characters on the same rig as mascots.js (fox, panda, penguin). */

Object.assign(MASCOTS, {
  fox: {
    name: 'Rufi',
    svg: `
<svg class="mascot-svg" viewBox="0 0 400 460" xmlns="http://www.w3.org/2000/svg" overflow="visible">
<defs>
  <radialGradient id="fur__ID__" gradientUnits="userSpaceOnUse" cx="160" cy="170" r="330">
    <stop offset="0" stop-color="#FFC48A"/><stop offset=".4" stop-color="#FF9A4A"/><stop offset=".8" stop-color="#F0752A"/><stop offset="1" stop-color="#D25A1C"/>
  </radialGradient>
  <radialGradient id="cream__ID__" cx=".45" cy=".3" r=".85"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#FFEFE0"/></radialGradient>
  <linearGradient id="dark__ID__" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6A3A2A"/><stop offset="1" stop-color="#3E2018"/></linearGradient>
  <radialGradient id="eye__ID__" cx=".38" cy=".3" r=".85"><stop offset="0" stop-color="#8A5A2E"/><stop offset=".5" stop-color="#3E2412"/><stop offset="1" stop-color="#1A0E06"/></radialGradient>
  <radialGradient id="blush__ID__"><stop offset="0" stop-color="#FF6F7E" stop-opacity=".7"/><stop offset="1" stop-color="#FF6F7E" stop-opacity="0"/></radialGradient>
  <radialGradient id="shadow__ID__"><stop offset="0" stop-color="#2E2140" stop-opacity=".32"/><stop offset="1" stop-color="#2E2140" stop-opacity="0"/></radialGradient>
  <linearGradient id="scarf__ID__" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3ED6C1"/><stop offset="1" stop-color="#1FA894"/></linearGradient>
</defs>
<ellipse data-rig="shadow" cx="200" cy="440" rx="134" ry="18" fill="url(#shadow__ID__)"/>
<g data-rig="root">
  <g data-rig="tail" data-px="270" data-py="400">
    <path d="M262 410 C330 430 400 380 386 300 C380 262 352 250 338 270 C356 300 340 352 282 372 Z" fill="url(#fur__ID__)"/>
    <path d="M386 300 C380 262 352 250 338 270 C350 286 352 306 348 322 C366 318 382 312 386 300 Z" fill="#FFF6EC"/>
  </g>
  <path d="M116 420 C102 320 144 264 200 264 C256 264 298 320 284 420 Q200 446 116 420Z" fill="url(#fur__ID__)"/>
  <path d="M200 282 C160 300 156 380 168 426 Q200 436 232 426 C244 380 240 300 200 282Z" fill="url(#cream__ID__)"/>
  <ellipse cx="156" cy="428" rx="30" ry="16" fill="url(#dark__ID__)"/>
  <ellipse cx="244" cy="428" rx="30" ry="16" fill="url(#dark__ID__)"/>
  <g data-rig="arm-l" data-px="150" data-py="330"><ellipse cx="150" cy="376" rx="20" ry="34" transform="rotate(12 150 376)" fill="url(#fur__ID__)"/><ellipse cx="146" cy="402" rx="16" ry="12" fill="url(#dark__ID__)"/></g>
  <g data-rig="arm-r" data-px="250" data-py="330"><ellipse cx="250" cy="376" rx="20" ry="34" transform="rotate(-12 250 376)" fill="url(#fur__ID__)"/><ellipse cx="254" cy="402" rx="16" ry="12" fill="url(#dark__ID__)"/></g>
  <g data-rig="head" data-px="200" data-py="282">
    <g data-rig="scarf-tail" data-px="236" data-py="292"><path d="M226 288 L268 336 L248 346 L214 298 Z" fill="url(#scarf__ID__)"/></g>
    <path d="M136 268 Q200 300 264 268 L266 292 Q200 324 134 292 Z" fill="url(#scarf__ID__)"/>
    <path d="M150 284 v14 M180 294 v14 M210 296 v14 M240 290 v14" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round" opacity=".55"/>
    <g data-rig="ear-l" data-px="138" data-py="136">
      <path d="M92 158 C84 92 96 48 112 40 C134 48 166 92 176 124 Z" fill="url(#fur__ID__)"/>
      <path d="M108 142 C104 102 110 76 118 70 C132 80 148 104 154 124 Z" fill="url(#dark__ID__)"/>
    </g>
    <g data-rig="ear-r" data-px="262" data-py="136">
      <path d="M308 158 C316 92 304 48 288 40 C266 48 234 92 224 124 Z" fill="url(#fur__ID__)"/>
      <path d="M292 142 C296 102 290 76 282 70 C268 80 252 104 246 124 Z" fill="url(#dark__ID__)"/>
    </g>
    <path d="M78 196 C80 130 136 96 200 96 C264 96 320 130 322 196 C324 250 270 286 200 286 C130 286 76 250 78 196Z" fill="url(#fur__ID__)"/>
    <path d="M78 196 C70 226 96 268 150 276 C176 280 196 268 200 252 C180 250 160 236 150 214 C130 222 100 216 78 196Z" fill="url(#cream__ID__)"/>
    <path d="M322 196 C330 226 304 268 250 276 C224 280 204 268 200 252 C220 250 240 236 250 214 C270 222 300 216 322 196Z" fill="url(#cream__ID__)"/>
    <ellipse cx="166" cy="128" rx="40" ry="13" transform="rotate(-14 166 128)" fill="#fff" opacity=".3"/>
    <ellipse cx="124" cy="232" rx="24" ry="14" fill="url(#blush__ID__)"/>
    <ellipse cx="276" cy="232" rx="24" ry="14" fill="url(#blush__ID__)"/>
    ${MASCOT_EYE(152, 192, 21, 25, 1)}
    ${MASCOT_EYE(248, 192, 21, 25, -1)}
    <ellipse cx="200" cy="230" rx="13" ry="9" fill="#2A1A14"/><ellipse cx="196" cy="227" rx="4" ry="2.5" fill="#fff" opacity=".6"/>
    <g data-rig="mouth-closed"><path d="M200 239 v5 M188 246 q6 6 12 0 q6 6 12 0" stroke="#5A2E22" stroke-width="3.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>
    <g data-rig="mouth-open" data-px="200" data-py="244">
      <path d="M184 242 Q200 247 216 242 Q214 268 200 268 Q186 268 184 242Z" fill="#7A2E3E"/>
      <ellipse cx="200" cy="262" rx="8" ry="4.5" fill="#FF8A9A"/>
    </g>
  </g>
</g>
</svg>`,
  },

  panda: {
    name: 'Bao',
    svg: `
<svg class="mascot-svg" viewBox="0 0 400 460" xmlns="http://www.w3.org/2000/svg" overflow="visible">
<defs>
  <radialGradient id="fur__ID__" gradientUnits="userSpaceOnUse" cx="165" cy="180" r="320">
    <stop offset="0" stop-color="#FFFFFF"/><stop offset=".55" stop-color="#F7F7FB"/><stop offset=".85" stop-color="#E2E3EE"/><stop offset="1" stop-color="#C9CBDB"/>
  </radialGradient>
  <radialGradient id="black__ID__" cx=".4" cy=".3" r=".9"><stop offset="0" stop-color="#5A5A72"/><stop offset=".6" stop-color="#2E2E40"/><stop offset="1" stop-color="#1C1C2A"/></radialGradient>
  <radialGradient id="eye__ID__" cx=".38" cy=".3" r=".85"><stop offset="0" stop-color="#6A5A8A"/><stop offset=".5" stop-color="#241C36"/><stop offset="1" stop-color="#0C0814"/></radialGradient>
  <radialGradient id="blush__ID__"><stop offset="0" stop-color="#FF7F9E" stop-opacity=".8"/><stop offset="1" stop-color="#FF7F9E" stop-opacity="0"/></radialGradient>
  <radialGradient id="shadow__ID__"><stop offset="0" stop-color="#2E2140" stop-opacity=".32"/><stop offset="1" stop-color="#2E2140" stop-opacity="0"/></radialGradient>
  <linearGradient id="leaf__ID__" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9BE36A"/><stop offset="1" stop-color="#3FA34A"/></linearGradient>
</defs>
<ellipse data-rig="shadow" cx="200" cy="440" rx="140" ry="18" fill="url(#shadow__ID__)"/>
<g data-rig="root">
  <ellipse cx="200" cy="358" rx="112" ry="88" fill="url(#fur__ID__)"/>
  <path d="M96 340 C100 300 140 280 200 280 C260 280 300 300 304 340 C300 352 280 356 262 344 C240 330 160 330 138 344 C120 356 100 352 96 340Z" fill="url(#black__ID__)"/>
  <ellipse cx="146" cy="424" rx="42" ry="22" fill="url(#black__ID__)"/>
  <ellipse cx="254" cy="424" rx="42" ry="22" fill="url(#black__ID__)"/>
  <g fill="#7A6A8A" opacity=".7"><ellipse cx="140" cy="432" rx="12" ry="7"/><ellipse cx="260" cy="432" rx="12" ry="7"/></g>
  <g data-rig="arm-l" data-px="140" data-py="330"><ellipse cx="138" cy="378" rx="26" ry="38" transform="rotate(16 138 378)" fill="url(#black__ID__)"/></g>
  <g data-rig="arm-r" data-px="260" data-py="330">
    <ellipse cx="262" cy="378" rx="26" ry="38" transform="rotate(-16 262 378)" fill="url(#black__ID__)"/>
    <g transform="translate(276 360) rotate(-30)"><rect x="-5" y="-70" width="10" height="80" rx="4" fill="#7CC46A"/><path d="M0 -40 C20 -50 34 -44 40 -34 C26 -30 12 -32 0 -40Z M0 -58 C-18 -70 -30 -66 -36 -56 C-22 -52 -10 -52 0 -58Z" fill="url(#leaf__ID__)"/></g>
  </g>
  <g data-rig="head" data-px="200" data-py="286">
    <g data-rig="ear-l" data-px="120" data-py="120"><circle cx="112" cy="104" r="44" fill="url(#black__ID__)"/><circle cx="112" cy="106" r="20" fill="#4A4A60"/></g>
    <g data-rig="ear-r" data-px="280" data-py="120"><circle cx="288" cy="104" r="44" fill="url(#black__ID__)"/><circle cx="288" cy="106" r="20" fill="#4A4A60"/></g>
    <ellipse cx="200" cy="196" rx="128" ry="104" fill="url(#fur__ID__)"/>
    <ellipse cx="170" cy="120" rx="44" ry="14" transform="rotate(-12 170 120)" fill="#fff" opacity=".8"/>
    <ellipse cx="148" cy="194" rx="38" ry="44" transform="rotate(26 148 194)" fill="url(#black__ID__)"/>
    <ellipse cx="252" cy="194" rx="38" ry="44" transform="rotate(-26 252 194)" fill="url(#black__ID__)"/>
    <ellipse cx="118" cy="240" rx="26" ry="15" fill="url(#blush__ID__)"/>
    <ellipse cx="282" cy="240" rx="26" ry="15" fill="url(#blush__ID__)"/>
    ${MASCOT_EYE(152, 196, 19, 23, 1)}
    ${MASCOT_EYE(248, 196, 19, 23, -1)}
    <ellipse cx="200" cy="234" rx="14" ry="9" fill="#2E2E40"/><ellipse cx="196" cy="231" rx="4" ry="2.5" fill="#fff" opacity=".6"/>
    <g data-rig="mouth-closed"><path d="M200 243 v5 M188 250 q6 6 12 0 q6 6 12 0" stroke="#3A3046" stroke-width="3.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>
    <g data-rig="mouth-open" data-px="200" data-py="248">
      <path d="M184 246 Q200 251 216 246 Q214 272 200 272 Q186 272 184 246Z" fill="#7A2E4E"/>
      <ellipse cx="200" cy="266" rx="8" ry="4.5" fill="#FF8AA6"/>
    </g>
  </g>
</g>
</svg>`,
  },

  penguin: {
    name: 'Pip',
    svg: `
<svg class="mascot-svg" viewBox="0 0 400 460" xmlns="http://www.w3.org/2000/svg" overflow="visible">
<defs>
  <radialGradient id="body__ID__" gradientUnits="userSpaceOnUse" cx="160" cy="160" r="340">
    <stop offset="0" stop-color="#5C7FC4"/><stop offset=".5" stop-color="#34508E"/><stop offset="1" stop-color="#1E2F5C"/>
  </radialGradient>
  <radialGradient id="belly__ID__" cx=".45" cy=".3" r=".85"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#E8EEFA"/></radialGradient>
  <linearGradient id="beak__ID__" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFCB45"/><stop offset="1" stop-color="#FF9A1F"/></linearGradient>
  <radialGradient id="eye__ID__" cx=".38" cy=".3" r=".85"><stop offset="0" stop-color="#4E6A9A"/><stop offset=".5" stop-color="#1A2440"/><stop offset="1" stop-color="#080C18"/></radialGradient>
  <radialGradient id="blush__ID__"><stop offset="0" stop-color="#FF7F9E" stop-opacity=".8"/><stop offset="1" stop-color="#FF7F9E" stop-opacity="0"/></radialGradient>
  <radialGradient id="shadow__ID__"><stop offset="0" stop-color="#2E2140" stop-opacity=".32"/><stop offset="1" stop-color="#2E2140" stop-opacity="0"/></radialGradient>
  <linearGradient id="hat__ID__" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FF6B8B"/><stop offset="1" stop-color="#E0446A"/></linearGradient>
</defs>
<ellipse data-rig="shadow" cx="200" cy="440" rx="120" ry="18" fill="url(#shadow__ID__)"/>
<g data-rig="root">
  <ellipse cx="160" cy="430" rx="34" ry="14" fill="url(#beak__ID__)"/>
  <ellipse cx="240" cy="430" rx="34" ry="14" fill="url(#beak__ID__)"/>
  <g data-rig="arm-l" data-px="102" data-py="250"><path d="M104 250 C70 290 62 350 76 380 C96 370 112 320 116 270 Z" fill="url(#body__ID__)"/></g>
  <g data-rig="arm-r" data-px="298" data-py="250"><path d="M296 250 C330 290 338 350 324 380 C304 370 288 320 284 270 Z" fill="url(#body__ID__)"/></g>
  <g data-rig="head" data-px="200" data-py="300">
    <path d="M200 60 C290 60 320 150 316 250 C312 360 290 426 200 430 C110 426 88 360 84 250 C80 150 110 60 200 60Z" fill="url(#body__ID__)"/>
    <path d="M200 130 C262 130 286 186 282 262 C278 350 256 414 200 416 C144 414 122 350 118 262 C114 186 138 130 200 130Z" fill="url(#belly__ID__)"/>
    <path d="M200 130 C240 130 262 150 272 176 C250 168 226 172 200 188 C174 172 150 168 128 176 C138 150 160 130 200 130Z" fill="url(#body__ID__)"/>
    <g data-rig="ear-l" data-px="200" data-py="70">
      <path d="M118 108 C130 40 270 40 282 108 C250 92 150 92 118 108Z" fill="url(#hat__ID__)"/>
      <path d="M116 108 C150 90 250 90 284 108 L286 124 C250 108 150 108 114 124 Z" fill="#FFF4E6"/>
      <circle cx="200" cy="40" r="22" fill="#FFF4E6"/>
    </g>
    <g data-rig="ear-r" data-px="200" data-py="70"></g>
    <ellipse cx="160" cy="80" rx="30" ry="10" transform="rotate(-14 160 80)" fill="#fff" opacity=".25"/>
    <ellipse cx="132" cy="244" rx="24" ry="14" fill="url(#blush__ID__)"/>
    <ellipse cx="268" cy="244" rx="24" ry="14" fill="url(#blush__ID__)"/>
    ${MASCOT_EYE(158, 206, 20, 24, 1)}
    ${MASCOT_EYE(242, 206, 20, 24, -1)}
    <g data-rig="mouth-closed"><path d="M180 236 Q200 230 220 236 Q210 256 200 256 Q190 256 180 236Z" fill="url(#beak__ID__)"/></g>
    <path d="M178 232 Q200 224 222 232 L214 243 Q200 239 186 243Z" fill="url(#beak__ID__)"/>
    <g data-rig="mouth-open" data-px="200" data-py="243">
      <path d="M186 246 Q200 242 214 246 Q210 272 200 272 Q190 272 186 246Z" fill="#7A2E3E"/>
      <path d="M184 258 Q200 286 216 258 L212 270 Q200 280 188 270Z" fill="url(#beak__ID__)"/>
    </g>
  </g>
</g>
</svg>`,
  },
});
