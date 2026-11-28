// Schémas de mécanique dessinés en SVG (originaux). Couleurs via les classes de .schema-fig (styles.css).
const T = (x, y, t, cls = 'lbl', a = 'start') => `<text x="${x}" y="${y}" class="${cls}" text-anchor="${a}">${t}</text>`;
const Ld = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="ln"/><circle cx="${x1}" cy="${y1}" r="2" class="acc"/>`;
const svg = (w, h, body, label, x0 = 0, extra = 0) => `<svg viewBox="${x0} 0 ${w + extra} ${h}" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
const fan = (cx, cy, r, cls) => `<g class="spin" style="transform-box:view-box;transform-origin:${cx}px ${cy}px">${[0, 60, 120, 180, 240, 300].map((a) =>
  `<path d="M${cx} ${cy} L${cx + r * Math.cos(a * Math.PI / 180)} ${cy + r * Math.sin(a * Math.PI / 180)} A${r} ${r} 0 0 1 ${cx + r * Math.cos((a + 35) * Math.PI / 180)} ${cy + r * Math.sin((a + 35) * Math.PI / 180)} Z" class="${cls}" opacity=".9"/>`).join('')}</g>`;

// 1. Le moteur en coupe
export const moteurCoupe = svg(360, 280, `
  <rect x="100" y="22" width="120" height="44" rx="6" class="part"/>
  <circle cx="132" cy="34" r="8" class="dark"/><circle cx="188" cy="34" r="8" class="dark"/>
  <rect x="155" y="18" width="10" height="34" class="acc" rx="2"/>
  <line x1="132" y1="42" x2="132" y2="76" stroke="currentColor" class="ln" style="stroke:var(--text);stroke-width:3"/>
  <line x1="188" y1="42" x2="188" y2="76" class="ln" style="stroke:var(--text);stroke-width:3"/>
  <ellipse cx="132" cy="78" rx="12" ry="3" class="metal"/><ellipse cx="188" cy="78" rx="12" ry="3" class="metal"/>
  <line x1="95" y1="66" x2="225" y2="66" style="stroke:var(--accent2);stroke-width:3"/>
  <path d="M105 66 V180 M215 66 V180" style="stroke:var(--text);stroke-width:3"/>
  <rect x="110" y="112" width="100" height="44" rx="4" class="metal"/>
  <line x1="110" y1="119" x2="210" y2="119" style="stroke:var(--surface);stroke-width:2"/>
  <line x1="110" y1="125" x2="210" y2="125" style="stroke:var(--surface);stroke-width:2"/>
  <circle cx="160" cy="140" r="6" class="dark"/>
  <line x1="160" y1="140" x2="178" y2="222" style="stroke:#8c96a3;stroke-width:12;stroke-linecap:round"/>
  <circle cx="160" cy="230" r="30" class="part"/><circle cx="178" cy="222" r="7" class="dark"/><circle cx="160" cy="230" r="6" class="acc"/>
  <path d="M90 180 V258 Q90 270 102 270 H218 Q230 270 230 258 V180" class="part" style="fill:none"/>
  <path d="M95 252 H225 V262 Q225 266 220 266 H100 Q95 266 95 262 Z" class="oil" opacity=".7"/>
  ${Ld(188, 34, 262, 28)}${T(266, 31, 'Arbres à cames')}
  ${Ld(160, 22, 262, 50)}${T(266, 53, 'Bougie')}
  ${Ld(212, 66, 262, 72)}${T(266, 75, 'Joint de culasse')}
  ${Ld(188, 80, 262, 96)}${T(266, 99, 'Soupape d’échappement')}
  ${Ld(210, 122, 262, 122)}${T(266, 125, 'Segments')}
  ${Ld(205, 145, 262, 146)}${T(266, 149, 'Piston')}
  ${Ld(172, 195, 262, 185)}${T(266, 188, 'Bielle')}
  ${Ld(185, 238, 262, 228)}${T(266, 231, 'Vilebrequin')}
  ${Ld(200, 262, 262, 262)}${T(266, 265, 'Carter d’huile')}
  ${Ld(110, 40, 58, 30)}${T(54, 33, 'Culasse', 'lbl', 'end')}
  ${Ld(132, 80, 58, 70)}${T(54, 73, 'Soupape', 'lbl', 'end')}${T(54, 85, 'd’admission', 'lbl', 'end')}
  ${Ld(105, 100, 58, 112)}${T(54, 115, 'Cylindre', 'lbl', 'end')}
  ${Ld(92, 200, 58, 200)}${T(54, 203, 'Bloc moteur', 'lbl', 'end')}
`, 'Moteur en coupe : culasse, soupapes, piston, bielle, vilebrequin', -20, 80);

