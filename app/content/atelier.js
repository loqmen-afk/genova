// Atelier « Monte ton moteur » : un 4 cylindres en ligne assemblé en 4 étapes, réparties dans le parcours.
// Vue en coupe de côté (bas moteur, culasse, démarrage) et vue de face (distribution). Dessins originaux.

const MET = '#a7b0bb', MET_D = '#7b8592', EDGE = '#1a1e24', GOLD = '#e0b050';
const CYL = [75, 145, 215, 285];            // axes des 4 cylindres
const PAL = [40, 110, 180, 250, 320];       // paliers du vilebrequin
const AXIS = 240;                           // axe du vilebrequin
const up = (i) => i === 0 || i === 3;       // cylindres 1 et 4 en haut, 2 et 3 en bas

// ------------------------------------------------------------------ Vue de côté
const SIDE_BASE = `
  <rect x="30" y="110" width="300" height="165" rx="6" fill="#3a4049" stroke="${EDGE}" stroke-width="1.5"/>
  ${CYL.map((cx) => `<rect x="${cx - 28}" y="110" width="56" height="102" fill="#14171c"/>`).join('')}
  <rect x="38" y="212" width="284" height="56" rx="6" fill="#14171c"/>
  <text x="36" y="126" style="font:9px system-ui;fill:#9aa3ad">bloc-cylindres</text>
  ${CYL.map((cx, i) => `<text x="${cx}" y="206" text-anchor="middle" style="font:9px system-ui;fill:#5b636d">${i + 1}</text>`).join('')}`;

