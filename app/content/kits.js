// Kits « Monte-le » : une pièce décomposée en composants.
// 1) on découvre chaque composant (rôle + fonctionnement), 2) on les empile dans le bon ordre,
// 3) on dit à quoi sert chacun. Dessins vectoriels originaux.
//
// parts : dans l'ordre de dessin (du fond vers l'avant). stack : groupes à poser dans l'ordre ;
// à l'intérieur d'un groupe, l'ordre est libre. box : cadre de la miniature [x, y, largeur, hauteur].

const MET = '#a7b0bb', MET_D = '#6f7884', EDGE = '#20252c', COPPER = '#c7793b', GOLD = '#e0b050', CERAM = '#eeebe4';
const threads = (x1, x2, y1, y2, step = 6) => {
  let d = '';
  for (let y = y1; y < y2; y += step) d += `M${x1} ${y} L${x2} ${y + 4} `;
  return `<path d="${d}" stroke="${MET_D}" stroke-width="1.4" fill="none"/>`;
};

// ------------------------------------------------------------------ BOUGIE
const bougie = {
  id: 'bougie', title: 'La bougie d’allumage', emoji: '⚡', w: 200, h: 320,
  intro: 'Une petite pièce, six composants. Découvre-les, puis assemble la bougie du cœur vers l’extérieur.',
  rule: 'On construit du cœur vers l’extérieur : d’abord ce qui conduit le courant, puis ce qui l’isole, puis le corps qui tient le tout, et enfin les finitions (masse, joint, borne).',
  parts: [
    { id: 'electrode', name: 'Électrode centrale', box: [78, 56, 44, 240],
      svg: `<rect x="97" y="66" width="6" height="212" rx="2" fill="${COPPER}" stroke="${EDGE}"/><rect x="96" y="274" width="8" height="10" rx="1" fill="#dfe3e8" stroke="${EDGE}"/>`,
      role: 'Amène la haute tension jusqu’à l’étincelle',
      how: 'Une tige à âme de cuivre (bon conducteur, elle évacue aussi la chaleur) terminée par une pointe en nickel, platine ou iridium qui résiste à l’usure. Le courant de la bobine, 20 000 à 40 000 volts, la traverse.' },
    { id: 'isolant', name: 'Isolant en céramique', box: [72, 44, 56, 240],
      svg: `<path d="M84 52 H116 V150 L120 156 V176 L114 182 V252 L108 274 H92 L86 252 V182 L80 176 V156 L84 150 Z" fill="${CERAM}" stroke="#8f8a7e" stroke-width="1.5"/>
        <path d="M84 70 H116 M84 84 H116 M84 98 H116 M84 112 H116 M84 126 H116" stroke="#c9c4b8" stroke-width="2"/>`,
      role: 'Empêche le courant de fuir vers le métal',
      how: 'En céramique d’alumine : elle isole même à 40 000 volts et conduit bien la chaleur. Ses nervures allongent le chemin qu’une fuite de courant devrait parcourir. La longueur de son nez règle l’indice thermique (bougie « chaude » ou « froide »).' },
    { id: 'culot', name: 'Culot fileté (corps)', box: [56, 142, 88, 128],
      svg: `<rect x="64" y="150" width="72" height="34" rx="3" fill="${MET}" stroke="${EDGE}" stroke-width="1.5"/>
        <path d="M82 150 V184 M118 150 V184" stroke="${MET_D}" stroke-width="1.5"/>
        <rect x="74" y="184" width="52" height="14" fill="${MET}" stroke="${EDGE}" stroke-width="1.5"/>
        <rect x="78" y="204" width="44" height="58" fill="#b9c1ca" stroke="${EDGE}" stroke-width="1.5"/>${threads(78, 122, 206, 258)}`,
      role: 'Visse la bougie dans la culasse et évacue la chaleur',
      how: 'Le corps en acier : l’hexagone reçoit la clé à bougie, le filetage se visse dans la culasse et lui transmet la chaleur, qui part ensuite dans le circuit de refroidissement. Il est relié à la masse du moteur.' },
    { id: 'masse', name: 'Électrode de masse', box: [88, 254, 40, 48],
      svg: `<path d="M118 262 V292 H97" stroke="#dfe3e8" stroke-width="6" fill="none" stroke-linejoin="round"/><path d="M118 262 V292 H97" stroke="${EDGE}" stroke-width="1" fill="none"/>`,
      role: 'Reçoit l’étincelle et ferme le circuit',
      how: 'Soudée au culot, donc reliée à la masse. L’étincelle saute dans l’écartement (environ 0,7 à 1,1 mm) entre les deux électrodes et enflamme le mélange air-essence.' },
    { id: 'joint', name: 'Joint d’étanchéité', box: [64, 188, 72, 24],
      svg: `<rect x="72" y="197" width="56" height="7" rx="3" fill="${COPPER}" stroke="#7a4a22" stroke-width="1.2"/>`,
      role: 'Assure l’étanchéité entre la bougie et la culasse',
      how: 'Une bague qui s’écrase au serrage : la compression ne peut pas s’échapper et la chaleur passe mieux. Une bougie neuve à joint se serre à la main, puis d’environ un demi-tour à la clé (ou au couple indiqué).' },
    { id: 'borne', name: 'Borne de connexion', box: [80, 8, 40, 56],
      svg: `<rect x="92" y="24" width="16" height="32" rx="3" fill="${MET}" stroke="${EDGE}" stroke-width="1.5"/><rect x="88" y="14" width="24" height="13" rx="5" fill="${MET}" stroke="${EDGE}" stroke-width="1.5"/>
        <path d="M92 36 H108 M92 44 H108" stroke="${MET_D}" stroke-width="1.5"/>`,
      role: 'Reçoit la bobine haute tension',
      how: 'Le capuchon de la bobine-crayon s’emboîte ici : c’est l’entrée du courant haute tension.' },
  ],
  stack: [['electrode'], ['isolant'], ['culot'], ['masse', 'joint', 'borne']],
  anim: `<g class="spark"><circle cx="100" cy="288" r="12" fill="#ffe066" opacity=".35"/><path d="M100 284 l-4 3 5 1 -4 3" stroke="#fff3a6" stroke-width="2.5" fill="none" stroke-linejoin="round"/></g>`,
  outro: '<p>La bobine envoie 20 000 à 40 000 V dans l’<b>électrode centrale</b>. L’<b>isolant</b> empêche ce courant de s’échapper : il n’a qu’une sortie, <b>sauter vers l’électrode de masse</b>. Cette étincelle, déclenchée par le calculateur un peu avant le point mort haut, enflamme le mélange comprimé : c’est le 3<sup>e</sup> temps, la détente.</p><p>Une bougie usée (électrodes rongées, écartement trop grand) donne des <b>ratés d’allumage</b> : moteur qui tremble, voyant qui clignote.</p>',
};