// 2. Le cycle à 4 temps
const panel = (i, name, dir, pistonY, adm, ech, extra) => {
  const x = 8 + i * 88;
  return `<g>
    <rect x="${x + 12}" y="40" width="64" height="110" class="part" style="fill:none"/>
    <rect x="${x + 8}" y="28" width="72" height="14" class="part"/>
    <line x1="${x + 28}" y1="20" x2="${x + 28}" y2="${adm ? 50 : 42}" style="stroke:var(--text);stroke-width:2.5"/>
    <ellipse cx="${x + 28}" cy="${adm ? 51 : 43}" rx="9" ry="2.5" class="${adm ? 'cool' : 'metal'}"/>
    <line x1="${x + 60}" y1="20" x2="${x + 60}" y2="${ech ? 50 : 42}" style="stroke:var(--text);stroke-width:2.5"/>
    <ellipse cx="${x + 60}" cy="${ech ? 51 : 43}" rx="9" ry="2.5" class="${ech ? 'hot' : 'metal'}"/>
    ${extra}
    <rect x="${x + 15}" y="${pistonY}" width="58" height="26" rx="3" class="metal"/>
    <line x1="${x + 44}" y1="${pistonY + 20}" x2="${x + 44}" y2="160" style="stroke:#8c96a3;stroke-width:7"/>
    ${T(x + 44, 182, `${i + 1}. ${name}`, 'lbl', 'middle')}
    ${T(x + 44, 198, dir, 'lbl-a', 'middle')}
  </g>`;
};
export const cycle4T = svg(360, 210, `
  ${T(180, 14, 'Bleu : admission ouverte · Orange : échappement ouvert', 'lbl-s', 'middle')}
  ${panel(0, 'Admission', '↓ il descend', 110, true, false, '<rect x="27" y="56" width="56" height="52" class="cool" opacity=".25"/><path d="M20 22 Q30 40 36 56" class="flow-cool"/>')}
  ${panel(1, 'Compression', '↑ il monte', 56, false, false, '<rect x="115" y="44" width="56" height="12" class="cool" opacity=".5"/>')}
  ${panel(2, 'Combustion', '↓ il est poussé', 104, false, false, '<path d="M220 46 l6 14 l12-8 l-4 14 l14 4 l-14 6 l6 12 l-14-6 l-6 12 l-4-14 l-14 2 l10-10 l-8-10 l14 2 z" class="hot"/>')}
  ${panel(3, 'Échappement', '↑ il chasse', 56, false, true, '<path d="M330 50 Q336 34 342 20" class="flow-hot"/>')}
`, 'Les 4 temps : admission, compression, combustion, échappement');

// 3. La distribution par courroie
export const distribution = svg(340, 240, `
  <path d="M84 52 L104 126 L150 196 Q170 222 192 196 L268 122 Q272 112 262 104 L256 52 Q240 22 230 24 L116 24 Q90 26 84 52 Z" style="fill:none;stroke:var(--accent);stroke-width:7;stroke-linejoin:round;opacity:.85"/>
  <path d="M84 52 L104 126 L150 196 Q170 222 192 196 L268 122 Q272 112 262 104 L256 52 Q240 22 230 24 L116 24 Q90 26 84 52 Z" class="flow" style="stroke:var(--surface)"/>
  <circle cx="114" cy="52" r="28" class="part"/>${fan(114, 52, 14, 'dark')}
  <circle cx="230" cy="52" r="28" class="part"/>${fan(230, 52, 14, 'dark')}
  <circle cx="170" cy="196" r="24" class="part"/>${fan(170, 196, 12, 'dark')}
  <circle cx="262" cy="120" r="11" class="acc2"/>
  <circle cx="114" cy="128" r="15" class="cool" opacity=".8"/>
  ${T(114, 98, 'Arbre à cames', 'lbl', 'middle')}${T(114, 110, 'admission', 'lbl-s', 'middle')}
  ${T(230, 98, 'Arbre à cames', 'lbl', 'middle')}${T(230, 110, 'échappement', 'lbl-s', 'middle')}
  ${T(170, 236, 'Pignon de vilebrequin', 'lbl', 'middle')}
  ${Ld(268, 122, 290, 150)}${T(292, 160, 'Galet', 'lbl')}${T(292, 172, 'tendeur', 'lbl')}
  ${Ld(104, 136, 40, 168)}${T(10, 180, 'Pompe à eau', 'lbl')}
  ${Ld(222, 162, 262, 200)}${T(266, 210, 'Courroie', 'lbl-a')}
`, 'Distribution par courroie : arbres à cames, vilebrequin, galet tendeur, pompe à eau');