const SIDE_LAYERS = {
  cous: PAL.map((x) => `<path d="M${x - 9} ${AXIS} A9 9 0 0 1 ${x + 9} ${AXIS}" stroke="${GOLD}" stroke-width="4" fill="none"/>`).join(''),
  vil: `<rect x="14" y="${AXIS - 4}" width="332" height="8" fill="#9aa4b0" stroke="${EDGE}"/>
    ${PAL.map((x) => `<circle cx="${x}" cy="${AXIS}" r="7" fill="#b9c1ca" stroke="${EDGE}"/>`).join('')}
    ${CYL.map((cx, i) => up(i)
      ? `<path d="M${cx - 20} ${AXIS + 2} A20 20 0 0 0 ${cx + 20} ${AXIS + 2} Z" fill="${MET_D}" stroke="${EDGE}"/>`
      : `<path d="M${cx - 20} ${AXIS - 2} A20 20 0 0 1 ${cx + 20} ${AXIS - 2} Z" fill="${MET_D}" stroke="${EDGE}"/>`).join('')}
    <rect x="340" y="${AXIS - 9}" width="10" height="18" rx="2" fill="${MET}" stroke="${EDGE}"/>`,
  chap: PAL.map((x) => `<rect x="${x - 13}" y="${AXIS + 6}" width="26" height="12" rx="2" fill="${MET_D}" stroke="${EDGE}"/>`).join(''),
  pist: CYL.map((cx, i) => {
    const top = up(i) ? 118 : 154, pin = up(i) ? AXIS - 18 : AXIS + 18;
    return `<g class="${up(i) ? 'pA' : 'pB'}">
      <path d="M${cx - 6} ${top + 28} L${cx + 6} ${top + 28} L${cx + 4} ${pin} L${cx - 4} ${pin} Z" fill="${MET}" stroke="${EDGE}"/>
      <circle cx="${cx}" cy="${pin}" r="7" fill="#b9c1ca" stroke="${EDGE}"/>
      <rect x="${cx - 26}" y="${top}" width="52" height="40" rx="4" fill="#c4c9cf" stroke="${EDGE}"/>
      <path d="M${cx - 26} ${top + 6} H${cx + 26} M${cx - 26} ${top + 12} H${cx + 26} M${cx - 26} ${top + 18} H${cx + 26}" stroke="#6b7480" stroke-width="1.5"/>
      <circle cx="${cx}" cy="${top + 28}" r="4" fill="#e5e7ea" stroke="${EDGE}"/></g>`;
  }).join(''),
  joint: `<rect x="30" y="104" width="300" height="6" fill="#b9925a" stroke="${EDGE}"/>`,
  cul: `<rect x="30" y="52" width="300" height="52" rx="4" fill="#4a515c" stroke="${EDGE}" stroke-width="1.5"/>
    ${CYL.map((cx) => `<path d="M${cx - 24} 104 Q${cx} 88 ${cx + 24} 104 Z" fill="#14171c"/>
      <path d="M${cx - 12} 58 V94 M${cx + 12} 58 V94" stroke="#cfd5dc" stroke-width="2"/>
      <path d="M${cx - 18} 96 H${cx - 6} M${cx + 6} 96 H${cx + 18}" stroke="#cfd5dc" stroke-width="3"/>`).join('')}
    <text x="36" y="66" style="font:9px system-ui;fill:#cfd5dc">culasse</text>`,
  cams: `<path d="M30 44 H330" stroke="#9aa4b0" stroke-width="3"/>
    ${CYL.map((cx) => `<ellipse cx="${cx - 12}" cy="44" rx="6" ry="8" fill="#b9c1ca" stroke="${EDGE}"/><ellipse cx="${cx + 12}" cy="44" rx="6" ry="8" fill="#b9c1ca" stroke="${EDGE}"/>`).join('')}`,
  couv: `<path d="M34 52 V34 Q34 24 46 24 H314 Q326 24 326 34 V52 Z" fill="#2d3138" stroke="${EDGE}" stroke-width="1.5"/>
    <text x="180" y="44" text-anchor="middle" style="font:700 10px Georgia,serif;letter-spacing:.3em;fill:#e8b45a">GENOVA 16V</text>
    <circle cx="306" cy="24" r="7" fill="#e8b931" stroke="${EDGE}"/>`,
  boug: CYL.map((cx, k) => `<g data-k="${k}" class="lay"><path d="M${cx} 30 V92" stroke="#cfd5dc" stroke-width="3"/><rect x="${cx - 6}" y="12" width="12" height="20" rx="3" fill="#1c1f24" stroke="#e8b45a"/></g>`).join(''),
  cart: `<path d="M36 275 H324 L312 312 H48 Z" fill="#2d3138" stroke="${EDGE}" stroke-width="1.5"/><rect x="176" y="310" width="8" height="6" fill="${GOLD}"/><text x="56" y="298" style="font:9px system-ui;fill:#9aa3ad">carter d’huile</text>`,
  fire: CYL.map((cx, i) => `<circle cx="${cx}" cy="${up(i) ? 112 : 112}" r="16" class="fire f${i + 1}" fill="#ffb347"/>`).join(''),
  top: `<rect x="12" y="150" width="336" height="174" rx="12" fill="#0e1116" fill-opacity=".96" stroke="${GOLD}" stroke-opacity=".4"/>
    <text x="180" y="170" text-anchor="middle" style="font:700 11px system-ui;fill:#e0b050">Vue de dessus de la culasse</text>
    <rect x="25" y="186" width="310" height="114" rx="6" fill="#4a515c" stroke="${EDGE}"/>
    ${CYL.map((cx) => `<circle cx="${cx}" cy="245" r="24" fill="none" stroke="#2a3038" stroke-width="2" stroke-dasharray="4 3"/>`).join('')}
    <text x="30" y="316" style="font:9px system-ui;fill:#9aa3ad">distribution →</text>`,
};
const SIDE_ORDER = ['cous', 'vil', 'chap', 'pist', 'joint', 'cul', 'cams', 'couv', 'boug', 'cart', 'fire', 'top'];

// Vis de culasse (vue de dessus) et ordre de serrage en spirale depuis le centre
const HEAD_BOLTS = [[40, 205], [110, 205], [180, 205], [250, 205], [320, 205], [40, 285], [110, 285], [180, 285], [250, 285], [320, 285]];
const HEAD_ORDER = [2, 7, 1, 8, 3, 6, 0, 9, 4, 5];
const CAP_BOLTS = PAL.map((x) => [x, AXIS + 12]);
const CAP_ORDER = [2, 1, 3, 0, 4];