// ------------------------------------------------------------------ SOUPAPE
const soupape = {
  id: 'soupape', title: 'L’ensemble soupape', emoji: '🔩', w: 200, h: 300,
  intro: 'Dans la culasse, chaque soupape est entourée de cinq petites pièces. Monte-les comme au garage.',
  rule: 'On monte comme en vrai : la soupape entre par la chambre de combustion (en bas), puis on empile tout sur sa queue, du bas vers le haut.',
  base: `<rect x="24" y="166" width="152" height="92" rx="6" fill="#3f4650" stroke="${EDGE}" stroke-width="1.5"/>
    <path d="M24 250 H72 L80 258 H120 L128 250 H176" stroke="#2a3038" stroke-width="3" fill="none"/>
    <rect x="92" y="120" width="16" height="124" fill="#b08d57" stroke="${EDGE}"/>
    <text x="30" y="184" style="font:10px system-ui;fill:#cfd5dc">culasse</text><text x="112" y="134" style="font:10px system-ui;fill:#cfd5dc">guide</text>`,
  parts: [
    { id: 'soupape', name: 'Soupape', box: [62, 30, 76, 248],
      svg: `<rect x="97" y="40" width="6" height="214" fill="#ccd2d9" stroke="${EDGE}"/><path d="M97 52 H103 M97 58 H103" stroke="${MET_D}" stroke-width="2"/>
        <path d="M70 264 Q100 244 130 264 L127 270 H73 Z" fill="#ccd2d9" stroke="${EDGE}" stroke-width="1.5"/>`,
      role: 'Ouvre et ferme le passage des gaz',
      how: 'Sa tête se plaque sur le siège pour fermer la chambre de combustion ; la came la pousse vers le bas pour ouvrir. Soupape d’admission : laisse entrer l’air ; d’échappement : laisse sortir les gaz brûlés (elle peut dépasser 700 °C).' },
    { id: 'jointq', name: 'Joint de queue de soupape', box: [82, 104, 36, 28],
      svg: `<rect x="89" y="110" width="22" height="16" rx="5" fill="#26292e" stroke="#555" stroke-width="1.2"/><path d="M92 114 H108" stroke="#4a4f57"/>`,
      role: 'Empêche l’huile de descendre le long de la queue',
      how: 'Un petit joint en caoutchouc emboîté sur le guide. Usé, il laisse passer de l’huile dans le cylindre : fumée bleue au démarrage ou quand on relâche l’accélérateur en descente.' },
    { id: 'rondelle', name: 'Rondelle d’appui', box: [64, 150, 72, 16],
      svg: `<rect x="72" y="156" width="56" height="6" rx="2" fill="${MET}" stroke="${EDGE}"/>`,
      role: 'Sert d’appui au ressort et protège la culasse',
      how: 'La culasse est souvent en aluminium, un métal tendre : cette rondelle en acier évite que le ressort ne la creuse.' },
    { id: 'ressort', name: 'Ressort de soupape', box: [68, 62, 64, 100],
      svg: `<path d="M78 154 L122 146 L78 138 L122 130 L78 122 L122 114 L78 106 L122 98 L78 90 L122 82 L78 74" stroke="#93a0ad" stroke-width="4" fill="none" stroke-linejoin="round"/>`,
      role: 'Referme la soupape',
      how: 'Comprimé quand la came appuie, il ramène la soupape sur son siège. S’il est trop faible, la soupape « s’affole » à haut régime et peut toucher le piston.' },
    { id: 'coupelle', name: 'Coupelle', box: [66, 54, 68, 26],
      svg: `<path d="M72 62 H128 L118 76 H82 Z" fill="${MET}" stroke="${EDGE}" stroke-width="1.5"/>`,
      role: 'Retient le haut du ressort',
      how: 'Elle comprime le ressort et transmet sa force à la queue de soupape grâce aux clavettes.' },
    { id: 'clavettes', name: 'Clavettes (demi-lunes)', box: [84, 44, 32, 28],
      svg: `<path d="M90 50 H96 V66 H92 Z" fill="${GOLD}" stroke="${EDGE}"/><path d="M104 50 H110 L108 66 H104 Z" fill="${GOLD}" stroke="${EDGE}"/>`,
      role: 'Verrouillent la coupelle sur la queue',
      how: 'Deux demi-lunes qui s’emboîtent dans les gorges de la queue. On les pose ressort comprimé avec un lève-soupape ; la pression du ressort les bloque ensuite.' },
  ],
  stack: [['soupape'], ['jointq'], ['rondelle'], ['ressort'], ['coupelle'], ['clavettes']],
  outro: '<p>La <b>came</b> appuie sur la coupelle : tout l’ensemble descend, la soupape s’ouvre. Quand la came tourne, le <b>ressort</b> remonte tout et plaque la soupape sur son <b>siège</b>. Ce va-et-vient a lieu jusqu’à 50 fois par seconde à 6 000 tr/min.</p><p>Si la distribution saute (courroie cassée), le piston peut taper une soupape ouverte : soupapes tordues, culasse à refaire.</p>',
};

