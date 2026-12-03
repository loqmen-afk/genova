// Cursus mécanique automobile — 1re moitié : le moteur, puis transmission et liaison au sol.
// Structure inspirée des formations de mécanicien polyvalent (organes, fonctionnement, pannes, diagnostic).
import * as S from './svg-meca.js';

const TF = (q, vrai, x) => ({ q, a: vrai ? 'Vrai' : 'Faux', w: [vrai ? 'Faux' : 'Vrai'], x });
const vid = (items) => ({ t: 'video', h: '🎥 Voir en vidéo', items });

export const MODULES_1 = [
  // =============================================================== LE MOTEUR
  {
    id: 'v1', emoji: '⚙️', title: 'Les organes du moteur',
    summary: 'Bloc, culasse, piston, bielle, vilebrequin : le squelette du moteur, pièce par pièce.',
    lessons: [
      {
        id: 'v1l1', title: 'Vue d’ensemble en coupe',
        cards: [
          { t: 'text', h: '⚙️ Un moteur, c’est quoi ?', b: '<p class="lead">Un moteur thermique transforme l’énergie du carburant en <b>mouvement de rotation</b>.</p><p>Le principe tient en une phrase : on enferme de l’air et du carburant dans un cylindre, on les fait brûler, les gaz chauds se dilatent et <b>poussent un piston</b>. Ce va-et-vient est transformé en rotation, qui finit par faire tourner les roues.</p><span class="analogy">Imagine une seringue bouchée : si tu chauffes fortement l’air à l’intérieur, il pousse le piston. Le moteur fait la même chose, mais en brûlant du carburant des dizaines de fois par seconde.</span>' },
          { t: 'svg', h: '🔍 Le moteur en coupe', svg: S.moteurCoupe, cap: 'Un cylindre vu en coupe. Un moteur de voiture en compte souvent 3, 4 ou 6.' },
          { t: 'text', h: '🧱 Organes fixes et organes mobiles', b: '<p>En atelier, on classe les pièces en deux familles :</p><ul><li><b>Organes fixes</b> : le <b>bloc moteur</b> (ou bloc-cylindres), la <b>culasse</b> qui le ferme par le haut, le <b>joint de culasse</b> entre les deux, et le <b>carter d’huile</b> en bas.</li><li><b>Organes mobiles</b> : les <b>pistons</b> et leurs <b>segments</b>, les <b>bielles</b>, le <b>vilebrequin</b>, le <b>volant moteur</b>, et dans la culasse les <b>soupapes</b> et les <b>arbres à cames</b>.</li></ul>' },
          { t: 'text', h: '🔗 Le trajet de l’énergie, du carburant aux roues', b: '<ol class="steps"><li>L’air et le carburant entrent dans le <b>cylindre</b>.</li><li>Le mélange brûle : la pression pousse le <b>piston</b> vers le bas.</li><li>La <b>bielle</b> transmet cette poussée au <b>vilebrequin</b>, qui se met à tourner.</li><li>Le <b>volant moteur</b>, au bout du vilebrequin, régularise la rotation.</li><li>L’<b>embrayage</b> puis la <b>boîte de vitesses</b> adaptent la vitesse de rotation.</li><li>La transmission envoie le mouvement aux <b>roues</b>.</li></ol>' },
          { t: 'match', q: 'Relie chaque pièce à son rôle', pairs: [['Piston', 'Reçoit la poussée de la combustion'], ['Bielle', 'Relie le piston au vilebrequin'], ['Vilebrequin', 'Transforme le va-et-vient en rotation'], ['Culasse', 'Ferme le haut des cylindres']] },
          { t: 'fact', b: '<p>À 3 000 tr/min, chaque cylindre d’un moteur 4 temps reçoit <b>25 explosions par seconde</b>, et son piston monte puis descend <b>50 fois par seconde</b>.</p>' },
          { t: 'key', b: '<p>Les pièces <b>fixes</b> forment l’enveloppe (bloc, culasse, carter). Les pièces <b>mobiles</b> forment l’équipage mobile (piston, bielle, vilebrequin) et la distribution (soupapes, arbres à cames).</p>' },
        ],
      },
      {
        id: 'v1l2', title: 'Le haut moteur : culasse et soupapes',
        cards: [
          { t: 'text', h: '🏠 La culasse, le « toit » du moteur', b: '<p class="lead">La culasse ferme le haut des cylindres. C’est la pièce la plus complexe du moteur.</p><p>Souvent en aluminium, elle contient :</p><ul><li>les <b>conduits d’admission</b> (air frais) et d’<b>échappement</b> (gaz brûlés) ;</li><li>les <b>soupapes</b> : 2 ou 4 par cylindre (16 soupapes = 4 cylindres × 4) ;</li><li>le ou les <b>arbres à cames</b> qui les ouvrent, au-dessus (« ACT » : arbre à cames en tête) ;</li><li>les <b>bougies</b> (essence) ou les <b>injecteurs</b> et <b>bougies de préchauffage</b> (diesel).</li></ul>' },
          { t: 'text', h: '🚪 Les soupapes, les portes du cylindre', b: '<p>Chaque cylindre a au moins deux « portes » :</p><ul><li>la <b>soupape d’admission</b>, la plus grande, laisse <b>entrer</b> l’air ;</li><li>la <b>soupape d’échappement</b> laisse <b>sortir</b> les gaz brûlés, très chauds (jusqu’à 700 °C et plus).</li></ul><p>Une <b>came</b> (une bosse sur l’arbre à cames) appuie sur la soupape pour l’ouvrir ; un <b>ressort</b> la referme. Le moment exact d’ouverture est réglé par la <b>distribution</b>.</p><span class="analogy">Les soupapes sont comme les portes d’un sas : on ouvre pour faire entrer, on ferme tout pendant l’explosion, puis on ouvre l’autre porte pour faire sortir.</span>' },
          { t: 'text', h: '🛡️ Le joint de culasse', b: '<p>Il assure l’étanchéité entre bloc et culasse pour trois circuits à la fois : la <b>compression</b>, l’<b>huile</b> et le <b>liquide de refroidissement</b>. S’il « claque » (souvent après une surchauffe), ces fluides se mélangent.</p><p><b>Symptômes</b> :</p><ul><li>fumée blanche à l’odeur sucrée ;</li><li>perte de liquide de refroidissement sans fuite visible ;</li><li>« mayonnaise » sous le bouchon d’huile ;</li><li>bulles dans le vase d’expansion, surchauffe.</li></ul>' },
          { t: 'check', q: 'Que signifie « 16 soupapes » sur un 4 cylindres ?', a: '4 soupapes par cylindre', w: ['16 cylindres', '16 chevaux', '16 bougies'] },
          { t: 'key', b: '<p>Un joint de culasse claque presque toujours après une <b>surchauffe</b>. Si l’aiguille de température monte dans le rouge : on s’arrête tout de suite.</p>' },
          vid([['La culasse et les soupapes expliquées', 'culasse soupapes arbre à cames fonctionnement explication'], ['Symptômes d’un joint de culasse HS', 'symptômes joint de culasse claqué']]),
        ],
      },
      {
        id: 'v1l3', title: 'Le bas moteur : l’équipage mobile',
        cards: [
          { t: 'text', h: '🔩 Piston, segments, bielle, vilebrequin', b: '<p class="lead">Le « bas moteur » transforme la poussée des gaz en rotation.</p><ul><li>Le <b>piston</b> coulisse dans le cylindre. Ses <b>segments</b> (3 en général) font l’étanchéité : 2 segments de compression et 1 segment racleur qui renvoie l’huile vers le carter. Des segments usés = <b>consommation d’huile</b> et fumée bleue.</li><li>La <b>bielle</b> relie le piston au vilebrequin via des <b>coussinets</b> (fines bagues lubrifiées).</li><li>Le <b>vilebrequin</b> tourne sur ses <b>paliers</b>. À son bout, le <b>volant moteur</b> régularise la rotation et sert d’appui à l’embrayage.</li></ul>' },
          { t: 'text', h: '🛢️ Pourquoi l’huile est vitale ici', b: '<p>Entre le vilebrequin et les coussinets, il n’y a <b>jamais de contact métal contre métal</b> : un film d’huile sous pression, plus fin qu’un cheveu, les sépare.</p><ol class="steps"><li>La <b>pompe à huile</b> aspire l’huile dans le carter.</li><li>Elle la pousse sous pression vers les <b>paliers</b> du vilebrequin.</li><li>Des canaux percés dans le vilebrequin l’amènent aux <b>coussinets de bielle</b>.</li><li>L’huile retombe dans le carter, et le cycle recommence.</li></ol><span class="analogy">C’est comme faire glisser deux plaques de verre l’une sur l’autre avec une goutte d’eau entre les deux : elles ne se touchent jamais.</span>' },
          { t: 'fact', b: '<p>Un « bruit de bielle » (claquement grave et sourd qui augmente avec l’accélération) signale des coussinets usés, souvent faute d’huile : c’est une panne grave.</p>' },
          { t: 'sound', h: '🔊 Écoute : un moteur sain, puis un bruit de bielle', b: '<p>Lance les deux et fais monter le régime : le bruit de bielle est un <b>cognement métallique</b> qui suit le régime. À l’achat d’une voiture d’occasion, c’est un bruit qui doit te faire partir.</p>', engines: ['i4', 'bielle'], yt: [['Vrai bruit de bielle (vidéo)', 'bruit de bielle moteur son'], ['Moteur sain au ralenti', 'moteur 4 cylindres essence ralenti son']] },
          { t: 'order', q: 'Remets la transmission de l’effort dans l’ordre', items: ['Combustion', 'Piston', 'Bielle', 'Vilebrequin', 'Volant moteur'] },
          vid([['Le moteur à 4 temps expliqué en animation 3D', 'moteur 4 temps animation 3D explication français'], ['Les pièces d’un moteur (piston, bielle, vilebrequin)', 'pièces moteur piston bielle vilebrequin explication']]),
        ],
      },
      {
        id: 'v1l4', title: '🛠️ Atelier 1 : prépare les pistons et monte le bas moteur',
        cards: [
          { t: 'text', h: 'À toi de jouer, mécanicien', b: '<p>Tu connais les pièces : maintenant, tu les montes. D’abord un <b>piston complet</b>, composant par composant, puis le <b>bas moteur</b> entier : coussinets, vilebrequin, chapeaux serrés dans l’ordre, et les 4 pistons.</p>' },
          { t: 'kit', kit: 'piston' },
          { t: 'atelier', stage: 'bas' },
        ],
      },
      {
        id: 'v1l5', title: '🛠️ Atelier 2 : les soupapes et la culasse',
        cards: [
          { t: 'kit', kit: 'soupape' },
          { t: 'atelier', stage: 'haut' },
          { t: 'key', b: '<p>Les trois réflexes du monteur : <b>huiler</b> ce qui frotte, <b>serrer du centre vers l’extérieur</b> en plusieurs passages, et <b>remplacer</b> joints et vis à usage unique.</p>' },
        ],
      },
    ],
    quiz: [
      { id: 'v1q1', q: 'Lequel est un organe fixe du moteur ?', a: 'La culasse', w: ['Le piston', 'La bielle', 'Le vilebrequin'] },
      { id: 'v1q2', q: 'Quels circuits le joint de culasse sépare-t-il ?', a: 'Compression, huile et liquide de refroidissement', w: ['Essence et électricité', 'Air et lumière', 'Freins et direction'] },
      { id: 'v1q3', q: 'De la mayonnaise sous le bouchon d’huile peut indiquer…', a: 'Un joint de culasse défectueux', w: ['Un pneu crevé', 'Une batterie faible', 'Une bonne huile'] },
      { id: 'v1q4', q: 'Quel segment renvoie l’huile vers le carter ?', a: 'Le segment racleur', w: ['Le segment de feu', 'La bielle', 'La soupape'] },
      { id: 'v1q5', q: 'Des segments usés provoquent…', a: 'Une consommation d’huile et de la fumée bleue', w: ['Un meilleur rendement', 'Un bruit de frein', 'Une panne de radio'] },
      { id: 'v1q6', q: 'À quoi servent les coussinets ?', a: 'De surface de frottement lubrifiée entre bielle et vilebrequin', w: ['À filtrer l’air', 'À allumer le mélange', 'À refroidir le turbo'] },
      { id: 'v1q7', q: 'Un claquement grave qui augmente avec l’accélération peut signaler…', a: 'Des coussinets de bielle usés', w: ['Un pneu sous-gonflé', 'Un essuie-glace usé', 'Rien de grave'] },
      { id: 'v1q8', ...TF('« ACT » signifie que l’arbre à cames est en tête, dans la culasse.', true) },
    ],
  },
  {
    id: 'v2', emoji: '🔄', title: 'Le cycle 4 temps et les chiffres',
    summary: 'Admission, compression, combustion, échappement ; cylindrée, compression, couple et puissance.',
    lessons: [
      {
        id: 'v2l1', title: 'Les 4 temps',
        cards: [
          { t: 'text', h: '🔄 Un moteur respire', b: '<p class="lead">Un moteur fonctionne comme un poumon : il <b>aspire</b>, <b>comprime</b>, <b>brûle</b> et <b>expulse</b>.</p><p>Ces 4 étapes s’appellent les <b>4 temps</b>. Chaque temps correspond à une montée ou une descente du piston. Il faut donc <b>2 tours de vilebrequin</b> pour faire un cycle complet.</p><span class="analogy">Pour retenir : « J’aspire, je serre, ça pousse, je souffle ».</span>' },
          { t: 'svg', h: '🎬 Un cycle = 2 tours de vilebrequin', svg: S.cycle4T, cap: 'Les soupapes s’ouvrent au bon moment grâce aux arbres à cames.' },
          { t: 'text', h: '📋 Ce qui se passe à chaque temps', b: '<ol class="steps"><li><b>Admission</b> : le piston descend, la soupape d’admission s’ouvre, l’air (et l’essence en injection indirecte) entre.</li><li><b>Compression</b> : tout est fermé, le piston remonte et comprime le mélange (×10 à ×20).</li><li><b>Combustion-détente</b> : l’étincelle de la bougie (essence) ou l’auto-inflammation (diesel) enflamme le mélange : le piston est violemment repoussé. C’est le <b>seul temps moteur</b>.</li><li><b>Échappement</b> : le piston remonte et chasse les gaz par la soupape d’échappement.</li></ol>' },
          { t: 'order', q: 'Remets les 4 temps dans l’ordre', items: ['Admission', 'Compression', 'Combustion-détente', 'Échappement'] },
          { t: 'key', b: '<p>Sur 4 temps, <b>un seul produit de l’énergie</b> (la combustion-détente). Les 3 autres sont « payés » par l’élan du volant moteur et par les autres cylindres : c’est pourquoi un moteur a plusieurs cylindres décalés.</p>' },
          vid([['Le cycle 4 temps en animation', 'cycle 4 temps moteur animation explication'], ['Comment fonctionne un moteur, expliqué simplement', 'comment fonctionne un moteur de voiture expliqué simplement']]),
        ],
      },
      {
        id: 'v2l2', title: 'Cylindrée et taux de compression',
        cards: [
          { t: 'text', h: '📏 La cylindrée', b: '<p class="lead">La cylindrée, c’est le <b>volume d’air</b> que les pistons balaient. Plus elle est grande, plus le moteur peut brûler de carburant à chaque tour.</p><ol class="steps"><li>Surface du piston (π × rayon²). Exemple : alésage 82,5 mm → environ 53,5 cm².</li><li>× la <b>course</b> (distance parcourue par le piston) : 92,8 mm → environ 496 cm³ par cylindre.</li><li>× le nombre de cylindres : 4 × 496 = <b>1 984 cm³</b>, vendu comme un « 2.0 ».</li></ol>' },
          { t: 'text', h: '🗜️ Le taux de compression', b: '<p>C’est le rapport entre le volume quand le piston est en bas (<b>PMB</b>, point mort bas) et quand il est en haut (<b>PMH</b>, point mort haut).</p><ul><li>Essence : environ <b>10 à 12 : 1</b>. Plus haut, le mélange s’enflammerait tout seul (cliquetis).</li><li>Diesel : <b>15 à 18 : 1</b>, car il faut chauffer l’air jusqu’à l’auto-inflammation du gazole.</li></ul><span class="analogy">Quand tu gonfles un pneu de vélo, la pompe chauffe : comprimer de l’air le réchauffe. Le diesel utilise exactement ce phénomène pour s’enflammer sans bougie.</span>' },
          { t: 'check', q: 'Pourquoi le diesel a-t-il un taux de compression plus élevé ?', a: 'Pour chauffer l’air assez pour que le gazole s’enflamme seul', w: ['Pour faire plus de bruit', 'Parce qu’il a plus de cylindres', 'Pour consommer plus'] },
          { t: 'key', b: '<p>Un « 1.6 », un « 2.0 », un « 3.0 » : c’est la cylindrée arrondie en litres. Elle ne dit pas tout : un 1.5 turbo moderne peut être plus puissant qu’un vieux 2.0 atmosphérique.</p>' },
        ],
      },
      {
        id: 'v2l3', title: 'Couple, puissance et courbes',
        cards: [
          { t: 'text', h: 'Deux chiffres à ne pas confondre', b: '<ul><li>Le <b>couple</b> (Nm) : la force de rotation à un instant donné. Il fait les <b>reprises</b>.</li><li>La <b>puissance</b> (kW ou ch) = couple × régime. Elle fait la <b>vitesse</b> et les accélérations à haut régime. <b>1 kW = 1,36 ch</b>.</li></ul><p>Un diesel ou un essence turbo offre beaucoup de couple dès 1 500 – 2 000 tr/min : il est agréable en ville. Un moteur atmosphérique sportif donne sa puissance très haut dans les tours.</p>' },
          { t: 'match', q: 'Relie chaque terme à sa définition', pairs: [['PMH', 'Piston tout en haut'], ['PMB', 'Piston tout en bas'], ['Couple', 'Force de rotation (Nm)'], ['Puissance', 'Couple × régime (kW, ch)']] },
          { t: 'fact', b: '<p>Sur une carte grise belge (certificat d’immatriculation), la puissance est indiquée en <b>kW</b> (case P.2), la cylindrée en cm³ (case P.1).</p>' },
          vid([['Couple et puissance : la différence simplement', 'couple et puissance moteur différence expliqué simplement']]),
        ],
      },
      {
        id: 'v2l4', title: 'Essence ou diesel : la vraie différence',
        cards: [
          { t: 'text', h: '⛽ Deux façons d’allumer le feu', b: '<p class="lead">La vraie différence n’est pas le carburant : c’est la <b>façon de l’enflammer</b>.</p><ul><li><b>Essence</b> : le mélange est comprimé « gentiment » (10-12 : 1) puis une <b>bougie</b> fait une étincelle au bon moment.</li><li><b>Diesel</b> : on comprime l’air très fort (15-18 : 1) ; il dépasse 500 °C. On injecte le gazole : il <b>s’enflamme tout seul</b>. Pas de bougie d’allumage, seulement des bougies de <b>préchauffage</b> pour le démarrage à froid.</li></ul>' },
          { t: 'text', h: '⚖️ Ce que ça change pour toi', b: '<ul><li><b>Couple</b> : le diesel pousse fort dès 1 500 tr/min ; l’essence aime monter dans les tours.</li><li><b>Consommation</b> : un diesel consomme environ 15 à 20 % de moins (le gazole contient plus d’énergie par litre).</li><li><b>Régime maximal</b> : environ 4 500 à 5 000 tr/min en diesel, 6 500 et plus en essence.</li><li><b>Bruit</b> : le « claquement » typique du diesel vient de l’inflammation brutale du gazole.</li><li><b>Entretien</b> : le diesel moderne a un <b>FAP</b> (filtre à particules) qui doit se régénérer en roulant longtemps : il déteste les petits trajets en ville.</li></ul>' },
          { t: 'sound', h: '🔊 Écoute la différence', b: '<p>Lance les deux au ralenti, puis donne un <b>coup d’accélérateur</b>. Le diesel est plus grave, plus « claquant », et monte moins haut.</p>', engines: ['i4', 'diesel'], yt: [['Vrai son : diesel au ralenti', 'moteur diesel ralenti bruit claquement'], ['Vrai son : essence au ralenti', 'moteur essence ralenti son'], ['Essence ou diesel : la différence expliquée', 'différence moteur essence diesel explication animation']] },
          { t: 'soundquiz', q: 'Écoute : ce moteur est-il essence ou diesel ?', a: 'diesel', w: ['i4', 'v6'], x: 'Le claquement sec et le son grave trahissent le diesel : le gazole s’enflamme d’un coup sous la compression.' },
          { t: 'check', q: 'Tu fais 8 000 km par an, surtout en ville. Que choisir ?', a: 'Un moteur essence (ou hybride)', w: ['Un gros diesel', 'Un diesel sans entretien'], x: 'En petits trajets, le FAP d’un diesel ne peut pas se régénérer : il se bouche. Le diesel devient intéressant au-delà d’environ 20 000 km par an, surtout sur autoroute.' },
          { t: 'key', b: '<p><b>Essence</b> = étincelle, tours élevés, idéal pour la ville. <b>Diesel</b> = auto-inflammation, couple et sobriété, idéal pour les gros rouleurs. Et en Belgique, vérifie toujours les règles <b>LEZ</b> (Bruxelles, Anvers, Gand) avant d’acheter un diesel.</p>' },
        ],
      },
      {
        id: 'v2l5', title: 'Combien de cylindres ? Du monocylindre au V8',
        cards: [
          { t: 'text', h: '🧩 Les architectures', b: '<p class="lead">Plus un moteur a de cylindres, plus les explosions sont rapprochées : il est <b>plus doux</b> et peut être <b>plus puissant</b>, mais aussi plus lourd, plus cher et plus gourmand.</p><ul><li><b>En ligne</b> : cylindres alignés. 3 cylindres (1.0 TSI), 4 cylindres (le plus courant), 6 en ligne (BMW, réputé très doux).</li><li><b>En V</b> : deux rangées en V. V6 (Audi 3.0 TFSI), V8 (RS6, M5), V10, V12. Plus compact en longueur.</li><li><b>À plat (boxer)</b> : cylindres face à face. Porsche, Subaru, et les motos BMW « R ».</li><li><b>Moto</b> : monocylindre, bicylindre (Ténéré 700), 4 cylindres (sportives).</li></ul>' },
          { t: 'text', h: '🎵 Pourquoi chaque moteur a « sa » voix', b: '<p>Le son vient des <b>coups de pression</b> envoyés dans l’échappement à chaque explosion. Leur <b>nombre</b> et leur <b>rythme</b> font la signature :</p><ul><li>un 4 cylindres envoie 2 coups par tour, <b>réguliers</b> ;</li><li>un V6 en envoie 3, plus serrés : le son est plus <b>rond</b> ;</li><li>un V8 « crossplane » en envoie 4, mais chaque rangée reçoit ses coups <b>de façon irrégulière</b> : c’est le célèbre « glouglou » ;</li><li>le bicylindre de la Ténéré, calé à 270°, explose avec un rythme <b>boiteux</b> qui imite un V-twin.</li></ul>' },
          { t: 'sound', h: '🔊 Écoute et compare', b: '<p>Lance chaque moteur, fais monter le régime avec le curseur et compare les rythmes.</p>', engines: ['mono', 'twin', 'i4', 'v6', 'v8'], yt: [['Comparatif de sons : 4 cylindres, V6, V8', 'son moteur 4 cylindres vs V6 vs V8 comparaison'], ['Pourquoi un V8 fait ce bruit', 'pourquoi le V8 crossplane fait ce bruit explication'], ['Son de la Yamaha Ténéré 700 (CP2)', 'yamaha tenere 700 son moteur CP2']] },
          { t: 'soundquiz', q: 'Quel moteur entends-tu ?', a: 'v8', w: ['i4', 'v6'], x: 'Le glouglou irrégulier, grave et puissant : c’est un V8 crossplane.' },
          { t: 'soundquiz', q: 'Et celui-ci ? (indice : une moto d’aventure)', a: 'twin', w: ['mono', 'i4'], x: 'Deux explosions avec un rythme boiteux (270° puis 450°) : le bicylindre calé à 270°, comme sur la Ténéré 700.' },
          { t: 'check', q: 'Le 6 cylindres en ligne de BMW est réputé pour…', a: 'Sa douceur : il est naturellement équilibré', w: ['Ses fortes vibrations', 'Sa toute petite cylindrée'], x: 'Les mouvements de ses pistons s’annulent entre eux : pas besoin d’arbre d’équilibrage, il tourne comme une turbine.' },
        ],
      },
    ],
    quiz: [
      { id: 'v2q1', q: 'Combien de tours fait le vilebrequin pendant un cycle à 4 temps ?', a: '2', w: ['1', '4', '8'] },
      { id: 'v2q2', q: 'Pendant quel temps les deux soupapes sont-elles fermées et le piston monte ?', a: 'La compression', w: ['L’admission', 'L’échappement', 'Aucun'] },
      { id: 'v2q3', q: 'Comment calcule-t-on la cylindrée d’un cylindre ?', a: 'Surface du piston × course', w: ['Poids × vitesse', 'Nombre de soupapes × 2', 'Puissance ÷ couple'] },
      { id: 'v2q4', q: 'Quel est le taux de compression typique d’un diesel ?', a: '15 à 18 : 1', w: ['2 à 3 : 1', '6 à 8 : 1', '50 : 1'] },
      { id: 'v2q5', q: 'Que signifie PMH ?', a: 'Point mort haut', w: ['Puissance maximale horaire', 'Pression moyenne de l’huile', 'Pompe manuelle hydraulique'] },
      { id: 'v2q6', q: 'Comment obtient-on la puissance ?', a: 'Couple × régime', w: ['Cylindrée ÷ 2', 'Couple − régime', 'Vitesse × poids'] },
      { id: 'v2q7', q: 'Dans quelle unité la carte grise indique-t-elle la puissance ?', a: 'kW', w: ['ch', 'Nm', 'tr/min'] },
      { id: 'v2q8', ...TF('Le temps de combustion-détente est le seul qui produit de l’énergie.', true) },
      { id: 'v2q9', q: 'Comment le gazole s’enflamme-t-il dans un diesel ?', a: 'Tout seul, au contact de l’air très chaud comprimé', w: ['Grâce à une bougie d’allumage', 'Grâce au pot d’échappement', 'Grâce à la batterie'] },
      { id: 'v2q10', q: 'À quoi servent les bougies de préchauffage d’un diesel ?', a: 'À faciliter le démarrage à froid', w: ['À créer l’étincelle à chaque cycle', 'À refroidir le moteur', 'À allumer les phares'] },
      { id: 'v2q11', q: 'D’où vient le « glouglou » d’un V8 crossplane ?', a: 'Chaque rangée reçoit ses explosions de façon irrégulière', w: ['D’un turbo cassé', 'D’un pot percé', 'De l’huile qui bout'] },
      { id: 'v2q12', q: 'Pour qui un diesel moderne est-il le plus adapté ?', a: 'Les gros rouleurs, surtout sur autoroute', w: ['Les petits trajets en ville', 'Ceux qui roulent 3 000 km par an', 'Personne'] },
    ],
  },
  {
    id: 'v3', emoji: '⛓️', title: 'La distribution',
    summary: 'Arbres à cames, courroie ou chaîne, calage, tendeurs : la pièce qui peut détruire un moteur.',
    lessons: [
      {
        id: 'v3l1', title: 'Le rôle de la distribution',
        cards: [
          { t: 'svg', h: 'Une distribution par courroie', svg: S.distribution, cap: 'Le pignon de vilebrequin entraîne les deux arbres à cames : 2 tours de vilebrequin = 1 tour d’arbre à cames.' },
          { t: 'text', h: 'Synchroniser', b: '<p>La distribution relie le <b>vilebrequin</b> aux <b>arbres à cames</b> pour que les soupapes s’ouvrent exactement au bon moment. Le réglage s’appelle le <b>calage</b>. Les <b>galets</b> guident la courroie, le <b>tendeur</b> maintient sa tension, et souvent la <b>pompe à eau</b> est entraînée par la même courroie.</p>' },
          { t: 'key', b: '<p>Quand on change une courroie de distribution, on change le <b>kit complet</b> : courroie, galets, tendeur, et généralement la <b>pompe à eau</b>.</p>' },
        ],
      },
      {
        id: 'v3l2', title: 'Courroie, chaîne, bain d’huile',
        cards: [
          { t: 'text', h: 'Les trois technologies', b: '<ul><li><b>Courroie sèche</b> : silencieuse, légère. Remplacement selon le constructeur : souvent tous les <b>5 à 10 ans</b> ou <b>90 000 à 240 000 km</b>, au premier terme atteint.</li><li><b>Chaîne</b> : prévue pour durer longtemps, mais ses <b>guides</b> (souvent en plastique) et son <b>tendeur hydraulique</b> s’usent, surtout si les vidanges ont été négligées. Signe : <b>claquement de 2 à 3 s au démarrage à froid</b>.</li><li><b>Courroie à bain d’huile</b> (PureTech, EcoBoost…) : elle baigne dans l’huile et peut se désagréger si l’huile n’est pas la bonne.</li></ul>' },
          { t: 'text', h: 'Le moteur « à interférence »', b: '<p>Sur la plupart des moteurs modernes, pistons et soupapes occupent le même espace à des moments différents. Si la distribution casse ou saute, les pistons <b>frappent les soupapes</b> : soupapes tordues, pistons marqués, culasse à refaire, voire moteur à remplacer.</p>' },
          { t: 'check', q: 'Quel symptôme trahit une chaîne de distribution fatiguée ?', a: 'Un claquement de 2-3 secondes au démarrage à froid', w: ['Un sifflement de pneu', 'Un voyant de lave-glace', 'Une radio qui grésille'] },
        ],
      },
      {
        id: 'v3l3', title: 'Le calage variable',
        cards: [
          { t: 'text', h: 'VVT, VANOS, ShiftCam…', b: '<p>Les moteurs modernes peuvent <b>décaler les arbres à cames</b> pendant que le moteur tourne : plus de couple en bas, plus de puissance en haut, moins de consommation. Les noms varient : VANOS (BMW), Valvetronic (BMW, levée variable), calage variable chez VW…</p><p>Ces systèmes fonctionnent avec la pression d’huile : une <b>huile vieille ou inadaptée</b> provoque des défauts (codes P0011, P0016…).</p>' },
          { t: 'match', q: 'Relie chaque moteur à sa distribution', pairs: [['1.2 TSI EA111 (2010)', 'Chaîne'], ['1.0 TSI EA211', 'Courroie sèche'], ['1.2 PureTech (2016)', 'Courroie à bain d’huile'], ['BMW N47', 'Chaîne côté boîte']] },
          vid([['Remplacement d’une courroie de distribution (atelier)', 'remplacement kit distribution courroie tutoriel garage'], ['Chaîne de distribution qui claque : diagnostic', 'chaîne de distribution bruit démarrage à froid diagnostic']]),
        ],
      },
      {
        id: 'v3l4', title: '🛠️ Atelier 3 : caler la distribution',
        cards: [
          { t: 'atelier', stage: 'distri' },
        ],
      },
    ],
    quiz: [
      { id: 'v3q1', q: 'Que relie la distribution ?', a: 'Le vilebrequin aux arbres à cames', w: ['La boîte aux roues', 'Le volant au moteur', 'Le réservoir aux injecteurs'] },
      { id: 'v3q2', q: 'Combien de tours fait l’arbre à cames pour 2 tours de vilebrequin ?', a: '1', w: ['2', '4', '0,5'] },
      { id: 'v3q3', q: 'Lors d’un kit distribution, que change-t-on généralement en plus ?', a: 'Les galets, le tendeur et la pompe à eau', w: ['Les pneus', 'La batterie', 'Les essuie-glaces'] },
      { id: 'v3q4', q: 'Qu’est-ce qu’un moteur à interférence ?', a: 'Un moteur où les pistons heurtent les soupapes si la distribution casse', w: ['Un moteur électrique', 'Un moteur qui brouille la radio', 'Un moteur sans soupape'] },
      { id: 'v3q5', q: 'Quelles pièces s’usent sur une distribution par chaîne ?', a: 'Les guides et le tendeur', w: ['Les plaquettes', 'Les bougies', 'Les amortisseurs'] },
      { id: 'v3q6', q: 'Que signifie VANOS chez BMW ?', a: 'Un calage variable des arbres à cames', w: ['Une boîte automatique', 'Un système de freinage', 'Une option de peinture'] },
      { id: 'v3q7', q: 'Pourquoi une huile inadaptée perturbe-t-elle le calage variable ?', a: 'Il fonctionne grâce à la pression d’huile', w: ['Il fonctionne à l’essence', 'Il fonctionne au liquide de frein', 'Il n’a aucun lien avec l’huile'] },
      { id: 'v3q8', ...TF('Une courroie de distribution se change au premier terme atteint : années ou kilomètres.', true) },
    ],
  },
  {
    id: 'v4', emoji: '💉', title: 'Alimentation et injection',
    summary: 'Injection indirecte, directe, common rail, pompe-injecteur : comment le carburant arrive.',
    lessons: [
      {
        id: 'v4l1', title: 'Côté essence',
        cards: [
          { t: 'text', h: 'Indirecte ou directe ?', b: '<ul><li><b>Injection indirecte</b> (MPI) : l’essence est injectée dans le conduit d’admission, avant la soupape. Simple et fiable, et l’essence « lave » les soupapes.</li><li><b>Injection directe</b> (TSI, TFSI, GDI…) : une <b>pompe haute pression</b> (100 à 350 bar) envoie l’essence directement dans la chambre. Meilleur rendement, mais <b>calamine</b> sur les soupapes d’admission.</li><li><b>Double injection</b> (EA888 gen3, EA211 evo…) : les deux à la fois, pour avoir les avantages sans la calamine.</li></ul>' },
          { t: 'check', q: 'Quel est l’inconvénient de l’injection directe essence ?', a: 'La calamine sur les soupapes d’admission', w: ['Elle consomme plus', 'Elle n’a pas de pompe', 'Elle ne fonctionne qu’en hiver'] },
        ],
      },
      {
        id: 'v4l2', title: 'Côté diesel : du pompe-injecteur au common rail',
        cards: [
          { t: 'svg', h: 'Le common rail', svg: S.commonRail, cap: 'Une pompe haute pression remplit la rampe ; le calculateur ouvre chaque injecteur plusieurs fois par cycle.' },
          { t: 'text', h: 'Les générations VW', b: '<ul><li><b>Pompe rotative</b> (1.9 TDI ALH, années 1990) : mécanique et robuste.</li><li><b>Pompe-injecteur</b> (TDI « PD », 2000-2008) : un injecteur-pompe par cylindre, actionné par l’arbre à cames. Puissant mais bruyant, et exigeant une huile spécifique (VW 505.01).</li><li><b>Common rail</b> (2008 →) : une rampe commune sous très haute pression, plusieurs injections par cycle : plus doux, plus propre.</li></ul>' },
          { t: 'text', h: 'Les bougies de préchauffage', b: '<p>Un diesel n’a pas de bougie d’allumage mais des <b>bougies de préchauffage</b>, qui chauffent la chambre pour faciliter le démarrage à froid (voyant en spirale au tableau de bord). Une bougie HS = démarrage difficile et fumée blanche à froid.</p>' },
          { t: 'match', q: 'Relie chaque technologie à son moteur VW', pairs: [['Pompe rotative', '1.9 TDI ALH'], ['Pompe-injecteur', '2.0 TDI BKD'], ['Common rail', '2.0 TDI EA288'], ['Injection directe essence', '1.4 TSI']] },
        ],
      },
      {
        id: 'v4l3', title: 'Pannes d’injection',
        cards: [
          { t: 'text', h: 'Les symptômes', b: '<ul><li><b>Injecteur qui fuit</b> (diesel) : fumée noire, cliquetis, démarrage difficile, odeur de gazole, voire dilution de l’huile.</li><li><b>Pompe HP fatiguée</b> : manque de puissance, mode dégradé, à-coups.</li><li><b>Filtre à gazole</b> colmaté : perte de puissance. Il se change environ tous les 30 000 à 60 000 km.</li></ul><p>Au diagnostic, on lit les <b>corrections d’injecteurs</b> (équilibrage) pour repérer celui qui faiblit.</p>' },
          { t: 'fact', b: '<p>Mettre de l’essence dans un diesel common rail peut détruire la pompe haute pression : ne démarre surtout pas, fais vidanger le réservoir.</p>' },
          vid([['Common rail : fonctionnement expliqué', 'injection common rail fonctionnement explication'], ['Injection directe et calamine', 'injection directe essence calamine soupapes nettoyage']]),
        ],
      },
    ],
    quiz: [
      { id: 'v4q1', q: 'Où l’essence est-elle injectée en injection indirecte ?', a: 'Dans le conduit d’admission, avant la soupape', w: ['Dans le réservoir', 'Dans l’échappement', 'Dans le carter d’huile'] },
      { id: 'v4q2', q: 'Quelle pression atteint une rampe common rail diesel ?', a: 'Plus de 1 000 à 2 000 bar', w: ['2,5 bar', '10 bar', '50 bar'] },
      { id: 'v4q3', q: 'Quelle huile exigeait le TDI pompe-injecteur ?', a: 'Une huile spécifique VW 505.01', w: ['N’importe quelle huile', 'De l’huile de friture', 'Du liquide de frein'] },
      { id: 'v4q4', q: 'À quoi servent les bougies de préchauffage ?', a: 'À faciliter le démarrage à froid d’un diesel', w: ['À allumer l’essence', 'À chauffer l’habitacle', 'À recharger la batterie'] },
      { id: 'v4q5', q: 'Que faire si on a mis de l’essence dans un diesel ?', a: 'Ne pas démarrer et faire vidanger le réservoir', w: ['Rouler vite pour tout brûler', 'Ajouter de l’eau', 'Rien'] },
      { id: 'v4q6', q: 'Quel est l’intérêt de la double injection ?', a: 'Le rendement de la directe sans la calamine', w: ['Consommer deux fois plus', 'Remplacer le turbo', 'Supprimer la distribution'] },
      { id: 'v4q7', q: 'Une fumée noire et un cliquetis sur un diesel peuvent venir…', a: 'd’un injecteur défectueux', w: ['du liquide lave-glace', 'des pneus', 'de la batterie'] },
      { id: 'v4q8', ...TF('Le common rail permet plusieurs injections par cycle.', true) },
    ],
  },
  {
    id: 'v5', emoji: '🧠', title: 'Allumage, capteurs et calculateur',
    summary: 'Bougies, bobines, calculateur moteur et capteurs : le système nerveux du moteur.',
    lessons: [
      {
        id: 'v5l1', title: 'L’allumage (essence)',
        cards: [
          { t: 'text', h: 'Bougies et bobines', b: '<p>Sur un moteur essence, la <b>bobine</b> transforme le 12 V de la batterie en <b>plusieurs dizaines de milliers de volts</b>, et la <b>bougie</b> produit l’étincelle. Les moteurs modernes ont une <b>bobine-crayon</b> par cylindre.</p><ul><li>Bougies : à changer selon le carnet (souvent 30 000 à 90 000 km).</li><li>Bobine HS : <b>raté d’allumage</b>, moteur qui tremble, voyant moteur qui clignote (code P030x, où x = le cylindre).</li></ul>' },
          { t: 'sound', h: '🔊 Écoute : l’étincelle', b: '<p>Voici le claquement d’une étincelle de 20 000 à 40 000 volts. Dans le moteur, elle se produit des dizaines de fois par seconde dans chaque cylindre.</p>', engines: ['bougie'], yt: [['Tester une bougie et une bobine (étincelle)', 'tester bougie bobine allumage étincelle'], ['Changer ses bougies d’allumage', 'changer bougies allumage tutoriel']] },
          { t: 'check', q: 'Le code P0302 indique…', a: 'Un raté d’allumage sur le cylindre 2', w: ['Un pneu crevé', 'Une panne de climatisation', 'Une batterie neuve'] },
        ],
      },
      {
        id: 'v5l2', title: 'Le calculateur et ses capteurs',
        cards: [
          { t: 'text', h: 'L’ECU, le cerveau', b: '<p>Le <b>calculateur moteur</b> (ECU) décide en permanence de la quantité de carburant, du moment de l’allumage, de la pression du turbo… grâce à des <b>capteurs</b> :</p><ul><li><b>Capteur de vilebrequin</b> (PMH) : position et régime. HS = le moteur ne démarre pas.</li><li><b>Débitmètre</b> : quantité d’air aspirée.</li><li><b>Sonde lambda</b> : oxygène dans l’échappement, pour doser le mélange.</li><li><b>Capteur de cliquetis</b> : détecte les détonations anormales.</li><li><b>Sondes de température</b> (eau, air), <b>capteur de pression</b> de suralimentation…</li></ul>' },
          { t: 'match', q: 'Relie chaque capteur à ce qu’il mesure', pairs: [['Débitmètre', 'La quantité d’air aspirée'], ['Sonde lambda', 'L’oxygène dans l’échappement'], ['Capteur de vilebrequin', 'La position et le régime'], ['Capteur de cliquetis', 'Les détonations anormales']] },
        ],
      },
      {
        id: 'v5l3', title: 'Le voyant moteur',
        cards: [
          { t: 'text', h: 'Fixe ou clignotant ?', b: '<ul><li><b>Voyant orange fixe</b> : défaut enregistré (souvent antipollution). On peut rouler prudemment jusqu’au garage.</li><li><b>Voyant orange clignotant</b> : ratés d’allumage graves. <b>Lever le pied</b> : le catalyseur peut être détruit.</li><li><b>Voyant rouge</b> (huile, température) : <b>s’arrêter immédiatement</b>.</li></ul>' },
          { t: 'key', b: '<p>Un code défaut indique <b>où chercher</b>, pas forcément la pièce à changer. Un code « sonde lambda » peut venir d’une prise d’air ou d’un injecteur.</p>' },
          vid([['Bobine et bougie : diagnostiquer un raté d’allumage', 'raté allumage bobine bougie diagnostic voiture'], ['Les capteurs moteur expliqués', 'capteurs moteur débitmètre sonde lambda explication']]),
        ],
      },
      {
        id: 'v5l4', title: '🛠️ Atelier 4 : la bougie, puis le premier démarrage',
        cards: [
          { t: 'kit', kit: 'bougie' },
          { t: 'atelier', stage: 'final' },
        ],
      },
    ],
    quiz: [
      { id: 'v5q1', q: 'Que fait la bobine d’allumage ?', a: 'Elle transforme le 12 V en très haute tension pour la bougie', w: ['Elle stocke l’essence', 'Elle refroidit le moteur', 'Elle filtre l’air'] },
      { id: 'v5q2', q: 'Que mesure le débitmètre ?', a: 'La quantité d’air aspirée', w: ['La vitesse du vent', 'Le niveau d’huile', 'La pression des pneus'] },
      { id: 'v5q3', q: 'Quel capteur HS empêche souvent le moteur de démarrer ?', a: 'Le capteur de vilebrequin', w: ['Le capteur de pluie', 'La sonde de température extérieure', 'Le capteur de stationnement'] },
      { id: 'v5q4', q: 'Que faire si le voyant moteur clignote ?', a: 'Lever le pied et faire contrôler vite', w: ['Accélérer fort', 'L’ignorer', 'Couper l’autoradio'] },
      { id: 'v5q5', q: 'Que mesure la sonde lambda ?', a: 'L’oxygène dans les gaz d’échappement', w: ['La température de l’habitacle', 'La pression d’huile', 'La vitesse des roues'] },
      { id: 'v5q6', q: 'Un voyant rouge de pression d’huile s’allume. Que faire ?', a: 'S’arrêter immédiatement', w: ['Continuer jusqu’à la maison', 'Accélérer pour faire circuler l’huile', 'Attendre la prochaine vidange'] },
      { id: 'v5q7', q: 'Que signifie ECU ?', a: 'Le calculateur électronique du moteur', w: ['Une unité de carburant', 'Un câble USB', 'Un type de pneu'] },
      { id: 'v5q8', ...TF('Un code défaut désigne toujours directement la pièce à changer.', false, 'Il indique où chercher ; il faut ensuite diagnostiquer.') },
    ],
  },
  {
    id: 'v6', emoji: '🌀', title: 'La suralimentation',
    summary: 'Turbo, géométrie variable, wastegate, intercooler, compresseur : plus d’air, plus de puissance.',
    lessons: [
      {
        id: 'v6l1', title: 'Le turbocompresseur',
        cards: [
          { t: 'svg', h: 'Comment marche un turbo', svg: S.turbo, cap: 'Les gaz chauds font tourner la turbine ; sur le même axe, le compresseur pousse l’air frais dans le moteur.' },
          { t: 'text', h: 'Les éléments', b: '<ul><li><b>Turbine</b> : entraînée par les gaz d’échappement, jusqu’à plus de 200 000 tr/min.</li><li><b>Compresseur</b> : sur le même axe, il comprime l’air d’admission.</li><li><b>Intercooler</b> : refroidit l’air comprimé (l’air froid est plus dense).</li><li><b>Wastegate</b> (essence) ou <b>géométrie variable</b> (diesel, ailettes mobiles) : régulent la pression.</li></ul><p>L’axe tourne sur un film d’<b>huile</b> : une huile dégradée tue le turbo.</p>' },
          { t: 'order', q: 'Remets le trajet de l’air frais dans l’ordre', items: ['Filtre à air', 'Compresseur', 'Intercooler', 'Collecteur d’admission', 'Cylindre'] },
          { t: 'sound', h: '🔊 Écoute : le sifflement du turbo', b: '<p>Compare le même 4 cylindres sans puis avec turbo, et fais monter le régime : le <b>sifflement</b> aigu monte avec la vitesse de la turbine. Un turbo qui siffle <b>beaucoup plus fort</b> que d’habitude, ou qui « hurle », annonce souvent des paliers usés.</p>', engines: ['i4', 'turbo'], yt: [['Le vrai sifflement d’un turbo', 'sifflement turbo son'], ['Turbo HS : les bruits qui doivent alerter', 'turbo hs bruit sifflement symptômes']] },
        ],
      },
      {
        id: 'v6l2', title: 'Downsizing et compresseur',
        cards: [
          { t: 'text', h: 'Plus petit, plus fort', b: '<p>Le <b>downsizing</b> remplace un gros moteur atmosphérique par un plus petit suralimenté : un 1.0 TSI de 110 ch remplace un ancien 1.6 de 102 ch, en consommant moins.</p><p>Le <b>compresseur volumétrique</b>, lui, est entraîné par le moteur (courroie) : pas de temps de réponse. Exemples : Audi 3.0 TFSI, VW 1.4 TSI « Twincharger » (turbo + compresseur).</p>' },
          { t: 'check', q: 'Qu’est-ce qui entraîne un compresseur volumétrique ?', a: 'Le moteur, par courroie', w: ['Les gaz d’échappement', 'Le vent', 'Une batterie séparée'] },
        ],
      },
      {
        id: 'v6l3', title: 'Pannes et bons gestes',
        cards: [
          { t: 'text', h: 'Diagnostiquer un turbo', b: '<ul><li><b>Sifflement</b> fort ou bruit de sirène : paliers usés ou fuite.</li><li><b>Fumée bleue</b> : huile qui passe par le turbo.</li><li><b>Perte de puissance, mode dégradé</b> : souvent une durite d’intercooler fendue, une électrovanne ou des ailettes de géométrie variable grippées (pas forcément le turbo lui-même).</li><li>Huile dans les durites d’admission : un peu est normal, beaucoup ne l’est pas.</li></ul>' },
          { t: 'key', b: '<p>Pour faire durer un turbo : ne pas pousser le moteur à froid, rouler calmement les dernières minutes après un effort, et respecter les <b>vidanges</b>.</p>' },
          vid([['Turbo : fonctionnement en animation', 'turbocompresseur fonctionnement animation explication'], ['Diagnostic turbo : sifflement, fumée, perte de puissance', 'diagnostic turbo sifflement fumée perte de puissance']]),
        ],
      },
      {
        id: 'v6l4', title: '🧩 Monte un turbo',
        cards: [
          { t: 'kit', kit: 'turbo' },
        ],
      },
    ],
    quiz: [
      { id: 'v6q1', q: 'Qu’est-ce qui fait tourner la turbine ?', a: 'Les gaz d’échappement', w: ['La batterie', 'La courroie d’accessoires', 'Le liquide de refroidissement'] },
      { id: 'v6q2', q: 'Pourquoi refroidir l’air avec un intercooler ?', a: 'L’air froid est plus dense : plus d’oxygène', w: ['Pour la climatisation', 'Pour protéger les pneus', 'Pour consommer plus'] },
      { id: 'v6q3', q: 'À quoi sert la wastegate ?', a: 'À limiter la pression du turbo', w: ['À ouvrir le capot', 'À stocker l’huile', 'À freiner'] },
      { id: 'v6q4', q: 'Sur quoi tourne l’axe du turbo ?', a: 'Un film d’huile', w: ['Des roulements à sec', 'De l’eau', 'Rien'] },
      { id: 'v6q5', q: 'Une perte de puissance avec mode dégradé vient souvent…', a: 'd’une durite d’intercooler fendue ou d’une électrovanne', w: ['des essuie-glaces', 'de la radio', 'des sièges'] },
      { id: 'v6q6', q: 'Quel moteur VW combine turbo et compresseur ?', a: 'Le 1.4 TSI Twincharger', w: ['Le 1.9 TDI ALH', 'Le 1.0 TSI', 'Le 2.0 TDI EA288'] },
      { id: 'v6q7', q: 'Qu’est-ce que la géométrie variable ?', a: 'Des ailettes mobiles qui adaptent le turbo au régime', w: ['Un siège réglable', 'Une jante spéciale', 'Un toit ouvrant'] },
      { id: 'v6q8', ...TF('Il faut éviter de pousser un moteur turbo à froid.', true) },
    ],
  },
  {
    id: 'v7', emoji: '🛢️', title: 'Lubrification et refroidissement',
    summary: 'Le circuit d’huile, lire une huile 5W-30, le circuit d’eau et la surchauffe.',
    lessons: [
      {
        id: 'v7l1', title: 'Le circuit d’huile',
        cards: [
          { t: 'svg', h: 'Le trajet de l’huile', svg: S.lubrification, cap: 'La pompe aspire l’huile du carter, elle passe par le filtre puis graisse tout le moteur.' },
          { t: 'text', h: 'Ce que fait l’huile', b: '<p>Elle <b>lubrifie</b> (évite le contact métal contre métal), <b>refroidit</b> (pistons, turbo), <b>nettoie</b> (emporte les particules vers le filtre) et <b>protège</b> de la corrosion. Avec le temps elle se dégrade : d’où la <b>vidange</b>, toujours avec le <b>filtre</b>.</p>' },
          { t: 'order', q: 'Remets le trajet de l’huile dans l’ordre', items: ['Carter', 'Crépine', 'Pompe', 'Filtre', 'Rampe principale', 'Paliers et culasse'] },
        ],
      },
      {
        id: 'v7l2', title: 'Lire une huile',
        cards: [
          { t: 'text', h: '5W-30, ça veut dire quoi ?', b: '<ul><li><b>5W</b> : viscosité à froid (W = Winter). Plus le chiffre est bas, plus l’huile est fluide au démarrage par temps froid.</li><li><b>30</b> : viscosité à chaud (100 °C).</li></ul><p>Mais le plus important est la <b>norme constructeur</b> : <b>VW 504.00 / 507.00</b> (LongLife), <b>VW 508.00 / 509.00</b> (moteurs récents, 0W-20), <b>BMW Longlife-04</b>, <b>VW 505.01</b> (anciens TDI PD)… Elle est écrite sur le bidon et dans le carnet.</p>' },
          { t: 'check', q: 'Dans « 5W-30 », que désigne le « 5W » ?', a: 'La viscosité à froid', w: ['La viscosité à chaud', 'Le prix', 'Le nombre de vidanges'] },
          { t: 'fact', b: '<p>Contrôle la jauge <b>moteur froid, voiture à plat</b>. Le niveau doit être entre MIN et MAX. Trop d’huile est aussi mauvais que pas assez.</p>' },
        ],
      },
      {
        id: 'v7l3', title: 'Le refroidissement',
        cards: [
          { t: 'svg', h: 'Le circuit de refroidissement', svg: S.refroidissement, cap: 'La pompe à eau fait circuler le liquide ; le thermostat ne l’envoie au radiateur que lorsque le moteur est chaud.' },
          { t: 'text', h: 'Les éléments et les pannes', b: '<ul><li><b>Pompe à eau</b> : fuite ou roulement bruyant.</li><li><b>Thermostat</b> : bloqué fermé = surchauffe ; bloqué ouvert = moteur qui chauffe mal et chauffage tiède.</li><li><b>Radiateur et ventilateur</b> : évacuent la chaleur.</li><li><b>Vase d’expansion</b> : contrôle du niveau (moteur froid !).</li><li>Le <b>liquide</b> (G12, G13… chez VW) protège du gel et de la corrosion : ne jamais mélanger n’importe quoi.</li></ul>' },
          { t: 'key', b: '<p>En cas de surchauffe : s’arrêter, couper le moteur, et <b>ne jamais ouvrir le vase d’expansion à chaud</b> (liquide sous pression, risque de brûlure grave).</p>' },
          vid([['Faire sa vidange : étapes et précautions', 'faire sa vidange voiture étapes filtre à huile'], ['Circuit de refroidissement et thermostat expliqués', 'circuit de refroidissement voiture thermostat fonctionnement']]),
        ],
      },
    ],
    quiz: [
      { id: 'v7q1', q: 'Laquelle n’est PAS une fonction de l’huile ?', a: 'Allumer le mélange', w: ['Lubrifier', 'Refroidir', 'Nettoyer'] },
      { id: 'v7q2', q: 'Quelle pièce change-t-on à chaque vidange ?', a: 'Le filtre à huile', w: ['Le thermostat', 'La courroie', 'Le radiateur'] },
      { id: 'v7q3', q: 'Dans « 5W-30 », que désigne le « 30 » ?', a: 'La viscosité à chaud', w: ['La viscosité à froid', 'La température minimale', 'La quantité en litres'] },
      { id: 'v7q4', q: 'Quelle norme d’huile pour un VW à entretien LongLife diesel ?', a: 'VW 507.00', w: ['BMW LL-04 uniquement', 'Aucune', 'DOT 4'] },
      { id: 'v7q5', q: 'Un thermostat bloqué fermé provoque…', a: 'Une surchauffe', w: ['Un moteur trop froid', 'Une panne de radio', 'Un pneu crevé'] },
      { id: 'v7q6', q: 'Comment contrôler le niveau d’huile ?', a: 'Moteur froid, voiture à plat', w: ['En pleine accélération', 'Moteur brûlant en pente', 'Jamais'] },
      { id: 'v7q7', q: 'Que ne faut-il jamais faire en cas de surchauffe ?', a: 'Ouvrir le vase d’expansion à chaud', w: ['S’arrêter', 'Couper le moteur', 'Appeler l’assistance'] },
      { id: 'v7q8', ...TF('Trop d’huile dans le moteur est aussi un problème.', true) },
    ],
  },
  {
    id: 'v8', emoji: '🌿', title: 'La dépollution',
    summary: 'Catalyseur, FAP, EGR, AdBlue, normes Euro : comprendre et éviter les pannes coûteuses.',
    lessons: [
      {
        id: 'v8l1', title: 'La ligne d’échappement moderne',
        cards: [
          { t: 'svg', h: 'De la sortie du moteur au pot', svg: S.depollution, cap: 'Chaque étage traite un polluant différent.' },
          { t: 'match', q: 'Relie chaque organe à son rôle', pairs: [['Catalyseur', 'Transforme CO et HC en CO₂ et eau'], ['FAP', 'Piège les particules de suie'], ['SCR + AdBlue', 'Réduit les oxydes d’azote (NOx)'], ['Vanne EGR', 'Recircule une partie des gaz']] },
        ],
      },
      {
        id: 'v8l2', title: 'Le FAP et ses régénérations',
        cards: [
          { t: 'text', h: 'Pourquoi il se bouche', b: '<p>Le FAP se nettoie en brûlant les suies vers 600 °C (<b>régénération</b>). Il faut pour cela rouler <b>15 à 20 minutes à vitesse soutenue</b> régulièrement. En ville uniquement, il se colmate : voyant FAP, mode dégradé, puis nettoyage ou remplacement (500 à 2 000 €).</p><p>Signes d’une régénération en cours : ventilateur qui tourne après l’arrêt, ralenti plus élevé, odeur chaude.</p>' },
          { t: 'key', b: '<p>Ne <b>coupe pas</b> le moteur en pleine régénération si tu peux l’éviter, et ne fais pas supprimer le FAP : c’est <b>illégal</b> et refusé au contrôle technique belge.</p>' },
          { t: 'check', q: 'Quel usage colmate un FAP ?', a: 'Uniquement de courts trajets en ville', w: ['De longs trajets d’autoroute', 'Rouler à vitesse constante', 'Les voyages en montagne'] },
        ],
      },
      {
        id: 'v8l3', title: 'Normes Euro et LEZ',
        cards: [
          { t: 'text', h: 'Lire la norme de sa voiture', b: '<p>La norme Euro est indiquée sur le <b>certificat de conformité</b>. Repères approximatifs pour les voitures neuves : Euro 4 ≈ 2006, Euro 5 ≈ 2011, Euro 6b ≈ 2015, Euro 6d ≈ 2021.</p><p>Les <b>zones de basses émissions</b> (Bruxelles, Anvers, Gand) restreignent progressivement l’accès des véhicules selon leur norme et leur carburant, avec des calendriers qui évoluent : vérifie-les avant d’acheter un diesel.</p>' },
          { t: 'order', q: 'Remets les normes dans l’ordre chronologique', items: ['Euro 4', 'Euro 5', 'Euro 6b', 'Euro 6d'] },
          vid([['FAP : fonctionnement et régénération', 'filtre à particules FAP régénération fonctionnement'], ['Vanne EGR : rôle et encrassement', 'vanne EGR rôle encrassement symptômes']]),
        ],
      },
    ],
    quiz: [
      { id: 'v8q1', q: 'Que fait le catalyseur ?', a: 'Il transforme CO et HC en CO₂ et eau', w: ['Il piège les suies', 'Il injecte l’AdBlue', 'Il refroidit le turbo'] },
      { id: 'v8q2', q: 'À quelle température brûlent les suies du FAP ?', a: 'Environ 600 °C', w: ['50 °C', '100 °C', '2 000 °C'] },
      { id: 'v8q3', q: 'Supprimer le FAP est…', a: 'Illégal et refusé au contrôle technique', w: ['Conseillé', 'Obligatoire', 'Sans conséquence'] },
      { id: 'v8q4', q: 'À quoi sert l’AdBlue ?', a: 'À réduire les oxydes d’azote', w: ['À nettoyer le pare-brise', 'À refroidir le moteur', 'À augmenter la puissance'] },
      { id: 'v8q5', q: 'Où trouver la norme Euro d’une voiture ?', a: 'Sur le certificat de conformité', w: ['Sur le pneu', 'Sur la clé', 'Sur l’autoradio'] },
      { id: 'v8q6', q: 'Quel signe indique une régénération en cours ?', a: 'Ventilateur qui tourne après l’arrêt et ralenti plus haut', w: ['Les phares clignotent', 'La radio s’éteint', 'Rien du tout'] },
      { id: 'v8q7', q: 'Quelle norme est la plus récente ?', a: 'Euro 6d', w: ['Euro 4', 'Euro 5', 'Euro 6b'] },
      { id: 'v8q8', ...TF('Les LEZ de Bruxelles, Anvers et Gand restreignent les véhicules les plus polluants.', true) },
    ],
  },

  // =============================================================== TRANSMISSION ET LIAISON AU SOL
  {
    id: 'v9', emoji: '🦶', title: 'L’embrayage et le volant bimasse',
    summary: 'Comment on relie et sépare le moteur des roues, et comment repérer l’usure.',
    lessons: [
      {
        id: 'v9l1', title: 'Le fonctionnement',
        cards: [
          { t: 'svg', h: 'L’embrayage en coupe', svg: S.embrayage, cap: 'Pédale relâchée : le diaphragme pince le disque entre volant et plateau. Pédale enfoncée : la butée relâche la pression.' },
          { t: 'order', q: 'Que se passe-t-il quand on enfonce la pédale ?', items: ['La pédale pousse la fourchette', 'La fourchette pousse la butée', 'La butée appuie sur le diaphragme', 'Le plateau libère le disque', 'Le moteur est séparé de la boîte'] },
        ],
      },
      {
        id: 'v9l2', title: 'Diagnostiquer l’usure',
        cards: [
          { t: 'text', h: 'Les signes', b: '<ul><li><b>Embrayage qui patine</b> : le régime monte mais la voiture n’accélère pas (test : 3e ou 4e à bas régime, accélérer fort).</li><li><b>Point de patinage très haut</b> : disque usé.</li><li><b>Broutement</b> au démarrage : volant ou disque abîmé.</li><li><b>Bruit qui disparaît en appuyant sur la pédale</b> : butée.</li></ul>' },
          { t: 'text', h: 'Le volant bimasse', b: '<p>Sur la plupart des diesels et essences turbo, le <b>volant moteur bimasse</b> contient des ressorts qui absorbent les à-coups. Usé : <b>claquements à l’arrêt du moteur</b>, vibrations au ralenti, cognements à bas régime. On le change souvent avec l’embrayage : <b>800 à 2 000 €</b> selon la voiture.</p>' },
          { t: 'check', q: 'Le régime monte mais la voiture n’accélère pas. C’est…', a: 'L’embrayage qui patine', w: ['Le turbo qui marche bien', 'Une bonne boîte', 'Le frein à main'] },
          vid([['Embrayage : fonctionnement en animation', 'embrayage fonctionnement animation explication'], ['Volant bimasse : symptômes d’usure', 'volant moteur bimasse symptômes usure bruit']]),
        ],
      },
      {
        id: 'v9l3', title: '🧩 Monte un embrayage',
        cards: [
          { t: 'kit', kit: 'embrayage' },
        ],
      },
    ],
    quiz: [
      { id: 'v9q1', q: 'Quelle pièce porte les garnitures de friction ?', a: 'Le disque d’embrayage', w: ['La butée', 'La fourchette', 'Le radiateur'] },
      { id: 'v9q2', q: 'Un bruit qui disparaît quand on enfonce la pédale vient souvent…', a: 'de la butée', w: ['du disque', 'des freins', 'des pneus'] },
      { id: 'v9q3', q: 'Que fait le diaphragme ?', a: 'Il pince le disque entre le volant et le plateau', w: ['Il refroidit le moteur', 'Il filtre l’huile', 'Il change les vitesses'] },
      { id: 'v9q4', q: 'Symptôme typique d’un volant bimasse usé ?', a: 'Claquements à l’arrêt du moteur', w: ['Phares qui clignotent', 'Climatisation froide', 'Rien'] },
      { id: 'v9q5', q: 'Combien coûte souvent un embrayage avec volant bimasse ?', a: '800 à 2 000 €', w: ['20 €', '100 €', '15 000 €'] },
      { id: 'v9q6', q: 'Un point de patinage très haut indique…', a: 'Un disque usé', w: ['Un embrayage neuf', 'Une batterie faible', 'Un pneu plat'] },
      { id: 'v9q7', ...TF('Pédale enfoncée, le moteur est séparé de la boîte.', true) },
      { id: 'v9q8', q: 'Quel test révèle un embrayage qui patine ?', a: 'Accélérer fort en 3e ou 4e à bas régime', w: ['Klaxonner', 'Ouvrir le coffre', 'Freiner à l’arrêt'] },
    ],
  },
  {
    id: 'v10', emoji: '🕹️', title: 'Les boîtes de vitesses',
    summary: 'Manuelle, automatique à convertisseur, double embrayage DSG, CVT : fonctionnement et fiabilité.',
    lessons: [
      {
        id: 'v10l1', title: 'Manuelle et automatique',
        cards: [
          { t: 'text', h: 'Les familles', b: '<ul><li><b>Manuelle</b> : des pignons et des <b>synchroniseurs</b> qui égalisent les vitesses avant d’engager. Robuste et bon marché. Usure : craquement au passage des vitesses (synchro), vitesse qui saute.</li><li><b>Automatique à convertisseur</b> (ZF 8HP chez BMW et Audi « Tiptronic », Aisin…) : un coupleur hydraulique et des trains épicycloïdaux. Douce et robuste ; vidange conseillée même si « à vie ».</li><li><b>CVT</b> (Audi Multitronic, Toyota…) : une courroie ou chaîne entre deux poulies variables, sans rapports fixes.</li></ul>' },
          { t: 'check', q: 'Un craquement en passant la 2e indique souvent…', a: 'Un synchroniseur usé', w: ['Un turbo neuf', 'Un pneu crevé', 'Une batterie faible'] },
        ],
      },
      {
        id: 'v10l2', title: 'La boîte à double embrayage (DSG)',
        cards: [
          { t: 'svg', h: 'Deux boîtes en une', svg: S.dsg, cap: 'Pendant que tu roules en 3e, la 4e est déjà présélectionnée sur l’autre arbre.' },
          { t: 'text', h: 'Les versions VW / Audi', b: '<ul><li><b>DQ200</b> (7 rapports, embrayages <b>à sec</b>) : petits moteurs. Fragile surtout entre 2008 et 2013 (mécatronique, embrayages).</li><li><b>DQ250</b> (6 rapports, <b>bain d’huile</b>) : moteurs plus puissants, robuste avec vidange tous les 60 000 km.</li><li><b>DQ381 / DQ500</b> (7 rapports, bain d’huile) : récentes et costaudes.</li><li>Chez Audi, on l’appelle <b>S tronic</b>.</li></ul>' },
          { t: 'match', q: 'Relie chaque boîte à sa caractéristique', pairs: [['DQ200', '7 rapports, embrayages à sec'], ['DQ250', '6 rapports, bain d’huile'], ['ZF 8HP', 'Automatique à convertisseur'], ['Multitronic', 'Variation continue (CVT)']] },
        ],
      },
      {
        id: 'v10l3', title: 'Tester une boîte à l’essai',
        cards: [
          { t: 'text', h: 'La méthode', b: '<ol><li>À froid, démarrer en douceur : à-coups ou claquements ?</li><li>Manœuvres en marche arrière et en côte : la DSG doit être progressive.</li><li>Passages montants et descendants en douceur puis à pleine charge.</li><li>Mode manuel : chaque rapport passe-t-il ?</li><li>Au diagnostic : codes défauts de la boîte, adaptations, usure des embrayages (DSG).</li></ol>' },
          { t: 'key', b: '<p>Une DSG qui fait des à-coups à basse vitesse ou un voyant de boîte qui clignote peut annoncer une facture de <b>1 500 à 3 000 €</b> (mécatronique, embrayages).</p>' },
          vid([['DSG : fonctionnement du double embrayage', 'boîte DSG double embrayage fonctionnement animation'], ['Boîte automatique à convertisseur expliquée', 'boîte automatique convertisseur de couple train épicycloïdal explication']]),
        ],
      },
    ],
    quiz: [
      { id: 'v10q1', q: 'À quoi servent les synchroniseurs ?', a: 'À égaliser les vitesses avant d’engager un rapport', w: ['À refroidir l’huile', 'À freiner', 'À diriger les roues'] },
      { id: 'v10q2', q: 'Quelle DSG a des embrayages à sec ?', a: 'La DQ200', w: ['La DQ250', 'La DQ500', 'La ZF 8HP'] },
      { id: 'v10q3', q: 'Sur une DSG, que fait K1 ?', a: 'Il gère les rapports impairs', w: ['Il gère la marche arrière seule', 'Il gère les freins', 'Il gère la climatisation'] },
      { id: 'v10q4', q: 'Comment Audi appelle-t-il sa boîte à double embrayage ?', a: 'S tronic', w: ['Tiptronic', 'Steptronic', 'Multitronic'] },
      { id: 'v10q5', q: 'À quelle fréquence vidanger une DQ250 ?', a: 'Environ tous les 60 000 km', w: ['Jamais', 'Tous les 5 000 km', 'Tous les 500 000 km'] },
      { id: 'v10q6', q: 'Quelle boîte utilise un convertisseur de couple ?', a: 'La ZF 8HP', w: ['La DQ200', 'Une boîte manuelle', 'La Multitronic'] },
      { id: 'v10q7', q: 'Quel est le coût possible d’une mécatronique DSG défaillante ?', a: '1 500 à 3 000 €', w: ['15 €', '150 €', '30 000 €'] },
      { id: 'v10q8', ...TF('Une CVT n’a pas de rapports fixes.', true) },
    ],
  },
  {
    id: 'v11', emoji: '🚗', title: 'Transmission et quatre roues motrices',
    summary: 'Traction, propulsion, 4x4, différentiels, cardans, Haldex, quattro, xDrive.',
    lessons: [
      {
        id: 'v11l1', title: 'Quelles roues poussent ?',
        cards: [
          { t: 'svg', h: 'Trois architectures', svg: S.transmission, cap: 'La plupart des VW sont des tractions ; BMW est historiquement propulsion.' },
          { t: 'text', h: 'Différentiel et cardans', b: '<ul><li>Le <b>différentiel</b> permet aux roues d’un même essieu de tourner à des vitesses différentes en virage.</li><li>Les <b>cardans</b> (transmissions) amènent le mouvement aux roues avant. Usés : <b>claquements en braquant fort</b> (soufflet déchiré = graisse perdue).</li><li>L’<b>arbre de transmission</b> (« cardan » central) va vers l’arrière sur une propulsion ou une 4x4.</li></ul>' },
          { t: 'check', q: 'Des claquements en braquant à fond, en accélérant, signalent souvent…', a: 'Un cardan usé', w: ['Une bougie usée', 'Un filtre à air sale', 'Un pare-brise fendu'] },
        ],
      },
      {
        id: 'v11l2', title: 'Les 4x4 des marques',
        cards: [
          { t: 'match', q: 'Relie chaque système à sa marque ou son principe', pairs: [['4Motion', 'VW'], ['quattro', 'Audi'], ['xDrive', 'BMW'], ['Haldex', 'Coupleur des 4x4 transversaux VAG']] },
          { t: 'text', h: 'Deux philosophies', b: '<ul><li><b>Coupleur Haldex</b> (Golf 4Motion, Audi A3/TT/Q3 quattro, Tiguan, Octavia 4x4…) : la voiture est une traction qui envoie du couple à l’arrière quand ça patine. Vidange du coupleur tous les 3 ans environ, souvent oubliée.</li><li><b>Différentiel central</b> (Audi A4/A5/A6/Q5 quattro, souvent Torsen) : transmission intégrale permanente.</li><li><b>xDrive</b> (BMW) : une boîte de transfert à embrayage pilotée.</li></ul>' },
          vid([['Le différentiel expliqué simplement', 'différentiel voiture fonctionnement explication simple'], ['Haldex, Torsen, xDrive : les 4x4 expliqués', 'transmission intégrale haldex torsen xdrive explication']]),
        ],
      },
    ],
    quiz: [
      { id: 'v11q1', q: 'Sur une traction, quelles roues sont motrices ?', a: 'Les roues avant', w: ['Les roues arrière', 'Les quatre', 'Aucune'] },
      { id: 'v11q2', q: 'À quoi sert le différentiel ?', a: 'À laisser les roues tourner à des vitesses différentes en virage', w: ['À changer de vitesse', 'À freiner', 'À refroidir'] },
      { id: 'v11q3', q: 'Quel est le nom du 4x4 de BMW ?', a: 'xDrive', w: ['quattro', '4Motion', 'ALL4'] },
      { id: 'v11q4', q: 'Que faut-il entretenir sur un coupleur Haldex ?', a: 'Sa vidange d’huile', w: ['Ses ampoules', 'Ses essuie-glaces', 'Rien'] },
      { id: 'v11q5', q: 'Un soufflet de cardan déchiré provoque…', a: 'Une perte de graisse et l’usure du cardan', w: ['Une panne de radio', 'Un moteur plus puissant', 'Rien'] },
      { id: 'v11q6', q: 'Quelle marque est historiquement attachée à la propulsion ?', a: 'BMW', w: ['Volkswagen', 'Seat', 'Skoda'] },
      { id: 'v11q7', q: 'Une Audi A4 quattro utilise généralement…', a: 'Un différentiel central (souvent Torsen)', w: ['Un coupleur Haldex', 'Aucune transmission intégrale', 'Une courroie'] },
      { id: 'v11q8', ...TF('Un 4x4 à coupleur Haldex fonctionne la plupart du temps comme une traction.', true) },
    ],
  },
  {
    id: 'v12', emoji: '🛞', title: 'Freinage, suspension, direction et pneus',
    summary: 'Ce qui relie la voiture à la route : contrôler, entretenir et repérer les défauts.',
    lessons: [
      {
        id: 'v12l1', title: 'Le freinage',
        cards: [
          { t: 'svg', h: 'Le frein à disque', svg: S.frein, cap: 'Le piston de l’étrier serre les plaquettes contre le disque.' },
          { t: 'text', h: 'Usure et entretien', b: '<ul><li><b>Plaquettes</b> : témoin d’usure, grincement métallique quand elles sont finies.</li><li><b>Disques</b> : épaisseur minimale gravée dessus ; voilés = vibrations dans la pédale ou le volant au freinage.</li><li><b>Liquide de frein</b> (DOT 4) : il absorbe l’humidité. À changer environ <b>tous les 2 ans</b>.</li><li><b>ABS</b> : empêche le blocage des roues. <b>ESP</b> : corrige les dérapages.</li></ul>' },
          { t: 'check', q: 'Des vibrations dans le volant au freinage indiquent souvent…', a: 'Des disques voilés', w: ['Un filtre à air sale', 'Un pneu neuf', 'Une bonne huile'] },
        ],
      },
      {
        id: 'v12l2', title: 'Suspension et direction',
        cards: [
          { t: 'text', h: 'Les pièces qui s’usent', b: '<ul><li><b>Amortisseurs</b> : test du rebond (appuyer sur un coin : la voiture doit se stabiliser vite), fuite d’huile, usure irrégulière des pneus.</li><li><b>Silentblocs, rotules, biellettes</b> : claquements sur les bosses.</li><li><b>Géométrie</b> (parallélisme) : si la voiture tire d’un côté ou si les pneus s’usent sur un bord.</li><li><b>Ressorts cassés</b> : fréquent sur certaines voitures, visible en regardant la hauteur de caisse.</li></ul>' },
          { t: 'match', q: 'Relie chaque symptôme à sa cause probable', pairs: [['Voiture qui tire d’un côté', 'Parallélisme déréglé'], ['Claquement sur les bosses', 'Biellette ou rotule usée'], ['Rebond prolongé', 'Amortisseur fatigué'], ['Grincement métallique au freinage', 'Plaquettes finies']] },
        ],
      },
      {
        id: 'v12l3', title: 'Lire et contrôler un pneu',
        cards: [
          { t: 'svg', h: 'Le marquage', svg: S.pneu, cap: 'Le marquage est sur le flanc du pneu.' },
          { t: 'text', h: 'Les contrôles', b: '<ul><li><b>Profondeur</b> : minimum légal <b>1,6 mm</b> en Belgique ; on conseille de changer vers 3 mm (été) et 4 mm (hiver).</li><li><b>Date</b> : code <b>DOT</b> à 4 chiffres (« 2324 » = 23e semaine de 2024). Au-delà de 6 à 8 ans, la gomme durcit.</li><li><b>Usure</b> irrégulière : géométrie ou pression.</li><li><b>Pression</b> : valeur sur l’étiquette dans la portière ou la trappe à carburant, à vérifier à froid chaque mois.</li></ul>' },
          vid([['Changer ses plaquettes de frein', 'changer plaquettes de frein tutoriel'], ['Lire les inscriptions d’un pneu', 'lire inscriptions pneu dimensions indice charge vitesse']]),
        ],
      },
      {
        id: 'v12l4', title: '🧩 Monte un frein à disque',
        cards: [
          { t: 'kit', kit: 'frein' },
        ],
      },
    ],
    quiz: [
      { id: 'v12q1', q: 'À quelle fréquence changer le liquide de frein ?', a: 'Environ tous les 2 ans', w: ['Tous les 10 ans', 'Jamais', 'À chaque plein'] },
      { id: 'v12q2', q: 'Que fait l’ABS ?', a: 'Il empêche les roues de se bloquer', w: ['Il accélère', 'Il allume les phares', 'Il refroidit les freins'] },
      { id: 'v12q3', q: 'Quelle est la profondeur minimale légale d’un pneu en Belgique ?', a: '1,6 mm', w: ['0,5 mm', '3 mm', '8 mm'] },
      { id: 'v12q4', q: 'Dans « 205/55 R16 91V », que vaut 16 ?', a: 'Le diamètre de jante en pouces', w: ['La largeur en mm', 'L’indice de vitesse', 'L’âge du pneu'] },
      { id: 'v12q5', q: 'Que signifie le code DOT « 1823 » ?', a: '18e semaine de 2023', w: ['18 mm de profondeur', '1 823 km parcourus', 'Pression de 1,8 bar'] },
      { id: 'v12q6', q: 'Une voiture qui tire d’un côté peut avoir…', a: 'Un parallélisme déréglé', w: ['Un réservoir plein', 'Une batterie neuve', 'Un autoradio cassé'] },
      { id: 'v12q7', q: 'Où trouver la pression conseillée des pneus ?', a: 'Sur l’étiquette dans la portière ou la trappe à carburant', w: ['Sur le volant', 'Sur la plaque d’immatriculation', 'Nulle part'] },
      { id: 'v12q8', ...TF('L’ESP aide à corriger les dérapages.', true) },
    ],
  },
];