const P = (id, name, box, role) => ({ id, name, box, role });
const SIDE_PARTS = {
  cous: P('cous', 'Coussinets de palier', [20, 222, 320, 26], 'Surfaces lubrifiées où tourne le vilebrequin'),
  vil: P('vil', 'Vilebrequin', [10, 212, 344, 56], 'Transforme le va-et-vient des pistons en rotation'),
  chap: P('chap', 'Chapeaux de palier', [20, 240, 320, 26], 'Tiennent le vilebrequin dans le bloc'),
  pist: P('pist', 'Pistons et bielles (×4)', [40, 110, 280, 160], 'Reçoivent la poussée de la combustion'),
  joint: P('joint', 'Joint de culasse', [26, 96, 308, 20], 'Étanchéité entre bloc et culasse'),
  cul: P('cul', 'Culasse', [26, 48, 308, 60], 'Ferme les cylindres, porte soupapes et bougies'),
  cams: P('cams', 'Arbres à cames', [26, 32, 308, 24], 'Ouvrent les soupapes au bon moment'),
  couv: P('couv', 'Couvre-culasse', [30, 14, 300, 42], 'Ferme le haut moteur et garde l’huile dedans'),
  cart: P('cart', 'Carter d’huile', [30, 270, 300, 50], 'Réservoir d’huile sous le moteur'),
};

const side = (pre) => ({ w: 360, h: 330, base: SIDE_BASE, layers: SIDE_LAYERS, order: SIDE_ORDER, partsInfo: SIDE_PARTS, pre });

// ------------------------------------------------------------------ Vue de face (distribution)
const FRONT_BASE = `
  <rect x="60" y="40" width="180" height="80" rx="4" fill="#4a515c" stroke="${EDGE}" stroke-width="1.5"/>
  <rect x="60" y="120" width="180" height="170" rx="4" fill="#3a4049" stroke="${EDGE}" stroke-width="1.5"/>
  <path d="M144 18 H156 L150 28 Z" fill="${GOLD}"/><rect x="146" y="8" width="8" height="10" fill="${MET_D}"/>
  <path d="M144 226 H156 L150 236 Z" fill="${GOLD}"/>
  <text x="66" y="56" style="font:9px system-ui;fill:#cfd5dc">culasse</text><text x="66" y="136" style="font:9px system-ui;fill:#cfd5dc">bloc</text>`;