// 4. Le turbo
export const turbo = svg(360, 230, `
  <rect x="20" y="80" width="100" height="90" rx="8" class="part"/>
  ${[0, 1, 2, 3].map((k) => `<circle cx="${40 + k * 20}" cy="125" r="8" class="metal"/>`).join('')}
  ${T(70, 188, 'Moteur', 'lbl', 'middle')}
  <path d="M120 150 H178" class="flow-hot"/>
  <circle cx="200" cy="160" r="24" class="part"/>${fan(200, 160, 18, 'hot')}
  <path d="M224 160 H340" class="flow-hot"/>${T(340, 152, 'Échappement →', 'lbl-s', 'end')}
  <line x1="200" y1="136" x2="200" y2="94" style="stroke:var(--text);stroke-width:5"/>
  <circle cx="200" cy="70" r="24" class="part"/>${fan(200, 70, 18, 'cool')}
  <path d="M340 70 H224" class="flow-cool"/>${T(340, 86, '← Air frais (filtre)', 'lbl-s', 'end')}
  <path d="M176 70 Q140 70 140 30 H270" class="flow-cool"/>
  <rect x="262" y="12" width="70" height="34" rx="4" class="cool" opacity=".35"/>
  ${[0, 1, 2, 3, 4, 5].map((k) => `<line x1="${270 + k * 10}" y1="14" x2="${270 + k * 10}" y2="44" style="stroke:var(--text);opacity:.4"/>`).join('')}
  ${T(297, 58, 'Intercooler', 'lbl', 'middle')}
  <path d="M262 36 Q60 36 60 80" class="flow-cool"/>
  ${T(208, 118, 'Axe commun', 'lbl-s')}
  ${Ld(176, 160, 150, 205)}${T(150, 218, 'Turbine (gaz chauds)', 'lbl', 'middle')}
  ${Ld(224, 78, 280, 100)}${T(282, 104, 'Compresseur', 'lbl')}
  <rect x="226" y="176" width="16" height="10" class="acc2"/>${Ld(242, 182, 280, 200)}${T(282, 204, 'Wastegate', 'lbl')}
`, 'Turbocompresseur : turbine, compresseur, intercooler, wastegate');

// 5. Injection diesel common rail
export const commonRail = svg(360, 230, `
  <rect x="10" y="170" width="70" height="44" rx="6" class="part"/>${T(45, 196, 'Réservoir', 'lbl', 'middle')}
  <path d="M80 190 H190" class="flow2"/>
  <rect x="190" y="172" width="70" height="38" rx="5" class="metal"/>${T(225, 195, 'Pompe HP', 'lbl', 'middle')}
  <path d="M225 172 V96" class="flow"/>
  <rect x="80" y="74" width="200" height="22" rx="11" class="acc" opacity=".85"/>${T(180, 89, 'RAMPE COMMUNE (rail)', 'lbl', 'middle')}
  ${[0, 1, 2, 3].map((k) => `<path d="M${100 + k * 50} 96 V118" class="flow"/><rect x="${92 + k * 50}" y="118" width="16" height="28" rx="3" class="dark"/><path d="M${100 + k * 50} 146 l-6 12 h12 z" class="acc"/>`).join('')}
  ${T(180, 66, '4 injecteurs pilotés électriquement', 'lbl-s', 'middle')}
  <rect x="272" y="120" width="80" height="44" rx="6" class="part"/>${T(312, 140, 'Calculateur', 'lbl', 'middle')}${T(312, 154, '(ECU)', 'lbl-s', 'middle')}
  <path d="M272 140 Q262 140 258 134" style="stroke:var(--accent2);stroke-dasharray:3 3;fill:none"/>
  <path d="M260 190 Q300 196 312 164" style="stroke:var(--accent2);stroke-dasharray:3 3;fill:none"/>
  ${T(180, 30, 'Pression dans la rampe : de 1 000 à plus de 2 000 bar', 'lbl-a', 'middle')}
  ${T(180, 48, '(un pneu de voiture : environ 2,5 bar)', 'lbl-s', 'middle')}
`, 'Injection common rail : réservoir, pompe haute pression, rampe, injecteurs, calculateur');

