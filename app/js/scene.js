// Décor de fond de l'accueil : coucher de soleil sur un palais aux fenêtres dorées, pavés mouillés.
// Dessin vectoriel original (pas de photo), léger et fluide sur téléphone.

const rnd = (() => { let x = 7; return () => { x = (x * 16807) % 2147483647; return x / 2147483647; }; })();

function windows() {
  let out = '';
  const rows = [478, 528];
  for (const y of rows) {
    for (let x = 586; x < 1420; x += 30) {
      if (x > 940 && x < 1060) continue; // portique central
      const on = rnd() > 0.18;
      out += `<rect x="${x}" y="${y}" width="12" height="26" rx="2" fill="${on ? 'url(#win)' : '#2a1d16'}"/>`;
    }
  }
  return out;
}

function reflections() {
  let out = '';
  for (let x = 592; x < 1420; x += 30) {
    if (x > 940 && x < 1060) continue;
    if (rnd() < 0.35) continue;
    const h = 60 + rnd() * 120;
    out += `<rect x="${x - 2}" y="${612 + rnd() * 10}" width="${8 + rnd() * 6}" height="${h}" fill="url(#refl)" opacity="${0.25 + rnd() * 0.35}"/>`;
  }
  return out;
}

const lamp = (x, y, s = 1) => `
  <rect x="${x - 3 * s}" y="${y}" width="${6 * s}" height="${150 * s}" fill="#120c0a"/>
  <rect x="${x - 10 * s}" y="${y - 22 * s}" width="${20 * s}" height="${24 * s}" rx="${3 * s}" fill="#1a120e"/>
  <circle cx="${x}" cy="${y - 10 * s}" r="${70 * s}" fill="url(#glow)"/>
  <circle cx="${x}" cy="${y - 10 * s}" r="${7 * s}" fill="#ffe2a8"/>
  <rect x="${x - 5 * s}" y="${612}" width="${10 * s}" height="${200 * s}" fill="url(#refl)" opacity=".55"/>`;

const tree = (cx, cy, r, n) => Array.from({ length: n }, () => {
  const a = rnd() * Math.PI * 2, d = rnd() * r;
  return `<circle cx="${cx + Math.cos(a) * d}" cy="${cy + Math.sin(a) * d * 0.8}" r="${r * (0.12 + rnd() * 0.16)}"/>`;
}).join('');

export const SCENE = `<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#0d0914"/>
      <stop offset=".32" stop-color="#2a1626"/>
      <stop offset=".52" stop-color="#6b2c2a"/>
      <stop offset=".64" stop-color="#c2622c"/>
      <stop offset=".7" stop-color="#f2a24a"/>
    </linearGradient>
    <radialGradient id="sun" cx=".55" cy=".66" r=".45">
      <stop offset="0" stop-color="#ffd38a" stop-opacity=".95"/>
      <stop offset=".35" stop-color="#ff9a45" stop-opacity=".45"/>
      <stop offset="1" stop-color="#ff7a30" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="cloud"><stop offset="0" stop-color="#ff9b5a" stop-opacity=".55"/><stop offset="1" stop-color="#ff9b5a" stop-opacity="0"/></radialGradient>
    <radialGradient id="cloud2"><stop offset="0" stop-color="#5a2a4a" stop-opacity=".7"/><stop offset="1" stop-color="#5a2a4a" stop-opacity="0"/></radialGradient>
    <linearGradient id="win" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe0a0"/><stop offset="1" stop-color="#ff9e3d"/></linearGradient>
    <radialGradient id="glow"><stop offset="0" stop-color="#ffd58a" stop-opacity=".55"/><stop offset="1" stop-color="#ffb04a" stop-opacity="0"/></radialGradient>
    <linearGradient id="refl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffc46e" stop-opacity=".9"/><stop offset="1" stop-color="#ffc46e" stop-opacity="0"/></linearGradient>
    <linearGradient id="ground" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a1a14"/><stop offset=".25" stop-color="#140d0b"/><stop offset="1" stop-color="#060404"/></linearGradient>
    <radialGradient id="vignette" cx=".5" cy=".5" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".75"/></radialGradient>
    <pattern id="pave" width="34" height="14" patternUnits="userSpaceOnUse"><path d="M0 13 Q17 9 34 13 M17 0 V6" stroke="#ffffff" stroke-opacity=".05" fill="none"/></pattern>
  </defs>

  <rect width="1600" height="620" fill="url(#sky)"/>
  <rect width="1600" height="620" fill="url(#sun)"/>
  <ellipse cx="300" cy="230" rx="420" ry="70" fill="url(#cloud2)"/>
  <ellipse cx="1250" cy="170" rx="520" ry="80" fill="url(#cloud2)"/>
  <ellipse cx="620" cy="360" rx="380" ry="40" fill="url(#cloud)"/>
  <ellipse cx="1150" cy="330" rx="420" ry="46" fill="url(#cloud)"/>
  <ellipse cx="900" cy="250" rx="300" ry="30" fill="url(#cloud)" opacity=".7"/>

  <!-- Palais -->
  <g>
    <rect x="470" y="470" width="110" height="140" fill="#1b120f"/>
    <rect x="1420" y="470" width="120" height="140" fill="#1b120f"/>
    <rect x="560" y="440" width="880" height="170" fill="#21150f"/>
    <rect x="552" y="432" width="896" height="12" fill="#2d1c14"/>
    <rect x="930" y="380" width="140" height="70" fill="#24170f"/>
    <path d="M920 384 Q1000 270 1080 384 Z" fill="#26180f"/>
    <rect x="997" y="252" width="5" height="60" fill="#140c08"/>
    <rect x="1002" y="254" width="12" height="20" fill="#111"/><rect x="1014" y="254" width="12" height="20" fill="#f4c430"/><rect x="1026" y="254" width="12" height="20" fill="#d62828"/>
    <path d="M940 450 L1000 412 L1060 450 Z" fill="#2b1c13"/>
    ${[950, 970, 990, 1010, 1030, 1050].map((x) => `<rect x="${x - 3}" y="452" width="7" height="150" fill="#3a271a"/>`).join('')}
    <rect x="956" y="470" width="88" height="130" fill="url(#win)" opacity=".35"/>
    ${windows()}
    <rect x="500" y="490" width="12" height="24" rx="2" fill="url(#win)"/><rect x="530" y="490" width="12" height="24" rx="2" fill="url(#win)"/>
    <rect x="1450" y="490" width="12" height="24" rx="2" fill="url(#win)"/><rect x="1490" y="490" width="12" height="24" rx="2" fill="url(#win)"/>
  </g>

  <!-- Sol mouillé -->
  <rect y="606" width="1600" height="294" fill="url(#ground)"/>
  <rect y="606" width="1600" height="294" fill="url(#pave)"/>
  <rect x="930" y="612" width="140" height="160" fill="url(#refl)" opacity=".28"/>
  ${reflections()}

  <!-- Réverbères -->
  ${lamp(400, 470, 1)}${lamp(880, 520, .7)}${lamp(1120, 520, .7)}${lamp(1560, 460, 1.05)}

  <!-- Arbres -->
  <g fill="#070505" opacity=".92">${tree(40, 150, 230, 90)}<path d="M70 620 L78 330 Q90 260 120 220 M80 380 Q130 330 170 300" stroke="#070505" stroke-width="16" fill="none"/></g>
  <g fill="#0a0707" opacity=".9">${tree(1640, 260, 170, 60)}</g>

  <rect width="1600" height="900" fill="url(#vignette)"/>
</svg>`;
