// Parcours « Mécanique moto ». Même format que belgique.js.

const TF = (q, vrai, x) => ({ q, a: vrai ? 'Vrai' : 'Faux', w: [vrai ? 'Faux' : 'Vrai'], x });

const PRUDENCE = { t: 'key', b: '<p>Ces réputations viennent des retours de mécaniciens et de motards. Une moto bien entretenue vaut toujours mieux qu’un « bon moteur » négligé : demande le <b>carnet</b> et les <b>factures</b>.</p>' };

export default {
  id: 'moto',
  title: 'Mécanique moto',
  emoji: '🏍️',
  theme: 'moto',
  tagline: 'Moteurs, architectures, marques fiables et pièges à éviter en moto.',
  updated: 'Informations à jour : 2025',
  finalExam: { count: 20 },
  parts: [
    { id: 'p1', title: 'Partie 1 · Le moteur de moto', modules: ['mo1', 'mo2', 'mo3'], bilan: { id: 'bilan1', title: 'Bilan 1 · Moteur et transmission', count: 10 } },
    { id: 'p2', title: 'Partie 2 · Les marques', modules: ['mo4', 'mo5'], bilan: { id: 'bilan2', title: 'Bilan 2 · Les marques', count: 10 } },
    { id: 'p3', title: 'Partie 3 · Acheter et rouler malin', modules: ['mo6', 'mo7'], bilan: { id: 'bilan3', title: 'Bilan 3 · Achat et nouveautés', count: 10 } },
  ],
  modules: [
    // ------------------------------------------------------------------ MO1
    {
      id: 'mo1', emoji: '🔥', title: 'Les bases du moteur moto',
      summary: '2 temps ou 4 temps, refroidissement, régimes et permis.',
      lessons: [
        {
          id: 'mo1l1', title: '2 temps ou 4 temps',
          cards: [
            { t: 'text', h: 'Deux philosophies', b: '<ul><li><b>4 temps</b> : le même cycle qu’en voiture (admission, compression, combustion, échappement), sur 2 tours de vilebrequin. C’est la norme sur route aujourd’hui.</li><li><b>2 temps</b> : un cycle complet à <b>chaque tour</b>. Il est léger et très vif, mais il brûle de l’huile avec l’essence et pollue davantage. Il a presque disparu de la route et survit surtout en tout-terrain.</li></ul>' },
            { t: 'check', q: 'Combien de tours de vilebrequin pour un cycle complet en 2 temps ?', a: '1 tour', w: ['2 tours', '4 tours', '1/2 tour'] },
          ],
        },
        {
          id: 'mo1l2', title: 'Refroidissement et régimes',
          cards: [
            { t: 'text', h: 'Air ou liquide', b: '<ul><li><b>Refroidissement par air</b> : des ailettes sur le moteur. C’est simple, beau et léger, mais moins efficace. Exemples : les anciennes BMW boxer et les Harley classiques.</li><li><b>Refroidissement liquide</b> : un radiateur, comme en voiture. Il permet plus de puissance et une meilleure régularité. C’est la norme aujourd’hui.</li></ul>' },
            { t: 'text', h: 'Ça tourne vite !', b: '<p>Une sportive 4 cylindres de 600 à 1 000 cm³ peut dépasser <b>14 000 tr/min</b>, le double d’un moteur de voiture classique. Les pièces sont plus légères et les entretiens (soupapes, huile) plus fréquents.</p>' },
            { t: 'check', q: 'Quel refroidissement est aujourd’hui la norme ?', a: 'Le refroidissement liquide', w: ['Le refroidissement par air', 'Le refroidissement à l’huile de friture', 'Aucun'] },
          ],
        },
        {
          id: 'mo1l3', title: 'Les permis moto',
          cards: [
            { t: 'text', h: 'A1, A2, A', b: '<ul><li><b>A1</b> : motos jusqu’à <b>125 cm³</b> et <b>11 kW</b> (15 ch).</li><li><b>A2</b> : motos jusqu’à <b>35 kW</b> (47,5 ch), avec un rapport poids-puissance limité. La moto ne peut pas être dérivée d’un modèle de plus de 70 kW (95 ch).</li><li><b>A</b> : toutes les motos.</li></ul><p>Beaucoup de modèles existent en version « A2 » bridée, débridable plus tard.</p>' },
            { t: 'check', q: 'Quelle est la puissance maximale autorisée avec le permis A2 ?', a: '35 kW', w: ['11 kW', '70 kW', 'Illimitée'] },
          ],
        },
        {
          id: 'mo1l4', title: 'Écoute les moteurs de moto',
          cards: [
            { t: 'text', h: '🎵 Chaque architecture a sa voix', b: '<ul><li><b>Monocylindre</b> : un « pop-pop » lent et sec, une explosion tous les deux tours. Enduro, 125, trail léger.</li><li><b>Bicylindre en ligne calé à 270°</b> : rythme boiteux, plein de couple. Yamaha MT-07, Ténéré 700.</li><li><b>Bicylindre à plat (boxer)</b> : régulier, grave, deux explosions par tour… espacées d’un tour entier. BMW R 1250 GS.</li><li><b>4 cylindres en ligne</b> : il hurle très haut dans les tours (plus de 14 000 tr/min). Sportives et roadsters japonais.</li></ul>' },
            { t: 'sound', h: '🔊 Écoute et compare', b: '<p>Fais monter chaque moteur dans les tours avec le curseur, ou donne un coup d’accélérateur.</p>', engines: ['mono', 'twin', 'boxer', 'i4moto'], yt: [['Yamaha Ténéré 700 : son du CP2', 'yamaha tenere 700 son moteur'], ['BMW R 1250 GS : son du boxer', 'bmw r 1250 gs son moteur boxer'], ['4 cylindres moto à 14 000 tr/min', 'son moto 4 cylindres sportive 14000 tr/min']] },
            { t: 'soundquiz', q: 'Quel moteur de moto entends-tu ?', a: 'i4moto', w: ['twin', 'mono'], x: 'Ce cri aigu qui monte très haut : un 4 cylindres en ligne de sportive.' },
            { t: 'soundquiz', q: 'Et celui-ci ?', a: 'twin', w: ['boxer', 'i4moto'], x: 'Le rythme boiteux d’un bicylindre calé à 270°, comme la Ténéré 700.' },
          ],
        },
      ],
      quiz: [
        { id: 'mo1q1', q: 'Pourquoi le 2 temps a-t-il presque disparu de la route ?', a: 'Il pollue davantage car il brûle de l’huile', w: ['Il est trop lent', 'Il est trop lourd', 'Il est interdit en Europe depuis 1950'] },
        { id: 'mo1q2', q: 'Quel est le principal avantage du refroidissement liquide ?', a: 'Plus de puissance et une température régulière', w: ['Un moteur plus beau', 'Aucun entretien', 'Une moto plus lourde'] },
        { id: 'mo1q3', q: 'Jusqu’à quelle cylindrée va le permis A1 ?', a: '125 cm³', w: ['50 cm³', '500 cm³', '1 000 cm³'] },
        { id: 'mo1q4', q: 'Une moto A2 ne peut pas être dérivée d’un modèle de plus de…', a: '70 kW', w: ['11 kW', '35 kW', '150 kW'] },
        { id: 'mo1q5', q: 'Quel régime peut atteindre une sportive 4 cylindres ?', a: 'Plus de 14 000 tr/min', w: ['3 000 tr/min', '6 000 tr/min', '50 000 tr/min'] },
        { id: 'mo1q6', q: 'Quelles motos sont typiquement refroidies par air ?', a: 'Les anciennes BMW boxer et les Harley classiques', w: ['Les motos électriques', 'Les sportives japonaises récentes', 'Aucune'] },
        { id: 'mo1q7', ...TF('Un moteur 4 temps fait un cycle complet en 2 tours de vilebrequin.', true) },
        { id: 'mo1q8', q: 'Que permet le permis A ?', a: 'Toutes les motos', w: ['Seulement les 125', 'Seulement les motos électriques', 'Seulement les motos A2'] },
      ],
    },

    // ------------------------------------------------------------------ MO2
    {
      id: 'mo2', emoji: '🧬', title: 'Les architectures moteur',
      summary: 'Mono, bicylindre, V-twin, boxer, 3 et 4 cylindres : le caractère de chaque moteur.',
      lessons: [
        {
          id: 'mo2l1', title: 'Mono et bicylindres',
          cards: [
            { t: 'text', h: 'Peu de cylindres, beaucoup de caractère', b: '<ul><li><b>Monocylindre</b> : léger, simple, plein de couple en bas, mais il vibre. Typique des trails et enduros (KTM 390 et 690, Honda XR…).</li><li><b>Bicylindre parallèle</b> : compact et économique. Le <b>CP2</b> de Yamaha (MT-07, Ténéré 700) et le bicylindre des Honda CB500 en sont des références.</li><li><b>V-twin</b> : cylindres en V. Le « L-twin » de Ducati à 90°, le V à 45° des Harley-Davidson, le V à 90° de la Suzuki SV650.</li><li><b>Flat-twin (boxer)</b> : cylindres à plat, opposés. C’est la signature des <b>BMW R</b> (R 1250 GS, R 1300 GS…).</li></ul>' },
            { t: 'check', q: 'Quelle marque est célèbre pour son moteur boxer ?', a: 'BMW', w: ['Yamaha', 'Ducati', 'Harley-Davidson'] },
          ],
        },
        {
          id: 'mo2l2', title: '3 et 4 cylindres, V4',
          cards: [
            { t: 'text', h: 'Plus de cylindres, plus de régime', b: '<ul><li><b>Trois cylindres</b> : un compromis entre le couple d’un bicylindre et l’allonge d’un 4 cylindres, avec un son unique. C’est la spécialité de <b>Triumph</b> ; Yamaha a aussi le <b>CP3</b> (MT-09, Tracer 9).</li><li><b>Quatre cylindres en ligne</b> : doux et très puissant à haut régime. Le grand classique des japonaises (Honda CBR, Yamaha R1, Kawasaki Z900 et ZX, Suzuki GSX-R).</li><li><b>V4</b> : compact et puissant (Ducati Panigale V4 et Multistrada V4, Aprilia RSV4, Honda VFR).</li></ul>' },
            { t: 'check', q: 'Quelle marque est la spécialiste du 3 cylindres ?', a: 'Triumph', w: ['Harley-Davidson', 'BMW', 'KTM'] },
          ],
        },
        {
          id: 'mo2l3', title: 'Choisir selon son usage',
          cards: [
            { t: 'text', h: 'Quel moteur pour toi ?', b: '<ul><li><b>Débuter, en ville</b> : un bicylindre parallèle (souple, économique, bridable A2).</li><li><b>Voyage, duo</b> : un boxer BMW, un bicylindre ou un 3 cylindres de trail routier.</li><li><b>Sensations, piste</b> : un 4 cylindres ou un V4.</li><li><b>Tout-terrain</b> : un monocylindre léger.</li></ul>' },
            { t: 'fact', b: '<p>Le calage « <b>crossplane</b> » (vilebrequin dont les manetons sont décalés) donne à la Yamaha R1 et au bicylindre CP2 un son et une motricité proches d’un V-twin.</p>' },
            { t: 'check', q: 'Quel moteur est le plus adapté pour débuter ?', a: 'Un bicylindre parallèle souple', w: ['Un V4 de 200 ch', 'Un 2 temps de course', 'Un 4 cylindres de piste'] },
          ],
        },
      ],
      quiz: [
        { id: 'mo2q1', q: 'Quel est le principal défaut d’un monocylindre ?', a: 'Les vibrations', w: ['Le poids énorme', 'Le manque de couple en bas', 'La consommation de 15 L/100 km'] },
        { id: 'mo2q2', q: 'Quel moteur équipe la Yamaha MT-07 ?', a: 'Le bicylindre CP2', w: ['Le trois cylindres CP3', 'Un V4', 'Un boxer'] },
        { id: 'mo2q3', q: 'Quel est l’angle du V-twin de Ducati ?', a: '90°', w: ['45°', '180°', '15°'] },
        { id: 'mo2q4', q: 'Quel est l’angle du V-twin Harley-Davidson classique ?', a: '45°', w: ['90°', '120°', '180°'] },
        { id: 'mo2q5', q: 'Quel moteur équipe la Yamaha MT-09 ?', a: 'Le trois cylindres CP3', w: ['Le bicylindre CP2', 'Un boxer', 'Un monocylindre'] },
        { id: 'mo2q6', q: 'Quelle moto a un moteur V4 ?', a: 'La Ducati Panigale V4', w: ['La Yamaha MT-07', 'La BMW R 1250 GS', 'La KTM 390 Duke'] },
        { id: 'mo2q7', q: 'Quel est le grand classique des sportives japonaises ?', a: 'Le 4 cylindres en ligne', w: ['Le boxer', 'Le monocylindre', 'Le 2 temps'] },
        { id: 'mo2q8', ...TF('Le vilebrequin crossplane donne un son proche d’un V-twin.', true) },
      ],
    },

    // ------------------------------------------------------------------ MO3
    {
      id: 'mo3', emoji: '🔗', title: 'Transmission et électronique',
      summary: 'Chaîne, cardan ou courroie, embrayages, boîtes et aides électroniques.',
      lessons: [
        {
          id: 'mo3l1', title: 'Chaîne, cardan ou courroie',
          cards: [
            { t: 'text', h: 'Trois façons d’entraîner la roue', b: '<ul><li><b>Chaîne</b> : légère et efficace, mais il faut la <b>graisser</b> (environ tous les 500 à 1 000 km, et après la pluie) et régler sa <b>tension</b>. Le kit chaîne-pignons se change souvent vers 20 000 à 30 000 km.</li><li><b>Cardan</b> : presque sans entretien, idéal pour le voyage (BMW R, Moto Guzzi, Yamaha Super Ténéré). Il est plus lourd.</li><li><b>Courroie</b> : propre et silencieuse, c’est la spécialité de Harley-Davidson.</li></ul>' },
            { t: 'check', q: 'Quelle transmission demande le plus d’entretien ?', a: 'La chaîne', w: ['Le cardan', 'La courroie', 'Elles demandent toutes zéro entretien'] },
          ],
        },
        {
          id: 'mo3l2', title: 'Embrayage et boîte',
          cards: [
            { t: 'text', h: 'Une boîte séquentielle', b: '<p>Sur une moto, on passe les vitesses au pied, dans l’ordre : <b>1 – N – 2 – 3 – 4 – 5 – 6</b>. On ne peut pas sauter de rapport.</p><ul><li><b>Embrayage anti-dribble</b> (« slipper ») : il évite que la roue arrière bloque quand on rétrograde fort.</li><li><b>Shifter</b> (quickshifter) : il permet de passer les rapports sans toucher l’embrayage.</li></ul>' },
            { t: 'check', q: 'À quoi sert un embrayage anti-dribble ?', a: 'À éviter le blocage de la roue arrière au rétrogradage', w: ['À démarrer plus vite', 'À consommer moins', 'À rouler en marche arrière'] },
          ],
        },
        {
          id: 'mo3l3', title: 'Les aides électroniques',
          cards: [
            { t: 'text', h: 'Plus de sécurité', b: '<ul><li><b>ABS</b> : obligatoire sur les motos neuves de plus de 125 cm³ dans l’UE depuis 2016 (nouveaux modèles), puis 2017 (toutes les immatriculations).</li><li><b>Contrôle de traction</b> : il limite le patinage de la roue arrière.</li><li><b>Centrale inertielle (IMU)</b> : elle mesure l’angle et l’inclinaison de la moto. Elle permet l’<b>ABS en courbe</b> et un contrôle de traction plus fin.</li><li><b>Modes de conduite</b> : pluie, route, sport…</li></ul>' },
            { t: 'check', q: 'Que permet une centrale inertielle (IMU) ?', a: 'Un ABS et un contrôle de traction qui tiennent compte de l’angle', w: ['De recharger le téléphone', 'De rouler sans permis', 'De supprimer les freins'] },
          ],
        },
      ],
      quiz: [
        { id: 'mo3q1', q: 'Tous les combien faut-il graisser une chaîne environ ?', a: 'Tous les 500 à 1 000 km, et après la pluie', w: ['Tous les 50 000 km', 'Jamais', 'Une fois par an seulement'] },
        { id: 'mo3q2', q: 'Quelle transmission est typique des BMW R et Moto Guzzi ?', a: 'Le cardan', w: ['La chaîne', 'La courroie', 'Le variateur'] },
        { id: 'mo3q3', q: 'Quelle marque est connue pour sa transmission par courroie ?', a: 'Harley-Davidson', w: ['KTM', 'Ducati', 'Suzuki'] },
        { id: 'mo3q4', q: 'Dans quel ordre sont les rapports sur une moto ?', a: '1 – N – 2 – 3 – 4 – 5 – 6', w: ['N – 1 – 2 – 3 – 4 – 5', '1 – 2 – N – 3 – 4', 'Comme on veut'] },
        { id: 'mo3q5', q: 'Que permet un shifter ?', a: 'Passer les rapports sans embrayer', w: ['Rouler en marche arrière', 'Freiner plus fort', 'Démarrer sans clé'] },
        { id: 'mo3q6', q: 'Depuis quand l’ABS est-il obligatoire sur les motos neuves de plus de 125 cm³ dans l’UE ?', a: '2016', w: ['1995', '2005', '2030'] },
        { id: 'mo3q7', q: 'Quand change-t-on souvent un kit chaîne ?', a: 'Vers 20 000 à 30 000 km', w: ['Tous les 1 000 km', 'Jamais', 'À 200 000 km'] },
        { id: 'mo3q8', ...TF('Le cardan est plus lourd qu’une chaîne mais demande moins d’entretien.', true) },
      ],
    },

    // ------------------------------------------------------------------ MO4
    {
      id: 'mo4', emoji: '⛩️', title: 'Les japonaises',
      summary: 'Honda, Yamaha, Kawasaki, Suzuki : leurs moteurs phares et leurs points faibles.',
      lessons: [
        {
          id: 'mo4l1', title: 'Honda et Yamaha',
          cards: [
            PRUDENCE,
            { t: 'text', h: 'Honda', b: '<p>Honda a une <b>réputation de fiabilité</b> exceptionnelle (CB500, CB650R, NC750X, Africa Twin…). La marque innove aussi avec la boîte à double embrayage <b>DCT</b>, apparue en 2010 sur la VFR1200F, puis l’<b>E-Clutch</b> en 2024, un embrayage automatique sur une boîte classique.</p>' },
            { t: 'text', h: 'Yamaha', b: '<ul><li><b>CP2</b> (689 cm³ : MT-07, Tracer 7, Ténéré 700, R7) : une référence de <b>fiabilité</b> et de plaisir, très prisée en A2.</li><li><b>CP3</b> (MT-09, Tracer 9) : très vif. La première génération (2014-2016) avait une injection <b>brusque</b> à l’ouverture des gaz, améliorée ensuite.</li></ul>' },
            { t: 'check', q: 'Quel moteur Yamaha est une référence de fiabilité en A2 ?', a: 'Le bicylindre CP2 de la MT-07', w: ['Le V4 de la Panigale', 'Le boxer R 1250', 'Le Twin Cam'] },
          ],
        },
        {
          id: 'mo4l2', title: 'Kawasaki et Suzuki',
          cards: [
            { t: 'text', h: 'Kawasaki', b: '<p>Kawasaki propose des 4 cylindres <b>robustes et puissants</b> (Z900, Ninja ZX) et un bicylindre 650 très fiable (Versys 650, Z650, Ninja 650). La <b>Ninja H2</b> est l’une des rares motos de série à <b>compresseur</b>.</p>' },
            { t: 'text', h: 'Suzuki', b: '<p>Le V-twin de la <b>SV650</b> (et de la V-Strom 650) est réputé quasi <b>indestructible</b>. Les GSX-R ont marqué l’histoire des sportives.</p>' },
            { t: 'check', q: 'Quelle moto Kawasaki est équipée d’un compresseur ?', a: 'La Ninja H2', w: ['La Z650', 'La Versys 650', 'La Z900'] },
          ],
        },
        {
          id: 'mo4l3', title: 'Le point faible commun',
          cards: [
            { t: 'text', h: 'Le régulateur-redresseur', b: '<p>Sur beaucoup de japonaises des années 1990 et 2000, le <b>régulateur-redresseur</b> (qui transforme le courant de l’alternateur pour charger la batterie) est un <b>point faible connu</b> : il chauffe et finit par lâcher. Résultat : batterie à plat ou surchargée.</p><p>Un remplacement par un modèle plus moderne règle généralement le problème.</p>' },
            { t: 'fact', b: '<p>Contrôle simple : moteur tournant vers 3 000 à 5 000 tr/min, la tension aux bornes de la batterie doit être d’environ <b>13,5 à 14,5 V</b>. Au-dessus ou en dessous, il y a un souci de charge.</p>' },
            { t: 'check', q: 'Quel est le rôle du régulateur-redresseur ?', a: 'Transformer le courant de l’alternateur pour charger la batterie', w: ['Régler la vitesse maximale', 'Refroidir le moteur', 'Changer les vitesses'] },
          ],
        },
      ],
      quiz: [
        { id: 'mo4q1', q: 'Quelle marque a introduit la boîte DCT sur moto ?', a: 'Honda', w: ['Yamaha', 'Ducati', 'Harley-Davidson'] },
        { id: 'mo4q2', q: 'Quel défaut avait la première génération de MT-09 ?', a: 'Une injection brusque à l’ouverture des gaz', w: ['Une chaîne de distribution fragile', 'Un cardan qui casse', 'Aucun freinage'] },
        { id: 'mo4q3', q: 'Quelle Suzuki est réputée quasi indestructible ?', a: 'La SV650', w: ['La GSX-R 1000 de course', 'La Ninja H2', 'La MT-09'] },
        { id: 'mo4q4', q: 'Quel est le point faible connu de nombreuses japonaises anciennes ?', a: 'Le régulateur-redresseur', w: ['Le cadre en bois', 'Les pneus', 'Le réservoir'] },
        { id: 'mo4q5', q: 'Quelle tension doit-on mesurer à la batterie moteur tournant ?', a: 'Environ 13,5 à 14,5 V', w: ['220 V', '5 V', '48 V'] },
        { id: 'mo4q6', q: 'Qu’est-ce que la Honda E-Clutch (2024) ?', a: 'Un embrayage automatique sur une boîte classique', w: ['Une moto électrique', 'Un frein de secours', 'Un GPS'] },
        { id: 'mo4q7', q: 'Quel bicylindre Kawasaki est réputé très fiable ?', a: 'Le 650 (Versys, Z650, Ninja 650)', w: ['Le V4 de la Panigale', 'Le Twin Cam', 'Le boxer'] },
        { id: 'mo4q8', ...TF('Le CP2 de Yamaha équipe aussi la Ténéré 700.', true) },
      ],
    },

    // ------------------------------------------------------------------ MO5
    {
      id: 'mo5', emoji: '🏁', title: 'Européennes et américaines',
      summary: 'BMW, KTM, Ducati, Triumph et Harley-Davidson : forces et pièges.',
      lessons: [
        {
          id: 'mo5l1', title: 'BMW et KTM',
          cards: [
            PRUDENCE,
            { t: 'text', h: 'BMW Motorrad', b: '<p>Le <b>boxer</b> des R GS est la référence du voyage. Il est refroidi liquide depuis 2013, a reçu la distribution variable <b>ShiftCam</b> en 2019 (R 1250), puis la R 1300 GS est arrivée en 2023.</p><p>Point d’attention : sur certaines anciennes R1150 et R1200, le <b>couple conique</b> (le renvoi au bout du cardan) a connu des défaillances. Surveille le jeu et les fuites à la roue arrière.</p>' },
            { t: 'text', h: 'KTM', b: '<p>Des motos <b>très performantes et légères</b> (Duke, Adventure, EXC). Les monocylindres sportifs demandent des <b>entretiens rapprochés</b> (vidanges, soupapes). Respecte scrupuleusement le carnet.</p>' },
            { t: 'check', q: 'Quelle pièce surveiller sur les anciennes BMW R1150/R1200 ?', a: 'Le couple conique du cardan', w: ['La courroie de distribution', 'Le compresseur', 'La boîte DCT'] },
          ],
        },
        {
          id: 'mo5l2', title: 'Ducati et Triumph',
          cards: [
            { t: 'text', h: 'Ducati et le Desmo', b: '<p>Ducati utilise la distribution <b>desmodromique</b> : les soupapes sont refermées par un culbuteur, pas par un ressort. C’est précis à très haut régime, mais le <b>contrôle des jeux de soupapes</b> est un entretien coûteux.</p><ul><li>Les bicylindres ont des <b>courroies de distribution</b> à remplacer régulièrement : de tous les 2 ans à tous les 5 ans selon les modèles.</li><li>Les V4 récents ont des chaînes et des intervalles très allongés (jusqu’à 60 000 km pour le contrôle des soupapes sur la Multistrada V4).</li></ul>' },
            { t: 'text', h: 'Triumph', b: '<p>Le <b>3 cylindres</b> (Street Triple, Speed Triple, Tiger) est la signature de la marque, réputé solide. Le bicylindre de la gamme <b>Bonneville</b> joue la carte néo-rétro.</p>' },
            { t: 'check', q: 'Qu’est-ce que la distribution desmodromique ?', a: 'Les soupapes sont refermées mécaniquement, sans ressort', w: ['Une distribution électrique', 'Un moteur sans soupapes', 'Une courroie à bain d’huile'] },
          ],
        },
        {
          id: 'mo5l3', title: 'Harley-Davidson',
          cards: [
            { t: 'text', h: 'Le Twin Cam et ses tendeurs', b: '<p>Le <b>Twin Cam</b> (1999-2017) a un point faible connu : les <b>patins de tendeurs de chaîne de distribution</b> en plastique s’usent. S’ils lâchent, les débris peuvent endommager la pompe à huile. Beaucoup de propriétaires les remplacent préventivement, ou passent à des cames entraînées par <b>engrenages</b>.</p>' },
            { t: 'text', h: 'Les moteurs récents', b: '<ul><li><b>Milwaukee-Eight</b> (depuis 2017) : le successeur du Twin Cam, avec 4 soupapes par cylindre.</li><li><b>Revolution Max</b> (2021, Pan America) : le premier gros V-twin Harley refroidi par liquide.</li></ul>' },
            { t: 'check', q: 'Quel est le point faible connu du Twin Cam Harley ?', a: 'Les patins de tendeurs de chaîne de distribution', w: ['Le régulateur-redresseur', 'Le couple conique', 'La boîte DCT'] },
          ],
        },
      ],
      quiz: [
        { id: 'mo5q1', q: 'Depuis quand le boxer BMW GS est-il refroidi par liquide ?', a: '2013', w: ['1980', '2000', '2023'] },
        { id: 'mo5q2', q: 'Comment s’appelle la distribution variable du boxer R 1250 ?', a: 'ShiftCam', w: ['Desmo', 'VTEC', 'Twin Cam'] },
        { id: 'mo5q3', q: 'Quel entretien est coûteux sur une Ducati ?', a: 'Le contrôle des jeux de soupapes desmodromiques', w: ['Le changement d’ampoules', 'Le graissage du cardan', 'La recharge AdBlue'] },
        { id: 'mo5q4', q: 'Quel type de distribution ont les bicylindres Ducati ?', a: 'Des courroies à remplacer régulièrement', w: ['Des chaînes à vie', 'Des engrenages', 'Aucune distribution'] },
        { id: 'mo5q5', q: 'Quelle est la signature de Triumph ?', a: 'Le moteur 3 cylindres', w: ['Le moteur boxer', 'Le V-twin à 45°', 'Le 2 temps'] },
        { id: 'mo5q6', q: 'Quel moteur Harley a succédé au Twin Cam ?', a: 'Le Milwaukee-Eight', w: ['Le Revolution Max', 'Le Panhead', 'Le CP3'] },
        { id: 'mo5q7', q: 'Pourquoi entretenir de près un monocylindre KTM sportif ?', a: 'Ses entretiens (vidanges, soupapes) sont rapprochés', w: ['Il n’a pas d’huile', 'Il a une courroie à bain d’huile', 'Il est refroidi par air'] },
        { id: 'mo5q8', ...TF('La Harley Pan America a un moteur refroidi par liquide.', true) },
      ],
    },

    // ------------------------------------------------------------------ MO6
    {
      id: 'mo6', emoji: '🔎', title: 'Entretien et achat d’occasion',
      summary: 'Les entretiens clés et la check-list pour acheter une moto d’occasion.',
      lessons: [
        {
          id: 'mo6l1', title: 'L’entretien qui compte',
          cards: [
            { t: 'text', h: 'Les bases', b: '<ul><li><b>Vidange</b> : huile spécifique moto (l’embrayage baigne souvent dans l’huile moteur).</li><li><b>Chaîne</b> : graissage et tension.</li><li><b>Liquide de frein</b> : tous les 2 ans environ.</li><li><b>Pneus</b> : contrôle de la pression chaque semaine. Lis la date de fabrication (code <b>DOT</b>, 4 chiffres : semaine puis année). Au-delà de 5 à 6 ans, la gomme durcit, même avec beaucoup de profil.</li><li><b>Jeux de soupapes</b> selon le carnet.</li></ul>' },
            { t: 'check', q: 'Que signifie un code DOT « 2321 » sur un pneu ?', a: 'Fabriqué la 23e semaine de 2021', w: ['2 321 km parcourus', 'Pression de 2,3 bars', 'Taille 23 pouces'] },
          ],
        },
        {
          id: 'mo6l2', title: 'Repérer une chute',
          cards: [
            { t: 'text', h: 'Les indices', b: '<ul><li>Des <b>leviers</b>, des <b>embouts de guidon</b>, des repose-pieds ou des carters rayés ou neufs sur un seul côté.</li><li>Un guidon qui n’est pas droit quand la roue l’est.</li><li>Des <b>joints spi de fourche</b> qui fuient (traces d’huile sur les tubes).</li><li>Un jeu ou un « point dur » dans la <b>direction</b>.</li></ul>' },
            { t: 'check', q: 'Des leviers rayés d’un seul côté indiquent souvent…', a: 'Une chute', w: ['Une moto neuve', 'Un entretien parfait', 'Un pneu crevé'] },
          ],
        },
        {
          id: 'mo6l3', title: 'L’hivernage',
          cards: [
            { t: 'text', h: 'Bien stocker sa moto', b: '<ul><li>Batterie sur un <b>chargeur d’entretien</b> (ou débranchée).</li><li>Réservoir <b>plein</b> pour éviter la rouille, avec éventuellement un stabilisateur d’essence.</li><li>Chaîne graissée, pneus gonflés, moto au sec et sur béquille si possible.</li></ul>' },
            { t: 'fact', b: '<p>Une moto qui reste immobile des mois avec de l’essence ancienne peut avoir les <b>injecteurs</b> ou les <b>carburateurs</b> encrassés au printemps.</p>' },
            { t: 'check', q: 'Pourquoi laisser le réservoir plein pendant l’hiver ?', a: 'Pour éviter la rouille à l’intérieur', w: ['Pour que la moto soit plus lourde', 'C’est obligatoire par la loi', 'Pour réchauffer le moteur'] },
          ],
        },
      ],
      quiz: [
        { id: 'mo6q1', q: 'Pourquoi utiliser une huile spécifique moto ?', a: 'L’embrayage baigne souvent dans l’huile moteur', w: ['Pour la couleur', 'Pour aller plus vite', 'Ce n’est pas nécessaire'] },
        { id: 'mo6q2', q: 'Après combien d’années un pneu moto devient-il dur, même s’il a du profil ?', a: 'Environ 5 à 6 ans', w: ['6 mois', '20 ans', 'Jamais'] },
        { id: 'mo6q3', q: 'Que révèlent des traces d’huile sur les tubes de fourche ?', a: 'Des joints spi qui fuient', w: ['Une chaîne bien graissée', 'Un réservoir trop plein', 'Rien de grave, c’est normal'] },
        { id: 'mo6q4', q: 'Que faire de la batterie pendant l’hiver ?', a: 'La brancher sur un chargeur d’entretien', w: ['La jeter', 'La laisser se décharger', 'La mettre au congélateur'] },
        { id: 'mo6q5', q: 'Tous les combien changer le liquide de frein ?', a: 'Environ tous les 2 ans', w: ['Tous les 10 ans', 'Jamais', 'Chaque mois'] },
        { id: 'mo6q6', q: 'Un guidon pas droit quand la roue est droite fait penser à…', a: 'Une chute ou un choc', w: ['Un pneu neuf', 'Une batterie faible', 'Une huile trop vieille'] },
        { id: 'mo6q7', q: 'À quelle fréquence vérifier la pression des pneus ?', a: 'Chaque semaine environ', w: ['Une fois par an', 'Jamais', 'Tous les 10 000 km'] },
        { id: 'mo6q8', ...TF('Une essence trop vieille peut encrasser injecteurs ou carburateurs.', true) },
      ],
    },

    // ------------------------------------------------------------------ MO7
    {
      id: 'mo7', emoji: '🚀', title: 'Les nouveautés moto',
      summary: 'Boîtes automatisées, radars, motos électriques et normes Euro 5+.',
      lessons: [
        {
          id: 'mo7l1', title: 'Les boîtes automatisées',
          cards: [
            { t: 'text', h: 'Fini l’embrayage ?', b: '<ul><li><b>Honda DCT</b> (depuis 2010) : boîte à double embrayage, en mode automatique ou manuel.</li><li><b>Honda E-Clutch</b> (2024) : la boîte reste classique, mais l’embrayage se gère tout seul.</li><li><b>Yamaha Y-AMT</b> (2024, sur la MT-09) : boîte automatisée sans levier d’embrayage.</li><li><b>BMW ASA</b> (2024, sur la R 1300 GS) : boîte automatisée elle aussi.</li></ul>' },
            { t: 'check', q: 'Quelle marque a lancé la boîte Y-AMT en 2024 ?', a: 'Yamaha', w: ['Honda', 'BMW', 'Ducati'] },
          ],
        },
        {
          id: 'mo7l2', title: 'Radar et électronique',
          cards: [
            { t: 'text', h: 'La moto devient intelligente', b: '<p>En 2021, la <b>Ducati Multistrada V4</b> et la <b>KTM 1290 Super Adventure</b> ont introduit des <b>radars</b> sur moto : régulateur de vitesse adaptatif et alerte d’angle mort.</p><p>Les écrans TFT connectés (navigation, appels, musique) sont désormais courants.</p>' },
            { t: 'check', q: 'À quoi sert le radar avant sur une moto récente ?', a: 'Au régulateur de vitesse adaptatif', w: ['À mesurer la pression des pneus', 'À détecter la pluie', 'À recharger la batterie'] },
          ],
        },
        {
          id: 'mo7l3', title: 'Électrique et normes',
          cards: [
            { t: 'text', h: 'La moto électrique', b: '<p>Des marques comme <b>Zero Motorcycles</b> et <b>LiveWire</b> (issue de Harley-Davidson) proposent des motos électriques : couple instantané, silence, quasiment pas d’entretien. Leurs points faibles restent le prix, l’<b>autonomie</b> et le temps de recharge, surtout sur autoroute.</p><p>L’italien <b>Energica</b>, pionnier de la sportive électrique, a fait faillite en 2024 : le marché reste difficile.</p>' },
            { t: 'text', h: 'Euro 5+', b: '<p>Depuis 2024, les motos neuves respectent la norme <b>Euro 5+</b> : émissions plus basses et surveillance renforcée du catalyseur par l’électronique de bord (OBD).</p>' },
            { t: 'check', q: 'Quel est le principal frein des motos électriques ?', a: 'Le prix, l’autonomie et le temps de recharge', w: ['Le bruit', 'Le manque de couple', 'L’entretien très coûteux'] },
          ],
        },
      ],
      quiz: [
        { id: 'mo7q1', q: 'Depuis quand Honda propose-t-il la boîte DCT ?', a: '2010', w: ['1990', '2024', '2000'] },
        { id: 'mo7q2', q: 'Sur quelle moto BMW a lancé la boîte ASA ?', a: 'La R 1300 GS', w: ['La S 1000 RR', 'La F 900 R', 'La C 400'] },
        { id: 'mo7q3', q: 'Quelles motos ont introduit le radar en 2021 ?', a: 'La Ducati Multistrada V4 et la KTM 1290 Super Adventure', w: ['La Yamaha MT-07 et la Honda CB500', 'La Harley Sportster', 'La Suzuki SV650'] },
        { id: 'mo7q4', q: 'Quelle marque de motos électriques est issue de Harley-Davidson ?', a: 'LiveWire', w: ['Zero', 'Energica', 'Brutus'] },
        { id: 'mo7q5', q: 'Quelle norme respectent les motos neuves depuis 2024 ?', a: 'Euro 5+', w: ['Euro 3', 'Euro 7', 'Aucune'] },
        { id: 'mo7q6', q: 'Quel est l’avantage d’une moto électrique ?', a: 'Un couple instantané et très peu d’entretien', w: ['Une autonomie illimitée', 'Un prix très bas', 'Un bruit puissant'] },
        { id: 'mo7q7', q: 'Qu’est-ce que la Honda E-Clutch ?', a: 'Un embrayage géré automatiquement sur une boîte classique', w: ['Une boîte CVT', 'Un moteur électrique', 'Un frein ABS'] },
        { id: 'mo7q8', ...TF('Energica, pionnier italien de la moto électrique, a fait faillite en 2024.', true) },
      ],
    },
  ],
};