// 6. Lubrification
export const lubrification = svg(360, 250, `
  <rect x="40" y="200" width="270" height="34" rx="8" class="oil" opacity=".75"/>${T(175, 222, 'Carter d’huile', 'lbl', 'middle')}
  <circle cx="80" cy="206" r="8" class="dark"/>${Ld(80, 206, 30, 180)}${T(8, 175, 'Crépine', 'lbl')}
  <path d="M80 198 V170" class="flow-oil"/>
  <rect x="62" y="146" width="40" height="24" rx="4" class="metal"/>${T(82, 140, 'Pompe', 'lbl', 'middle')}
  <path d="M102 158 H132" class="flow-oil"/>
  <rect x="132" y="142" width="30" height="34" rx="6" class="dark"/>${T(147, 192, 'Filtre', 'lbl', 'middle')}
  <path d="M147 142 V110 H300" class="flow-oil"/>${T(240, 104, 'Rampe principale', 'lbl-s', 'middle')}
  <path d="M190 110 V130" class="flow-oil"/><path d="M230 110 V130" class="flow-oil"/>
  ${T(210, 146, 'Paliers du vilebrequin', 'lbl', 'middle')}
  <path d="M175 110 V40 H260" class="flow-oil"/>
  <rect x="160" y="22" width="120" height="18" rx="4" class="part"/>${T(220, 35, 'Arbres à cames, culasse', 'lbl', 'middle')}
  <path d="M300 110 V80" class="flow-oil"/><circle cx="300" cy="66" r="14" class="part"/>${T(300, 70, 'Turbo', 'lbl-s', 'middle')}
  <path d="M320 70 Q340 140 300 200" style="stroke:#e8b931;stroke-dasharray:2 5;fill:none;opacity:.7"/>${T(345, 150, 'retour', 'lbl-s', 'end')}
`, 'Circuit de lubrification : carter, crépine, pompe, filtre, rampe, paliers, culasse, turbo');

// 7. Refroidissement
export const refroidissement = svg(360, 240, `
  <rect x="110" y="70" width="120" height="90" rx="10" class="part"/>${T(170, 120, 'Moteur', 'lbl', 'middle')}
  <rect x="270" y="50" width="70" height="140" rx="6" class="part"/>
  ${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((k) => `<line x1="272" y1="${58 + k * 11}" x2="338" y2="${58 + k * 11}" style="stroke:var(--muted);opacity:.5"/>`).join('')}
  ${T(305, 206, 'Radiateur', 'lbl', 'middle')}
  <circle cx="305" cy="120" r="22" class="part" opacity=".7"/>${fan(305, 120, 18, 'dark')}${T(305, 225, '+ ventilateur', 'lbl-s', 'middle')}
  <rect x="236" y="74" width="20" height="16" rx="3" class="acc2"/>${Ld(246, 74, 246, 40)}${T(246, 34, 'Thermostat', 'lbl', 'middle')}
  <path d="M230 82 H236 M256 82 H272" class="flow-hot"/>
  <path d="M272 180 Q200 210 130 182" class="flow-cool"/>
  <circle cx="122" cy="176" r="12" class="cool"/>${Ld(110, 180, 60, 200)}${T(10, 214, 'Pompe à eau', 'lbl')}
  <rect x="150" y="10" width="60" height="30" rx="5" class="cool" opacity=".45"/>${T(180, 28, 'Vase', 'lbl', 'middle')}${T(180, 54, 'd’expansion', 'lbl-s', 'middle')}
  <rect x="10" y="80" width="60" height="44" rx="5" class="hot" opacity=".4"/>${T(40, 100, 'Chauffage', 'lbl', 'middle')}${T(40, 113, 'habitacle', 'lbl-s', 'middle')}
  <path d="M110 92 H70 M70 112 H110" class="flow-hot"/>
  ${T(180, 236, 'Orange : liquide chaud · Bleu : liquide refroidi', 'lbl-s', 'middle')}
`, 'Circuit de refroidissement : pompe à eau, thermostat, radiateur, vase d’expansion, chauffage');