// ------------------------------------------------------------------ PISTON ET BIELLE
const piston = {
  id: 'piston', title: 'Le piston et sa bielle', emoji: '🔧', w: 200, h: 310,
  intro: 'L’équipage mobile : neuf pièces entre la combustion et le vilebrequin. Prépare un piston complet.',
  rule: 'On part du piston, on l’attache à la bielle (axe puis circlips), on pose les segments en commençant par la gorge du BAS, puis on prépare la tête de bielle.',
  parts: [
    { id: 'piston', name: 'Piston', box: [44, 24, 112, 104],
      svg: `<rect x="50" y="30" width="100" height="92" rx="6" fill="#c4c9cf" stroke="${EDGE}" stroke-width="1.5"/>
        <path d="M50 44 H150 M50 56 H150 M50 68 H150" stroke="#7c848e" stroke-width="2.5"/><path d="M52 32 Q100 26 148 32" stroke="#d9dde2" fill="none"/>`,
      role: 'Reçoit la poussée de la combustion',
      how: 'En aluminium pour être léger. Sa tête forme le fond de la chambre de combustion : la pression des gaz (jusqu’à 200 bars sur un diesel) le pousse vers le bas.' },
    { id: 'bielle', name: 'Bielle', box: [62, 74, 76, 196],
      svg: `<circle cx="100" cy="92" r="15" fill="${MET}" stroke="${EDGE}" stroke-width="1.5"/><path d="M90 104 H110 L117 226 H83 Z" fill="${MET}" stroke="${EDGE}" stroke-width="1.5"/>
        <path d="M66 250 A34 34 0 0 1 134 250 Z" fill="${MET}" stroke="${EDGE}" stroke-width="1.5"/>`,
      role: 'Transmet la poussée du piston au vilebrequin',
      how: 'Le pied de bielle (en haut) est relié au piston, la tête de bielle (en bas) entoure le maneton du vilebrequin. Avec le vilebrequin, elle transforme le va-et-vient en rotation.' },
    { id: 'axe', name: 'Axe de piston', box: [44, 82, 112, 20],
      svg: `<rect x="56" y="87" width="88" height="10" rx="4" fill="#e5e7ea" stroke="${EDGE}" stroke-width="1.2"/>`,
      role: 'Articule le piston sur la bielle',
      how: 'Un tube d’acier très dur qui traverse le piston et le pied de bielle : la bielle peut basculer pendant que le piston monte et descend.' },
    { id: 'circlips', name: 'Circlips', box: [44, 80, 112, 24],
      svg: `<path d="M52 85 Q48 92 52 99" stroke="${GOLD}" stroke-width="3" fill="none"/><path d="M148 85 Q152 92 148 99" stroke="${GOLD}" stroke-width="3" fill="none"/>`,
      role: 'Empêchent l’axe de sortir',
      how: 'Deux anneaux élastiques logés dans des gorges aux deux bouts de l’axe. Oubliés, l’axe glisse et raye le cylindre : casse moteur.' },
    { id: 'racleur', name: 'Segment racleur', box: [44, 62, 112, 14],
      svg: `<rect x="47" y="66" width="106" height="5" rx="2" fill="#9ca3af" stroke="${EDGE}"/><path d="M58 68.5 H66 M80 68.5 H88 M102 68.5 H110 M124 68.5 H132" stroke="#4b5563" stroke-width="2"/>`,
      role: 'Racle l’huile sur la paroi et la renvoie au carter',
      how: 'Le plus bas, percé de fentes : l’huile en trop passe à l’intérieur du piston et retombe dans le carter. Usé : consommation d’huile et fumée bleue.' },
    { id: 'etanch', name: 'Segment d’étanchéité', box: [44, 50, 112, 14],
      svg: `<rect x="47" y="54" width="106" height="4" rx="2" fill="#6b7280" stroke="${EDGE}"/>`,
      role: 'Complète l’étanchéité et aide à racler l’huile',
      how: 'Le segment du milieu, souvent conique : il arrête les gaz qui ont passé le premier et racle une partie de l’huile.' },
    { id: 'feu', name: 'Segment de feu', box: [44, 38, 112, 14],
      svg: `<rect x="47" y="42" width="106" height="4" rx="2" fill="#4b5563" stroke="#111"/>`,
      role: 'Bloque la pression de la combustion',
      how: 'Le plus haut, le plus exposé à la chaleur. La pression des gaz le plaque contre le cylindre : c’est l’étanchéité principale de la compression.' },
    { id: 'coussinets', name: 'Coussinets de bielle', box: [62, 214, 76, 72],
      svg: `<path d="M70 250 A30 30 0 0 1 130 250" stroke="${GOLD}" stroke-width="4.5" fill="none"/><path d="M70 252 A30 30 0 0 0 130 252" stroke="${GOLD}" stroke-width="4.5" fill="none"/>`,
      role: 'Surface de frottement lubrifiée autour du vilebrequin',
      how: 'Deux demi-coquilles très fines. Un film d’huile sous pression les sépare du vilebrequin : il n’y a jamais de contact métal contre métal. Sans huile : « bruit de bielle », puis casse.' },
    { id: 'chapeau', name: 'Chapeau de bielle et vis', box: [60, 230, 80, 64],
      svg: `<path d="M66 252 A34 34 0 0 0 134 252 Z" fill="${MET}" stroke="${EDGE}" stroke-width="1.5"/><rect x="69" y="236" width="7" height="44" rx="2" fill="${MET_D}" stroke="${EDGE}"/><rect x="124" y="236" width="7" height="44" rx="2" fill="${MET_D}" stroke="${EDGE}"/>`,
      role: 'Referme la tête de bielle autour du vilebrequin',
      how: 'Il est usiné avec SA bielle : on ne les mélange jamais. Il se serre au couple puis à l’angle, avec des vis souvent à usage unique.' },
  ],
  stack: [['piston'], ['bielle'], ['axe'], ['circlips'], ['racleur'], ['etanch'], ['feu'], ['coussinets'], ['chapeau']],
  outro: '<p>La combustion pousse le <b>piston</b> ; les <b>segments</b> empêchent les gaz de passer dessous et l’huile de monter. L’<b>axe</b> transmet l’effort à la <b>bielle</b>, qui tourne autour du vilebrequin sur ses <b>coussinets</b> graissés.</p><p>Au montage, on <b>décale les coupes des segments</b> (environ 120° entre elles) pour que les gaz ne trouvent pas de passage, et la flèche sur le piston pointe vers la distribution.</p>',
};