const pulley = (cx, cy, r, spokes) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#59616c" stroke="${EDGE}" stroke-width="1.5"/>
  <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#2a3038" stroke-width="4" stroke-dasharray="3 3"/>
  ${spokes ? [0, 120, 240].map((a) => `<path d="M${cx} ${cy} L${cx + Math.sin(a * Math.PI / 180) * (r - 8)} ${cy - Math.cos(a * Math.PI / 180) * (r - 8)}" stroke="#2a3038" stroke-width="5"/>`).join('') : ''}
  <circle cx="${cx}" cy="${cy}" r="5" fill="#cfd5dc"/>
  <path d="M${cx} ${cy - r} V${cy - r + 12}" stroke="${GOLD}" stroke-width="4"/>`;
const FRONT_LAYERS = {
  camP: `<g data-rot style="transform-box:view-box;transform-origin:150px 70px">${pulley(150, 70, 38, true)}</g>`,
  crankP: `<g data-rot style="transform-box:view-box;transform-origin:150px 262px">${pulley(150, 262, 22, false)}</g>`,
  pompe: `<circle cx="100" cy="175" r="14" fill="#59616c" stroke="${EDGE}" stroke-width="1.5"/><circle cx="100" cy="175" r="4" fill="#cfd5dc"/>`,
  belt: `<path d="M128 262 L86 175 L112 70 A38 38 0 0 1 188 70 L217 170 L172 262 A22 22 0 0 1 128 262 Z" stroke="#15181c" stroke-width="7" fill="none" stroke-linejoin="round"/>
    <path d="M128 262 L86 175 L112 70 A38 38 0 0 1 188 70 L217 170 L172 262 A22 22 0 0 1 128 262 Z" stroke="#3b4048" stroke-width="2" stroke-dasharray="2 4" fill="none"/>`,
  tend: `<path d="M205 170 L232 196" stroke="${MET_D}" stroke-width="6"/><circle cx="232" cy="196" r="4" fill="${GOLD}"/><circle cx="205" cy="170" r="12" fill="#cfd5dc" stroke="${EDGE}" stroke-width="1.5"/>`,
};
const FRONT_PARTS = {
  pompe: P('pompe', 'Pompe à eau', [82, 157, 36, 36], 'Fait circuler le liquide de refroidissement'),
  belt: P('belt', 'Courroie de distribution', [80, 28, 142, 260], 'Synchronise vilebrequin et arbre à cames'),
  tend: P('tend', 'Galet tendeur', [190, 155, 48, 48], 'Donne la bonne tension à la courroie'),
};

// ------------------------------------------------------------------ Les 4 étapes
export const STAGES = {
  bas: {
    id: 'bas', title: 'Atelier 1 · Le bas moteur', emoji: '🔩', ...side([]),
    intro: 'Le bloc-cylindres est sur le chevalet, retourné. Tu vas installer le vilebrequin puis les 4 pistons, comme un mécanicien qui refait un moteur.',
    distract: ['joint', 'cul'],
    steps: [
      { t: 'place', part: 'cous', do: 'Pose d’abord ce qui protège les paliers du bloc.', hint: 'Le vilebrequin ne tourne jamais directement sur le bloc : il lui faut des demi-coquilles lubrifiées.',
        x: 'Les <b>coussinets</b> se clipsent dans les paliers. Ils sont fins et tendres : c’est eux qui s’usent, pas le vilebrequin.' },
      { t: 'tap', spots: PAL.map((x) => [x, AXIS - 8]), do: 'Huile chaque coussinet (touche les 5 gouttes).',
        x: 'Au premier tour de moteur, la pompe n’a pas encore fait monter la pression : sans ce <b>film d’huile de montage</b>, les coussinets frotteraient à sec et seraient rayés.' },
      { t: 'place', part: 'vil', do: 'Pose la pièce qui va transformer le mouvement des pistons en rotation.', hint: 'Cherche l’arbre avec ses contrepoids.',
        x: 'Le <b>vilebrequin</b> repose sur ses 5 paliers. Ses contrepoids équilibrent la masse des pistons et des bielles.' },
      { t: 'place', part: 'chap', do: 'Referme les paliers.', hint: 'Il faut maintenant tenir le vilebrequin en place.',
        x: 'Chaque <b>chapeau</b> est numéroté et orienté : il retourne exactement à sa place.' },
      { t: 'bolts', bolts: CAP_BOLTS, order: CAP_ORDER, pass: 'Serrage au couple', do: 'Serre les chapeaux de palier : du centre vers l’extérieur.',
        hint: 'Commence par le palier du milieu, puis alterne de chaque côté en t’éloignant.',
        x: 'Serrer <b>du centre vers l’extérieur</b> répartit les efforts : l’alignement des paliers reste parfait et le vilebrequin ne se coince pas.' },
      { t: 'choice', q: 'Le serrage est fini. Que vérifie le mécanicien maintenant ?', a: 'Que le vilebrequin tourne librement à la main', w: ['Que la batterie est chargée', 'Que la peinture du bloc est sèche'],
        x: 'S’il force, un coussinet est mal posé ou un chapeau inversé : on démonte tout de suite, pas après le premier démarrage.' },
      { t: 'place', part: 'pist', do: 'Installe les 4 pistons avec leurs bielles (préparés comme dans l’exercice précédent).', hint: 'Ce qui coulisse dans les cylindres.',
        x: 'On les glisse par le haut avec un <b>collier à segments</b> qui comprime les segments, flèche du piston tournée vers la distribution. Les pistons 1 et 4 montent ensemble, 2 et 3 descendent.' },
      { t: 'choice', q: 'Avant d’introduire un piston, pourquoi décale-t-on les coupes des segments d’environ 120° ?', a: 'Pour que les gaz ne trouvent pas de passage par les coupes alignées', w: ['Pour équilibrer le poids du piston', 'Pour que le moteur soit plus silencieux'],
        x: 'Si les trois coupes étaient alignées, la compression fuirait dans le carter : perte de puissance et fumée.' },
    ],
    outro: '<p>Le <b>bas moteur</b> est monté : vilebrequin sur ses coussinets huilés, chapeaux serrés du centre vers l’extérieur, 4 pistons en place. Prochaine étape : fermer le haut avec la culasse.</p>',
  },

  haut: {
    id: 'haut', title: 'Atelier 2 · La culasse', emoji: '🧱', ...side(['cous', 'vil', 'chap', 'pist']),
    intro: 'Le bas moteur est prêt. Pose maintenant le joint et la culasse, puis serre les vis dans le bon ordre, en trois passages.',
    distract: ['couv', 'cart'],
    steps: [
      { t: 'choice', q: 'Avant de poser le joint de culasse, on…', a: 'Nettoie les surfaces et contrôle la planéité de la culasse', w: ['Met de la pâte à joint partout', 'Réutilise l’ancien joint s’il a l’air bon'],
        x: 'Une culasse qui a chauffé peut être <b>voilée</b> : on la contrôle à la règle et, si besoin, on la fait <b>surfacer</b> (rectifier).' },
      { t: 'place', part: 'joint', do: 'Pose la pièce qui assure l’étanchéité entre le bloc et la culasse.', hint: 'Une feuille fine, qui sépare compression, huile et eau.',
        x: 'Le <b>joint de culasse</b> se pose <b>à sec</b>, toujours <b>neuf</b>, dans le bon sens : inscription « TOP » ou « OBEN » vers la culasse.' },
      { t: 'place', part: 'cul', do: 'Pose la culasse sur ses goujons de centrage.', hint: 'Le gros bloc qui ferme le haut des cylindres.',
        x: 'La <b>culasse</b> se pose bien à plat, guidée par deux douilles de centrage, sans glisser sur le joint.' },
      { t: 'bolts', show: ['top'], key: 'head', bolts: HEAD_BOLTS, order: HEAD_ORDER, pass: '1er passage : 40 Nm', do: 'Serre les 10 vis de culasse (1er passage) : en spirale, en partant du centre.',
        hint: 'Commence par la vis du milieu en haut, puis celle du milieu en bas, et éloigne-toi en croisant d’un côté à l’autre.',
        x: 'La spirale depuis le centre chasse les déformations vers les bords : le joint est écrasé uniformément.' },
      { t: 'bolts', key: 'head', bolts: HEAD_BOLTS, order: HEAD_ORDER, pass: '2e passage : +90°', do: 'Deuxième passage : un quart de tour (+90°) sur chaque vis, dans le même ordre.',
        hint: 'Même ordre qu’au premier passage.', x: 'On ne serre plus au couple mais à l’<b>angle</b> : c’est plus précis, car on mesure l’allongement de la vis.' },
      { t: 'bolts', key: 'head', bolts: HEAD_BOLTS, order: HEAD_ORDER, pass: '3e passage : +90°', do: 'Dernier passage : encore +90°, toujours dans le même ordre.',
        hint: 'Toujours le même ordre.', x: 'Les vis sont maintenant étirées juste ce qu’il faut : elles agissent comme des ressorts très raides qui tiennent la culasse.' },
      { t: 'choice', hide: ['top'], q: 'Pourquoi des vis de culasse neuves à chaque remontage ?', a: 'Elles s’étirent au serrage à l’angle : elles sont à usage unique', w: ['Parce qu’elles rouillent très vite', 'Ce n’est pas utile, on peut les réutiliser'],
        x: 'Une vis déjà étirée ne tiendrait plus la bonne force : le joint finirait par claquer.' },
      { t: 'place', part: 'cams', do: 'Installe ce qui va ouvrir les soupapes.', hint: 'Les arbres avec des bosses (les cames).',
        x: 'Les <b>arbres à cames</b> se posent sur leurs paliers huilés ; leurs chapeaux se serrent eux aussi progressivement, pour ne pas les tordre.' },
    ],
    outro: '<p>Le moteur est fermé : joint neuf, culasse serrée en <b>spirale</b>, en <b>trois passages</b> (couple puis angle), arbres à cames en place. Il reste à <b>synchroniser</b> tout ça : c’est la distribution.</p>',
  },

  distri: {
    id: 'distri', title: 'Atelier 3 · Caler la distribution', emoji: '⛓️', w: 300, h: 330, base: FRONT_BASE, layers: FRONT_LAYERS,
    order: ['pompe', 'belt', 'camP', 'crankP', 'tend'], partsInfo: FRONT_PARTS, pre: ['camP', 'crankP'], distract: [],
    intro: 'Vue de face. Le vilebrequin (en bas) et l’arbre à cames (en haut) doivent être parfaitement synchronisés : c’est le calage.',
    steps: [
      { t: 'align', layer: 'crankP', start: 120, target: 0, do: 'Tourne le vilebrequin jusqu’à aligner son repère doré avec le repère fixe (PMH du cylindre 1).',
        x: 'Repère aligné : le piston n°1 est au <b>point mort haut</b>.' },
      { t: 'align', layer: 'camP', start: 240, target: 0, do: 'Tourne maintenant la poulie d’arbre à cames jusqu’à son repère.',
        x: 'Les deux repères sont alignés : on bloque souvent les poulies avec des <b>piges de calage</b> pour que rien ne bouge pendant la pose.' },
      { t: 'place', part: 'pompe', do: 'Pose d’abord la pièce entraînée par la courroie qui fait circuler le liquide de refroidissement.', hint: 'Elle fait circuler l’eau du moteur.',
        x: 'On change presque toujours la <b>pompe à eau</b> avec la courroie : si elle fuit plus tard, il faudrait tout redémonter.' },
      { t: 'place', part: 'belt', do: 'Installe la courroie.', hint: 'La pièce crantée qui relie les poulies.',
        x: 'On la pose en partant du vilebrequin, côté tendu, sans jamais la plier ni la tourner à l’envers.' },
      { t: 'place', part: 'tend', do: 'Pose la pièce qui met la courroie en tension.', hint: 'Une roulette montée sur un bras réglable.',
        x: 'Le <b>galet tendeur</b> a un index : on le règle jusqu’à ce que l’index soit dans sa fenêtre.' },
      { t: 'turn', do: 'Fais faire 2 tours complets au vilebrequin, à la main, pour vérifier.', x: 'Après 2 tours de vilebrequin, l’arbre à cames n’a fait qu’<b>un seul tour</b> (il tourne deux fois moins vite) et les repères retombent en face : le calage est bon.' },
      { t: 'choice', q: 'Si la courroie casse sur un moteur « à interférence »…', a: 'Les pistons tapent les soupapes : grosse casse moteur', w: ['Le moteur cale simplement, sans dégât', 'Seule la radio s’éteint'],
        x: 'C’est pourquoi on respecte le kilométrage <b>et</b> l’âge de remplacement de la courroie.' },
    ],
    outro: '<p>La distribution est calée : vilebrequin et arbre à cames sont synchronisés par la courroie, tendue au bon index. Dernière étape : les finitions et le <b>premier démarrage</b>.</p>',
  },

  final: {
    id: 'final', title: 'Atelier 4 · Finitions et premier démarrage', emoji: '🔥', ...side(['cous', 'vil', 'chap', 'pist', 'joint', 'cul', 'cams']),
    intro: 'Tout l’intérieur est monté. Ferme le moteur, pose l’allumage, fais le plein d’huile… et démarre-le.',
    distract: ['joint'],
    steps: [
      { t: 'place', part: 'couv', do: 'Ferme le haut du moteur.', hint: 'Le capot qui couvre les arbres à cames.',
        x: 'Le <b>couvre-culasse</b> retient l’huile projetée par les arbres à cames. Son joint est neuf.' },
      { t: 'tap', reveal: 'boug', spots: CYL.map((cx) => [cx, 22]), do: 'Visse les 4 bougies et pose leurs bobines (touche chaque cylindre).',
        x: 'Chaque bougie est serrée au couple, puis la <b>bobine-crayon</b> vient s’emboîter dessus.' },
      { t: 'place', part: 'cart', do: 'Ferme le bas du moteur.', hint: 'Le réservoir d’huile tout en bas.',
        x: 'Le <b>carter d’huile</b> ferme le bas moteur ; son bouchon de vidange reçoit un joint neuf.' },
      { t: 'tap', spots: [[306, 24]], do: 'Fais le plein d’huile par le bouchon (en jaune).', x: 'On met l’huile préconisée (norme constructeur, par exemple VW 504.00) et on vérifie à la jauge.' },
      { t: 'choice', q: 'Le niveau d’huile doit se situer…', a: 'Entre le mini et le maxi de la jauge', w: ['Le plus haut possible, au-dessus du maxi', 'Peu importe, la pompe s’adapte'],
        x: 'Trop d’huile est aussi mauvais que pas assez : le vilebrequin la bat en mousse et la pression chute.' },
      { t: 'run', do: 'Tout est prêt. Démarre ton moteur !',
        x: 'Ordre d’allumage <b>1-3-4-2</b> : chaque cylindre explose à son tour, un demi-tour de vilebrequin après le précédent.' },
    ],
    outro: '<p>🎉 Ton moteur tourne ! Tu l’as monté comme en atelier : <b>coussinets huilés</b>, <b>serrage du centre vers l’extérieur</b>, <b>joint neuf</b>, <b>culasse en spirale et à l’angle</b>, <b>distribution calée</b>, <b>bon niveau d’huile</b>.</p><p>Après une réfection, on laisse chauffer, on surveille fuites et pression d’huile, et on ménage le moteur les premiers kilomètres (rodage des segments).</p>',
  },
};
export const stageList = () => Object.values(STAGES);