// 8. Embrayage
export const embrayage = svg(360, 230, `
  <line x1="0" y1="115" x2="60" y2="115" style="stroke:var(--text);stroke-width:8"/>${T(8, 104, 'Vilebrequin', 'lbl-s')}
  <rect x="60" y="30" width="20" height="170" rx="4" class="metal"/>
  <rect x="86" y="45" width="10" height="140" rx="3" class="acc"/>
  <rect x="100" y="40" width="18" height="150" rx="4" class="metal"/>
  <path d="M118 50 L150 108 M118 180 L150 122" style="stroke:var(--text);stroke-width:4"/>
  <rect x="150" y="100" width="24" height="30" rx="4" class="dark"/>
  <path d="M190 60 L170 108" style="stroke:var(--accent2);stroke-width:5"/>
  <line x1="91" y1="115" x2="350" y2="115" style="stroke:var(--accent);stroke-width:6"/>${T(350, 106, 'Arbre vers la boîte →', 'lbl-s', 'end')}
  ${Ld(70, 30, 40, 18)}${T(4, 14, 'Volant moteur', 'lbl')}
  ${Ld(91, 190, 60, 215)}${T(10, 228, 'Disque (garnitures)', 'lbl')}
  ${Ld(110, 40, 140, 18)}${T(144, 16, 'Mécanisme (plateau de pression)', 'lbl')}
  ${Ld(135, 70, 210, 44)}${T(214, 47, 'Diaphragme (ressort)', 'lbl')}
  ${Ld(162, 130, 205, 165)}${T(209, 168, 'Butée', 'lbl')}
  ${Ld(185, 70, 250, 80)}${T(254, 83, 'Fourchette', 'lbl')}
  ${T(230, 200, 'Pédale relâchée : disque pincé', 'lbl-a', 'middle')}${T(230, 214, '= moteur relié aux roues', 'lbl-s', 'middle')}
`, 'Embrayage : volant moteur, disque, mécanisme, diaphragme, butée, fourchette');

// 9. Boîte DSG à double embrayage
export const dsg = svg(360, 230, `
  <rect x="20" y="50" width="34" height="130" rx="6" class="acc" opacity=".8"/>${T(37, 44, 'K1', 'lbl', 'middle')}
  <rect x="60" y="70" width="26" height="90" rx="6" class="acc2" opacity=".9"/>${T(73, 64, 'K2', 'lbl', 'middle')}
  <line x1="54" y1="100" x2="340" y2="100" style="stroke:var(--accent);stroke-width:7"/>
  <line x1="86" y1="128" x2="300" y2="128" style="stroke:var(--accent2);stroke-width:7"/>
  ${[['1', 120], ['3', 170], ['5', 220], ['7', 270]].map(([g, x]) => `<rect x="${x - 12}" y="78" width="24" height="18" rx="3" class="acc"/>${T(x, 91, g, 'lbl', 'middle')}`).join('')}
  ${[['2', 130], ['4', 180], ['6', 230], ['R', 280]].map(([g, x]) => `<rect x="${x - 12}" y="133" width="24" height="18" rx="3" class="acc2"/>${T(x, 146, g, 'lbl', 'middle')}`).join('')}
  ${T(200, 30, 'Arbre 1 (K1) : rapports impairs 1-3-5-7', 'lbl-a', 'middle')}
  ${T(200, 180, 'Arbre 2 (K2) : rapports pairs 2-4-6 et marche arrière', 'lbl', 'middle')}
  ${T(180, 210, 'Le rapport suivant est déjà engagé sur l’autre arbre :', 'lbl-s', 'middle')}
  ${T(180, 224, 'on passe d’un embrayage à l’autre en quelques millisecondes', 'lbl-s', 'middle')}
`, 'Boîte à double embrayage : K1 pour les rapports impairs, K2 pour les pairs');