// ------------------------------------------------------------------ TURBO
const turbo = {
  id: 'turbo', title: 'Le turbocompresseur', emoji: '🌀', w: 320, h: 220,
  intro: 'Côté gauche, les gaz d’échappement brûlants. Côté droit, l’air frais. Au milieu, un arbre qui tourne à 200 000 tr/min.',
  rule: 'On part du corps central (les paliers), on y glisse l’arbre avec sa roue de turbine, on monte la roue de compresseur et son écrou, puis on referme avec les deux carters et la wastegate.',
  parts: [
    { id: 'corps', name: 'Corps central (paliers)', box: [124, 58, 72, 104],
      svg: `<rect x="130" y="80" width="60" height="60" rx="6" fill="#59616c" stroke="${EDGE}" stroke-width="1.5"/><rect x="152" y="64" width="16" height="16" fill="#59616c" stroke="${EDGE}"/><rect x="152" y="140" width="16" height="16" fill="#59616c" stroke="${EDGE}"/>
        <path d="M160 68 V100" stroke="#e8b931" stroke-width="3"/><text x="160" y="60" text-anchor="middle" style="font:9px system-ui;fill:#e8b931">huile</text>`,
      role: 'Porte l’arbre et le lubrifie',
      how: 'Il contient les paliers où tourne l’arbre, jusqu’à 200 000 tr/min, sur un film d’huile moteur. D’où les règles : huile de qualité, et ne pas couper le moteur juste après avoir roulé fort (laisser tourner 30 s à 1 min).' },
    { id: 'turbine', name: 'Roue de turbine et arbre', box: [60, 66, 176, 88],
      svg: `<rect x="96" y="106" width="134" height="8" fill="#cfd5dc" stroke="${EDGE}"/>
        <path d="M70 76 L104 92 V128 L70 144 Z" fill="#8a6d52" stroke="${EDGE}" stroke-width="1.5"/><path d="M76 84 L100 100 M76 96 L100 106 M76 124 L100 114 M76 136 L100 120" stroke="#5a4535" stroke-width="2"/>`,
      role: 'Récupère l’énergie des gaz d’échappement',
      how: 'Les gaz chauds (jusqu’à 900 à 1 000 °C) font tourner cette roue en alliage réfractaire. Elle est soudée à l’arbre, qui entraîne le compresseur de l’autre côté.' },
    { id: 'compresseur', name: 'Roue de compresseur', box: [200, 70, 60, 80],
      svg: `<path d="M248 80 L214 94 V126 L248 140 Z" fill="#d7dce2" stroke="${EDGE}" stroke-width="1.5"/><path d="M244 88 L218 100 M244 100 L218 106 M244 132 L218 120 M244 120 L218 114" stroke="#9aa3ad" stroke-width="2"/>`,
      role: 'Aspire et comprime l’air d’admission',
      how: 'En aluminium, elle tourne avec l’arbre et pousse l’air sous pression vers le moteur, en passant par l’échangeur (intercooler). Plus d’air = on peut brûler plus de carburant = plus de puissance.' },
    { id: 'ecrou', name: 'Écrou de roue', box: [244, 96, 24, 28],
      svg: `<rect x="249" y="103" width="12" height="14" rx="2" fill="${GOLD}" stroke="${EDGE}"/>`,
      role: 'Bloque la roue de compresseur sur l’arbre',
      how: 'Serré au couple précis : à cette vitesse de rotation, le moindre déséquilibre détruit le turbo. Un turbo est d’ailleurs équilibré comme un ensemble.' },
    { id: 'carterT', name: 'Carter de turbine (côté chaud)', box: [14, 30, 120, 160],
      svg: `<path d="M126 70 Q120 36 70 38 Q20 42 20 110 Q20 176 70 180 Q120 184 126 150 Z" fill="#7d3b2b" fill-opacity=".55" stroke="#c0583a" stroke-width="2"/><path d="M20 110 H6" stroke="#c0583a" stroke-width="10"/>`,
      role: 'Guide les gaz d’échappement sur la turbine',
      how: 'Un « escargot » en fonte : sa forme accélère les gaz vers les aubes. Sur beaucoup de diesels, des ailettes mobiles (turbo à géométrie variable) ajustent ce flux selon le régime.' },
    { id: 'carterC', name: 'Carter de compresseur (côté froid)', box: [190, 30, 126, 160],
      svg: `<path d="M196 70 Q200 36 250 38 Q300 42 300 110 Q300 176 250 180 Q200 184 196 150 Z" fill="#2e5d86" fill-opacity=".45" stroke="#4aa8ff" stroke-width="2"/><path d="M250 38 V18" stroke="#4aa8ff" stroke-width="12"/>`,
      role: 'Récupère l’air comprimé et l’envoie au moteur',
      how: 'Un escargot en aluminium : l’air entre par le centre et ressort sous pression par la sortie, vers l’échangeur puis l’admission.' },
    { id: 'wastegate', name: 'Wastegate (soupape de décharge)', box: [30, 176, 120, 40],
      svg: `<rect x="96" y="186" width="34" height="22" rx="8" fill="#59616c" stroke="${EDGE}"/><path d="M96 197 H54 L44 184" stroke="${MET}" stroke-width="3" fill="none"/>`,
      role: 'Limite la pression du turbo',
      how: 'Quand la pression voulue est atteinte, elle ouvre un passage qui fait contourner la turbine à une partie des gaz. Elle est pilotée par une capsule à dépression ou un petit moteur électrique.' },
  ],
  stack: [['corps'], ['turbine'], ['compresseur'], ['ecrou'], ['carterT', 'carterC'], ['wastegate']],
  anim: `<path d="M4 70 Q40 70 70 100" class="flow-hot"/><path d="M250 6 V40" class="flow-cool"/><path d="M300 110 H318" class="flow-cool"/>`,
  outro: '<p>Les <b>gaz d’échappement</b> (en rouge) font tourner la <b>turbine</b>. L’<b>arbre</b> entraîne la <b>roue de compresseur</b>, qui aspire l’air (en bleu) et le pousse sous pression dans le moteur. La <b>wastegate</b> évite que la pression ne monte trop.</p><p>Tout repose sur le <b>film d’huile</b> des paliers : huile usée ou arrêt brutal après un effort = turbo qui siffle, fume bleu, puis casse.</p>',
};