// 10. Frein à disque
export const frein = svg(360, 240, `
  <circle cx="140" cy="125" r="90" class="metal"/>
  ${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((k) => `<line x1="${140 + 62 * Math.cos(k * Math.PI / 6)}" y1="${125 + 62 * Math.sin(k * Math.PI / 6)}" x2="${140 + 84 * Math.cos(k * Math.PI / 6)}" y2="${125 + 84 * Math.sin(k * Math.PI / 6)}" style="stroke:var(--surface);stroke-width:2;opacity:.6"/>`).join('')}
  <circle cx="140" cy="125" r="40" class="dark"/>
  ${[0, 1, 2, 3, 4].map((k) => `<circle cx="${140 + 22 * Math.cos(k * 2 * Math.PI / 5)}" cy="${125 + 22 * Math.sin(k * 2 * Math.PI / 5)}" r="5" class="part"/>`).join('')}
  <path d="M200 50 Q250 60 254 125 Q250 190 200 200 L190 180 Q226 170 228 125 Q226 80 190 70 Z" class="acc2"/>
  <rect x="214" y="92" width="10" height="66" rx="3" class="hot"/>
  <path d="M254 125 H320 V30 H340" style="stroke:var(--accent);stroke-width:3;fill:none"/>
  ${T(340, 22, 'Liquide de frein', 'lbl-a', 'end')}${T(340, 46, '(vient du maître-cylindre)', 'lbl-s', 'end')}
  ${Ld(80, 90, 30, 40)}${T(8, 34, 'Disque', 'lbl')}
  ${Ld(140, 125, 40, 215)}${T(8, 228, 'Moyeu (fixation roue)', 'lbl')}
  ${Ld(250, 170, 290, 200)}${T(294, 204, 'Étrier', 'lbl')}
  ${Ld(219, 150, 290, 170)}${T(294, 174, 'Plaquette', 'lbl')}
`, 'Frein à disque : disque, étrier, plaquettes, liquide de frein');

// 11. Lire un pneu
export const pneu = svg(360, 220, `
  <text x="180" y="62" text-anchor="middle" style="font:800 34px system-ui;fill:var(--text);letter-spacing:2px">
    <tspan style="fill:var(--accent)">205</tspan>/<tspan style="fill:var(--accent2)">55</tspan> <tspan style="fill:#4aa8ff">R</tspan><tspan style="fill:#e8b931">16</tspan> <tspan style="fill:#ff7a45">91</tspan><tspan style="fill:#a3e635">V</tspan></text>
  ${T(16, 104, '205', 'lbl-a')}${T(56, 104, 'largeur du pneu en millimètres', 'lbl')}
  ${T(16, 124, '55', 'lbl')}${T(56, 124, 'hauteur du flanc = 55 % de la largeur', 'lbl')}
  ${T(16, 144, 'R', 'lbl')}${T(56, 144, 'structure radiale (presque tous les pneus)', 'lbl')}
  ${T(16, 164, '16', 'lbl')}${T(56, 164, 'diamètre de la jante en pouces', 'lbl')}
  ${T(16, 184, '91', 'lbl')}${T(56, 184, 'indice de charge : 615 kg maximum par pneu', 'lbl')}
  ${T(16, 204, 'V', 'lbl')}${T(56, 204, 'indice de vitesse : 240 km/h maximum', 'lbl')}
`, 'Lire un pneu : 205/55 R16 91V');