// ------------------------------------------------------------------ EMBRAYAGE
const embrayage = {
  id: 'embrayage', title: 'L’embrayage', emoji: '🦶', w: 300, h: 240,
  intro: 'Entre le moteur et la boîte de vitesses : cinq pièces qui permettent de démarrer et de changer de vitesse.',
  rule: 'On monte du moteur vers la boîte : le volant sur le vilebrequin, le disque, le mécanisme qui le pince, la butée, puis la boîte avec son arbre.',
  base: `<rect x="6" y="110" width="36" height="20" fill="${MET_D}" stroke="${EDGE}"/><text x="8" y="104" style="font:9px system-ui;fill:#cfd5dc">vilebrequin</text>`,
  parts: [
    { id: 'volant', name: 'Volant moteur', box: [34, 22, 36, 196],
      svg: `<rect x="40" y="30" width="22" height="180" rx="4" fill="#59616c" stroke="${EDGE}" stroke-width="1.5"/><path d="M40 34 H62 M40 40 H62 M40 200 H62 M40 206 H62" stroke="${MET}" stroke-width="1.5"/>`,
      role: 'Fixé au vilebrequin, il sert de surface de friction',
      how: 'Lourd, il régularise la rotation du moteur. Sa couronne dentée sert au démarreur. Le volant « bimasse » (deux masses reliées par des ressorts) filtre les vibrations, surtout des diesels, mais il s’use.' },
    { id: 'disque', name: 'Disque d’embrayage', box: [60, 44, 36, 152],
      svg: `<rect x="66" y="50" width="10" height="140" rx="2" fill="#8a6d52" stroke="${EDGE}"/><rect x="64" y="56" width="3" height="128" fill="#5a4535"/><rect x="75" y="56" width="3" height="128" fill="#5a4535"/><rect x="68" y="106" width="22" height="28" rx="3" fill="${MET}" stroke="${EDGE}"/>`,
      role: 'Transmet la force du moteur à la boîte',
      how: 'Il porte des garnitures de friction sur ses deux faces et un moyeu cannelé qui coulisse sur l’arbre de boîte. Pincé entre le volant et le plateau, il tourne avec le moteur.' },
    { id: 'mecanisme', name: 'Mécanisme (plateau et diaphragme)', box: [74, 34, 64, 172],
      svg: `<path d="M80 40 H128 V200 H80" fill="none" stroke="${MET}" stroke-width="4"/><rect x="80" y="50" width="10" height="140" fill="${MET}" stroke="${EDGE}"/>
        <path d="M92 60 L122 112 M92 180 L122 128 M92 90 L122 116 M92 150 L122 124" stroke="#cfd5dc" stroke-width="2.5"/>`,
      role: 'Pince le disque contre le volant',
      how: 'Le diaphragme, un ressort en forme d’assiette, pousse le plateau de pression contre le disque. Le mécanisme se visse sur le volant, en serrant les vis en croix, petit à petit, avec un outil qui centre le disque.' },
    { id: 'butee', name: 'Butée d’embrayage', box: [118, 98, 30, 44],
      svg: `<rect x="124" y="104" width="18" height="32" rx="4" fill="${GOLD}" stroke="${EDGE}"/>`,
      role: 'Appuie sur le diaphragme quand tu débraies',
      how: 'Commandée par la pédale (par câble ou par circuit hydraulique), elle pousse le centre du diaphragme : le plateau recule et libère le disque. Un bruit qui change quand on enfonce la pédale trahit souvent une butée usée.' },
    { id: 'arbre', name: 'Boîte et arbre primaire', box: [70, 30, 228, 180],
      svg: `<path d="M150 40 H290 V200 H150" fill="#2c323a" fill-opacity=".6" stroke="${MET_D}" stroke-width="2"/><rect x="72" y="114" width="216" height="12" fill="#cfd5dc" stroke="${EDGE}"/><text x="220" y="70" text-anchor="middle" style="font:10px system-ui;fill:#cfd5dc">boîte</text>`,
      role: 'Reçoit la force et l’envoie dans la boîte',
      how: 'Le disque coulisse sur ses cannelures. Pour remonter la boîte, le disque doit être parfaitement centré, sinon l’arbre ne rentre pas.' },
  ],
  stack: [['volant'], ['disque'], ['mecanisme'], ['butee'], ['arbre']],
  outro: '<p><b>Pédale relâchée</b> : le diaphragme pince le disque entre le volant et le plateau, tout tourne ensemble, le moteur entraîne la boîte.</p><p><b>Pédale enfoncée</b> : la butée appuie sur le diaphragme, le plateau recule, le disque est libre : on peut changer de vitesse.</p><p>Un embrayage qui <b>patine</b> (le régime monte mais la voiture n’accélère pas) a un disque usé.</p>',
};