// 12. Le numéro de châssis (VIN)
export const vin = svg(360, 236, `
  ${'WVWZZZAUZLW123456'.split('').map((ch, k) => `<rect x="${8 + k * 20.5}" y="40" width="18" height="30" rx="3" class="${k < 3 ? 'acc' : k === 9 ? 'acc2' : 'part'}" ${k < 3 || k === 9 ? 'opacity=".9"' : ''}/>${T(17 + k * 20.5, 61, ch, 'lbl', 'middle')}`).join('')}
  ${T(180, 24, 'Le VIN : 17 caractères, frappé sur la carrosserie et sur le certificat', 'lbl-s', 'middle')}
  <path d="M10 76 V84 H68 V76" class="ln"/>${T(39, 98, 'WMI', 'lbl-a', 'middle')}${T(39, 111, 'marque', 'lbl-s', 'middle')}
  <path d="M71 76 V84 H191 V76" class="ln"/>${T(131, 98, 'VDS', 'lbl', 'middle')}${T(131, 111, 'modèle, moteur…', 'lbl-s', 'middle')}
  <path d="M195 76 V84 H211 V76" class="ln"/>${T(203, 98, '10e', 'lbl', 'middle')}${T(203, 111, 'année', 'lbl-s', 'middle')}
  <path d="M216 76 V84 H355 V76" class="ln"/>${T(285, 98, 'Usine + n° de série', 'lbl', 'middle')}
  ${T(12, 138, 'WVW = Volkswagen · WAU = Audi · WBA = BMW', 'lbl')}${T(12, 154, 'VSS = Seat · TMB = Skoda', 'lbl')}
  ${T(12, 176, 'Année (10e) : A=2010 B=2011 C=2012 D=2013 E=2014', 'lbl-s')}${T(12, 190, 'F=2015 G=2016 H=2017 J=2018 K=2019 L=2020', 'lbl-s')}
  ${T(12, 204, 'M=2021 N=2022 P=2023 R=2024 S=2025 T=2026', 'lbl-s')}
  ${T(12, 224, 'Ici « L » : année modèle 2020', 'lbl-a')}
`, 'Le numéro VIN décomposé');

// 13. Dépollution
export const depollution = svg(360, 220, `
  <rect x="10" y="80" width="70" height="60" rx="8" class="part"/>${T(45, 114, 'Moteur', 'lbl', 'middle')}
  <path d="M80 110 H110" class="flow-hot"/>
  <rect x="110" y="94" width="50" height="32" rx="14" class="metal"/>${T(135, 150, 'Catalyseur', 'lbl', 'middle')}${T(135, 162, 'CO, HC → CO₂ + H₂O', 'lbl-s', 'middle')}
  <path d="M160 110 H180" class="flow-hot"/>
  <rect x="180" y="92" width="50" height="36" rx="10" class="dark"/>${T(205, 76, 'FAP', 'lbl', 'middle')}${T(205, 88, 'piège les suies', 'lbl-s', 'middle')}
  <path d="M230 110 H254" class="flow-hot"/>
  <circle cx="254" cy="96" r="6" class="cool"/>${T(254, 82, 'AdBlue', 'lbl-a', 'middle')}
  <rect x="262" y="94" width="44" height="32" rx="10" class="metal"/>${T(284, 150, 'SCR', 'lbl', 'middle')}${T(284, 162, 'NOx → N₂ + H₂O', 'lbl-s', 'middle')}
  <path d="M306 110 H350" class="flow-hot"/>
  <path d="M60 80 Q60 30 30 30 Q10 30 14 80" class="flow2"/>${T(40, 22, 'Vanne EGR : recircule une partie des gaz', 'lbl-s')}
  ${T(180, 200, 'Ordre typique sur un diesel récent (Euro 6)', 'lbl-s', 'middle')}
`, 'Ligne de dépollution : catalyseur, FAP, AdBlue et SCR, vanne EGR');

// 14. Traction, propulsion, intégrale
const car = (x, label, front, rear) => `
  <rect x="${x + 20}" y="30" width="60" height="140" rx="18" class="part"/>
  <rect x="${x + 34}" y="40" width="32" height="26" rx="4" class="dark"/>
  ${[[x + 8, 44, front], [x + 80, 44, front], [x + 8, 126, rear], [x + 80, 126, rear]].map(([wx, wy, on]) => `<rect x="${wx}" y="${wy}" width="12" height="28" rx="3" class="${on ? 'acc' : 'metal'}"/>`).join('')}
  ${front ? `<path d="M${x + 50} 66 V56 M${x + 20} 58 H${x + 80}" class="stroke-acc"/>` : ''}
  ${rear ? `<path d="M${x + 50} 66 V140 M${x + 20} 140 H${x + 80}" class="stroke-acc"/>` : ''}
  ${T(x + 50, 192, label, 'lbl', 'middle')}`;
export const transmission = svg(360, 210, `
  ${car(10, 'Traction', true, false)}${car(130, 'Propulsion', false, true)}${car(250, 'Intégrale (4x4)', true, true)}
  ${T(180, 14, 'Vue de dessus · roues motrices en couleur · moteur à l’avant', 'lbl-s', 'middle')}
`, 'Traction, propulsion et transmission intégrale');