// ------------------------------------------------------------------ FREIN À DISQUE
const frein = {
  id: 'frein', title: 'Le frein à disque', emoji: '🛑', w: 300, h: 250,
  intro: 'Vue en coupe, de dessus : la roue tourne avec le disque, l’étrier reste fixe et le pince.',
  rule: 'On monte de la roue vers l’extérieur : le moyeu, le disque, le support d’étrier, les plaquettes dans le support, puis l’étrier qui vient les coiffer.',
  base: `<rect x="20" y="150" width="70" height="40" fill="#3f4650" stroke="${EDGE}"/><text x="24" y="210" style="font:9px system-ui;fill:#cfd5dc">porte-moyeu (fixe)</text>`,
  parts: [
    { id: 'moyeu', name: 'Moyeu', box: [80, 120, 70, 100],
      svg: `<rect x="90" y="140" width="40" height="60" rx="4" fill="${MET_D}" stroke="${EDGE}" stroke-width="1.5"/><rect x="128" y="124" width="12" height="92" fill="${MET}" stroke="${EDGE}"/><circle cx="110" cy="170" r="10" fill="#2a3038" stroke="${GOLD}" stroke-width="2"/>`,
      role: 'Porte la roue et tourne avec elle',
      how: 'Monté sur un roulement, il tourne autour du porte-moyeu. Il reçoit le disque, puis la jante qui vient se visser dessus.' },
    { id: 'disque', name: 'Disque', box: [136, 24, 32, 206],
      svg: `<rect x="142" y="30" width="8" height="196" fill="#8f979f" stroke="${EDGE}"/><rect x="156" y="30" width="8" height="196" fill="#8f979f" stroke="${EDGE}"/>
        <path d="M150 40 H156 M150 60 H156 M150 80 H156 M150 100 H156 M150 120 H156 M150 140 H156 M150 160 H156 M150 180 H156 M150 200 H156" stroke="#5f6770" stroke-width="3"/>`,
      role: 'Tourne avec la roue : c’est sur lui qu’on freine',
      how: 'En fonte, souvent « ventilé » : deux faces séparées par des ailettes pour évacuer la chaleur, car freiner transforme le mouvement en chaleur. L’épaisseur minimale est gravée sur le disque.' },
    { id: 'support', name: 'Support d’étrier', box: [104, 104, 100, 22],
      svg: `<rect x="110" y="110" width="88" height="10" rx="3" fill="${MET_D}" stroke="${EDGE}"/><rect x="110" y="34" width="8" height="80" fill="${MET_D}" stroke="${EDGE}"/><rect x="190" y="34" width="8" height="80" fill="${MET_D}" stroke="${EDGE}"/>`,
      role: 'Tient l’étrier et encaisse l’effort de freinage',
      how: 'Vissé sur la partie fixe. Les plaquettes glissent dans ses logements, et ses colonnettes graissées permettent à l’étrier de coulisser.' },
    { id: 'plaquettes', name: 'Plaquettes', box: [118, 40, 72, 80],
      svg: `<rect x="124" y="48" width="8" height="60" fill="#3a3f46" stroke="${EDGE}"/><rect x="132" y="50" width="8" height="56" fill="#8a6d52" stroke="${EDGE}"/>
        <rect x="174" y="48" width="8" height="60" fill="#3a3f46" stroke="${EDGE}"/><rect x="166" y="50" width="8" height="56" fill="#8a6d52" stroke="${EDGE}"/>`,
      role: 'Pincent le disque',
      how: 'Une garniture de friction collée sur une plaque d’acier. Un témoin d’usure (une lamelle qui siffle ou un capteur avec un voyant) prévient quand il ne reste que 2 à 3 mm.' },
    { id: 'etrier', name: 'Étrier et son piston', box: [94, 22, 120, 100],
      svg: `<path d="M120 112 V30 Q120 26 126 26 H206 Q212 26 212 30 V112 H186 V46 H138 V112 Z" fill="#b23a2e" fill-opacity=".85" stroke="${EDGE}" stroke-width="1.5"/>
        <rect x="100" y="54" width="22" height="48" rx="4" fill="#b23a2e" stroke="${EDGE}"/><rect x="112" y="60" width="12" height="36" rx="3" fill="#cfd5dc" stroke="${EDGE}"/><path d="M100 78 H84" stroke="#e8b931" stroke-width="3"/>`,
      role: 'Pousse les plaquettes grâce au liquide de frein',
      how: 'La pédale met le liquide de frein sous pression : il pousse le piston, qui serre la plaquette intérieure ; l’étrier flottant coulisse et tire la plaquette extérieure. Un petit effort au pied devient une énorme force de serrage.' },
  ],
  stack: [['moyeu'], ['disque'], ['support'], ['plaquettes'], ['etrier']],
  outro: '<p>Tu appuies sur la pédale : le <b>liquide de frein</b> pousse le <b>piston</b> de l’étrier, les <b>plaquettes</b> pincent le <b>disque</b> qui tourne avec la roue, et le frottement transforme la vitesse en chaleur.</p><p>Au remontage avec des plaquettes neuves, il faut d’abord <b>repousser le piston</b> (outil repousse-piston), puis pomper la pédale avant de rouler. On change les plaquettes <b>par essieu</b> (les deux côtés).</p>',
};

export const KITS = { bougie, soupape, piston, turbo, embrayage, frein };
export const kitList = () => Object.values(KITS);
