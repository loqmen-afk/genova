// Parcours « Géopolitique & carte du monde ». Même format que belgique.js.
// Les modules « pays et capitales » sont générés à partir de pays.js.
import { ATLAS, atlasModule, COUNTRY_COUNT } from './pays.js';

const TF = (q, vrai, x) => ({ q, a: vrai ? 'Vrai' : 'Faux', w: [vrai ? 'Faux' : 'Vrai'], x });
const atlas = ATLAS.map(atlasModule);

export default {
  id: 'geo',
  title: 'Géopolitique & carte du monde',
  emoji: '🌍',
  theme: 'geo',
  tagline: `Les ${COUNTRY_COUNT} pays du monde et leurs capitales, les puissances, les alliances et les conflits.`,
  updated: 'Situation géopolitique décrite : fin 2025',
  finalExam: { count: 20 },
  parts: [
    {
      id: 'p1', title: 'Partie 1 · La carte du monde',
      modules: ['w0', ...atlas.map((m) => m.id)],
      bilan: { id: 'bilan1', title: 'Bilan 1 · Tour du monde', count: 15 },
    },
    {
      id: 'p2', title: 'Partie 2 · La géopolitique',
      modules: ['g1', 'g2', 'g3', 'g4', 'g5'],
      bilan: { id: 'bilan2', title: 'Bilan 2 · Le monde d’aujourd’hui', count: 12 },
    },
  ],
  modules: [
    // ------------------------------------------------------------------ W0
    {
      id: 'w0', emoji: '🧭', title: 'La planète en un coup d’œil',
      summary: 'Continents, océans, records et comment lire une carte.',
      lessons: [
        {
          id: 'w0l1', title: 'Continents et océans',
          cards: [
            { t: 'text', h: 'Combien de continents ?', b: '<p>Tout dépend de la convention ! En Belgique et en France, on compte souvent <b>5 continents habités</b> : Afrique, Amérique, Asie, Europe, Océanie. Ce sont les 5 anneaux olympiques. On ajoute parfois l’<b>Antarctique</b>, ou l’on sépare l’Amérique du Nord et l’Amérique du Sud (7 continents).</p>' },
            { t: 'text', h: 'Les 5 océans', b: '<ol><li><b>Pacifique</b> : le plus grand, environ un tiers de la surface de la Terre.</li><li><b>Atlantique</b>.</li><li><b>Indien</b>.</li><li><b>Austral</b>, autour de l’Antarctique.</li><li><b>Arctique</b> : le plus petit, autour du pôle Nord.</li></ol>' },
            { t: 'check', q: 'Quel est le plus grand océan ?', a: 'Le Pacifique', w: ['L’Atlantique', 'L’océan Indien', 'L’Arctique'] },
          ],
        },
        {
          id: 'w0l2', title: 'Les records du monde',
          cards: [
            { t: 'text', h: 'Les chiffres à connaître', b: '<ul><li>Environ <b>8,2 milliards</b> d’habitants (2025).</li><li><b>194 pays</b> dans ce parcours : les 193 membres de l’ONU et le Vatican.</li><li>Plus grand pays : la <b>Russie</b> (environ 17 millions de km²), puis le <b>Canada</b>.</li><li>Plus peuplé : l’<b>Inde</b> depuis 2023, puis la <b>Chine</b>.</li><li>Plus petit : le <b>Vatican</b>.</li><li>Plus haute montagne : l’<b>Everest</b> (8 849 m), entre le Népal et la Chine.</li><li>Plus long fleuve : le <b>Nil</b> ou l’<b>Amazone</b>, selon les mesures. L’Amazone a le plus grand débit.</li><li>Plus grand désert chaud : le <b>Sahara</b>.</li></ul>' },
            { t: 'check', q: 'Quel est le pays le plus peuplé du monde depuis 2023 ?', a: 'L’Inde', w: ['La Chine', 'Les États-Unis', 'L’Indonésie'] },
            { t: 'fact', b: '<p>Certains territoires ne sont pas membres de l’ONU mais fonctionnent comme des États, avec une reconnaissance limitée ou contestée : <b>Taïwan</b>, le <b>Kosovo</b> ou la <b>Palestine</b> (État observateur à l’ONU).</p>' },
          ],
        },
        {
          id: 'w0l3', title: 'Lire une carte',
          cards: [
            { t: 'text', h: 'Se repérer', b: '<ul><li>La <b>latitude</b> mesure la position nord-sud par rapport à l’<b>équateur</b> (0°).</li><li>La <b>longitude</b> mesure la position est-ouest par rapport au <b>méridien de Greenwich</b> (0°), qui passe à Londres.</li><li>Les <b>tropiques</b> (du Cancer au nord, du Capricorne au sud) entourent la zone chaude.</li></ul>' },
            { t: 'text', h: 'Les cartes déforment', b: '<p>Une sphère ne peut pas être aplatie sans déformation. La célèbre projection de <b>Mercator</b> agrandit les régions proches des pôles : le <b>Groenland</b> y paraît aussi grand que l’Afrique, alors que l’Afrique est environ <b>14 fois plus grande</b> !</p>' },
            { t: 'check', q: 'Quelle ligne sert de référence pour la longitude ?', a: 'Le méridien de Greenwich', w: ['L’équateur', 'Le tropique du Cancer', 'Le cercle polaire'] },
          ],
        },
      ],
      quiz: [
        { id: 'w0q1', q: 'Quel est le plus petit océan ?', a: 'L’Arctique', w: ['L’Austral', 'L’Indien', 'L’Atlantique'] },
        { id: 'w0q2', q: 'Quel est le plus grand pays du monde ?', a: 'La Russie', w: ['Le Canada', 'La Chine', 'Les États-Unis'] },
        { id: 'w0q3', q: 'Quel est le deuxième plus grand pays du monde ?', a: 'Le Canada', w: ['Les États-Unis', 'Le Brésil', 'L’Australie'] },
        { id: 'w0q4', q: 'Combien d’habitants compte la Terre, environ ?', a: '8,2 milliards', w: ['2 milliards', '5 milliards', '12 milliards'] },
        { id: 'w0q5', q: 'Quelle est la hauteur de l’Everest ?', a: '8 849 m', w: ['4 810 m', '6 962 m', '10 200 m'] },
        { id: 'w0q6', q: 'Que mesure la latitude ?', a: 'La position nord-sud par rapport à l’équateur', w: ['La position est-ouest', 'L’altitude', 'La température'] },
        { id: 'w0q7', q: 'Sur une carte de Mercator, quelle région paraît beaucoup trop grande ?', a: 'Le Groenland', w: ['L’Afrique', 'Le Brésil', 'L’Inde'] },
        { id: 'w0q8', ...TF('Le Vatican est le plus petit État du monde.', true) },
      ],
    },

    ...atlas,

    // ------------------------------------------------------------------ G1
    {
      id: 'g1', emoji: '♟️', title: 'Les clés de la géopolitique',
      summary: 'Puissance, acteurs et points de passage stratégiques.',
      lessons: [
        {
          id: 'g1l1', title: 'La puissance',
          cards: [
            { t: 'text', h: 'C’est quoi, la géopolitique ?', b: '<p>La géopolitique étudie les <b>rivalités de pouvoir sur des territoires</b> : pourquoi des États s’allient, s’opposent ou se font la guerre, selon leur géographie, leurs ressources, leur histoire et leurs intérêts.</p>' },
            { t: 'text', h: 'Hard power et soft power', b: '<ul><li><b>Hard power</b> (puissance « dure ») : l’armée, l’économie, la contrainte.</li><li><b>Soft power</b> (puissance « douce ») : l’influence par la culture, les valeurs, les universités, le cinéma, la technologie. L’expression vient du politologue américain <b>Joseph Nye</b>.</li></ul><p>Les États-Unis combinent les deux : la plus grande armée du monde, mais aussi Hollywood, les séries et les géants du numérique.</p>' },
            { t: 'check', q: 'Hollywood et les séries américaines sont un exemple de…', a: 'Soft power', w: ['Hard power', 'Sanction économique', 'Alliance militaire'] },
          ],
        },
        {
          id: 'g1l2', title: 'Les acteurs',
          cards: [
            { t: 'text', h: 'Qui joue sur l’échiquier ?', b: '<ul><li>Les <b>États</b>, souverains sur leur territoire.</li><li>Les <b>organisations internationales</b> : ONU, UE, OTAN…</li><li>Les <b>entreprises multinationales</b> : certaines pèsent plus lourd que des pays (les géants du numérique, les compagnies pétrolières).</li><li>Les <b>ONG</b> : Croix-Rouge, Amnesty International, Médecins sans frontières (fondée en France en 1971)…</li><li>Les <b>groupes armés</b> et les mouvements terroristes.</li></ul>' },
            { t: 'check', q: 'Que signifie qu’un État est « souverain » ?', a: 'Il décide seul sur son territoire', w: ['Il a un roi', 'Il est membre de l’ONU', 'Il a l’arme nucléaire'] },
          ],
        },
        {
          id: 'g1l3', title: 'Les points de passage stratégiques',
          cards: [
            { t: 'text', h: 'Les « goulets » du commerce mondial', b: '<p>Environ 80 % des marchandises du monde voyagent par la mer. Quelques passages étroits sont donc vitaux :</p><ul><li><b>Détroit d’Ormuz</b> (entre l’Iran et Oman) : environ un cinquième du pétrole mondial y transite.</li><li><b>Détroit de Malacca</b> (Malaisie, Singapour, Indonésie) : la route entre l’océan Indien et la Chine.</li><li><b>Bab-el-Mandeb</b> (Yémen, Djibouti) et le <b>canal de Suez</b> (Égypte, 1869) : la route Asie-Europe.</li><li><b>Canal de Panama</b> (1914), <b>Bosphore</b> (Turquie), <b>Gibraltar</b>.</li></ul>' },
            { t: 'fact', b: '<p>Depuis fin 2023, les rebelles <b>Houthis</b> du Yémen attaquent des navires près de Bab-el-Mandeb : beaucoup d’armateurs contournent l’Afrique par le cap de Bonne-Espérance, ce qui rallonge le trajet de plusieurs jours.</p>' },
            { t: 'check', q: 'Quel détroit voit passer environ un cinquième du pétrole mondial ?', a: 'Le détroit d’Ormuz', w: ['Le détroit de Gibraltar', 'Le Pas de Calais', 'Le Bosphore'] },
          ],
        },
      ],
      quiz: [
        { id: 'g1q1', q: 'Qui a popularisé l’expression « soft power » ?', a: 'Joseph Nye', w: ['Napoléon', 'Karl Marx', 'Winston Churchill'] },
        { id: 'g1q2', q: 'Une armée puissante est un exemple de…', a: 'Hard power', w: ['Soft power', 'Culture', 'Diplomatie douce'] },
        { id: 'g1q3', q: 'Quelle part des marchandises mondiales voyage par la mer ?', a: 'Environ 80 %', w: ['Environ 10 %', 'Environ 30 %', 'Environ 100 %'] },
        { id: 'g1q4', q: 'Entre quels pays se trouve le détroit d’Ormuz ?', a: 'L’Iran et Oman', w: ['L’Espagne et le Maroc', 'La Turquie et la Grèce', 'Le Yémen et Djibouti'] },
        { id: 'g1q5', q: 'Quel canal relie la Méditerranée à la mer Rouge ?', a: 'Le canal de Suez', w: ['Le canal de Panama', 'Le canal de Corinthe', 'Le canal de Kiel'] },
        { id: 'g1q6', q: 'Qui attaque des navires près de Bab-el-Mandeb depuis fin 2023 ?', a: 'Les Houthis du Yémen', w: ['La marine chinoise', 'Les pirates des Caraïbes', 'L’OTAN'] },
        { id: 'g1q7', q: 'Quel détroit relie l’océan Indien à la mer de Chine ?', a: 'Le détroit de Malacca', w: ['Le détroit de Béring', 'Le Bosphore', 'Le détroit de Gibraltar'] },
        { id: 'g1q8', ...TF('Médecins sans frontières est une ONG.', true) },
      ],
    },

    // ------------------------------------------------------------------ G2
    {
      id: 'g2', emoji: '🏛️', title: 'Les organisations internationales',
      summary: 'ONU, OTAN, UE, G7, BRICS, OPEP : qui fait quoi.',
      lessons: [
        {
          id: 'g2l1', title: 'L’ONU',
          cards: [
            { t: 'text', h: 'Les Nations unies', b: '<p>Créée en <b>1945</b> après la Seconde Guerre mondiale pour maintenir la paix, l’ONU compte <b>193 États membres</b>. Son siège est à <b>New York</b>.</p><ul><li><b>L’Assemblée générale</b> : un pays = une voix.</li><li><b>Le Conseil de sécurité</b> : 15 membres, dont <b>5 permanents avec droit de veto</b> (États-Unis, Chine, Russie, France, Royaume-Uni) et 10 élus pour 2 ans.</li><li><b>Le Secrétaire général</b> : António Guterres depuis 2017 (son mandat se termine fin 2026).</li></ul>' },
            { t: 'check', q: 'Lequel de ces pays n’a PAS de droit de veto à l’ONU ?', a: 'L’Allemagne', w: ['La France', 'La Chine', 'Le Royaume-Uni'] },
            { t: 'fact', b: '<p>Le droit de veto explique pourquoi l’ONU est souvent bloquée : la Russie ou les États-Unis peuvent empêcher toute résolution qui les dérange.</p>' },
          ],
        },
        {
          id: 'g2l2', title: 'OTAN, UE, G7 et G20',
          cards: [
            { t: 'text', h: 'Les alliances occidentales', b: '<ul><li><b>OTAN</b> (1949) : alliance militaire dont le siège est à <b>Bruxelles</b>. Selon l’<b>article 5</b>, une attaque contre un membre est une attaque contre tous. Il n’a été invoqué qu’une fois, après le 11 septembre 2001. Avec la <b>Finlande</b> (2023) et la <b>Suède</b> (2024), elle compte <b>32 membres</b>.</li><li><b>Union européenne</b> : 27 pays depuis le départ du Royaume-Uni (Brexit, le 31 janvier 2020).</li><li><b>G7</b> : États-Unis, Canada, Royaume-Uni, France, Allemagne, Italie, Japon.</li><li><b>G20</b> : 19 grandes économies du monde, plus l’UE et, depuis 2023, l’Union africaine.</li></ul>' },
            { t: 'check', q: 'Que dit l’article 5 de l’OTAN ?', a: 'Une attaque contre un membre est une attaque contre tous', w: ['Chaque pays doit avoir la bombe atomique', 'Les membres ne peuvent pas commercer', 'Le siège est à Paris'] },
          ],
        },
        {
          id: 'g2l3', title: 'BRICS, OPEP et « Sud global »',
          cards: [
            { t: 'text', h: 'Les nouveaux clubs', b: '<ul><li><b>BRICS</b> : Brésil, Russie, Inde, Chine, Afrique du Sud. Le groupe s’est élargi en 2024 (Égypte, Éthiopie, Iran, Émirats arabes unis), puis en 2025 (Indonésie). Il veut peser face aux pays occidentaux.</li><li><b>OPEP</b> (1960) : les grands exportateurs de pétrole, menés par l’<b>Arabie saoudite</b>. Avec la Russie et d’autres, ils forment l’<b>OPEP+</b> depuis 2016.</li><li><b>Union africaine</b> : 55 membres, siège à Addis-Abeba.</li><li><b>ASEAN</b> : l’association des pays d’Asie du Sud-Est.</li></ul>' },
            { t: 'text', h: 'Le « Sud global »', b: '<p>On appelle « Sud global » l’ensemble des pays émergents et en développement d’Afrique, d’Asie et d’Amérique latine, qui refusent souvent de choisir un camp entre l’Occident, la Chine et la Russie.</p>' },
            { t: 'check', q: 'Quel pays mène l’OPEP ?', a: 'L’Arabie saoudite', w: ['Les États-Unis', 'La Norvège', 'Le Japon'] },
          ],
        },
      ],
      quiz: [
        { id: 'g2q1', q: 'En quelle année l’ONU a-t-elle été créée ?', a: '1945', w: ['1919', '1949', '1989'] },
        { id: 'g2q2', q: 'Où siège l’ONU ?', a: 'À New York', w: ['À Genève', 'À Bruxelles', 'À Paris'] },
        { id: 'g2q3', q: 'Combien de membres permanents compte le Conseil de sécurité ?', a: '5', w: ['3', '10', '15'] },
        { id: 'g2q4', q: 'Où se trouve le siège de l’OTAN ?', a: 'À Bruxelles', w: ['À Washington', 'À Londres', 'À Genève'] },
        { id: 'g2q5', q: 'Quels pays ont rejoint l’OTAN en 2023 et 2024 ?', a: 'La Finlande et la Suède', w: ['L’Ukraine et la Géorgie', 'La Suisse et l’Autriche', 'L’Irlande et Malte'] },
        { id: 'g2q6', q: 'Combien de pays compte l’Union européenne ?', a: '27', w: ['25', '28', '32'] },
        { id: 'g2q7', q: 'Que signifie le « S » de BRICS ?', a: 'South Africa (Afrique du Sud)', w: ['Suède', 'Singapour', 'Syrie'] },
        { id: 'g2q8', q: 'Lequel de ces pays fait partie du G7 ?', a: 'Le Japon', w: ['La Chine', 'L’Inde', 'La Russie'] },
      ],
    },

    // ------------------------------------------------------------------ G3
    {
      id: 'g3', emoji: '🦅', title: 'Les grandes puissances',
      summary: 'États-Unis, Chine, Russie, Union européenne, Inde et puissances régionales.',
      lessons: [
        {
          id: 'g3l1', title: 'Les États-Unis',
          cards: [
            { t: 'text', h: 'La superpuissance', b: '<ul><li>Première <b>économie</b> du monde.</li><li>Le <b>dollar</b> est la monnaie de réserve mondiale : la plupart des échanges internationaux se font en dollars.</li><li>Le plus grand <b>budget militaire</b> du monde, avec des bases sur tous les continents.</li><li>Un réseau d’<b>alliés</b> : OTAN, Japon, Corée du Sud, Australie…</li><li>Un immense <b>soft power</b> : cinéma, musique, géants du numérique, universités.</li></ul>' },
            { t: 'check', q: 'Pourquoi le dollar donne-t-il du pouvoir aux États-Unis ?', a: 'C’est la monnaie de réserve et d’échange mondiale', w: ['Il est le billet le plus beau', 'Il est la seule monnaie au monde', 'Il est indexé sur l’or'] },
          ],
        },
        {
          id: 'g3l2', title: 'La Chine',
          cards: [
            { t: 'text', h: 'Le grand rival', b: '<ul><li>Deuxième <b>économie</b> du monde, « atelier du monde » et premier exportateur.</li><li>Les <b>Nouvelles routes de la soie</b> (lancées en 2013) : ports, routes et chemins de fer financés partout dans le monde pour étendre son influence.</li><li>Des revendications en <b>mer de Chine méridionale</b>, où elle construit des îles artificielles.</li><li><b>Taïwan</b> : une démocratie qui se gouverne elle-même, mais que Pékin considère comme une province à « réunifier ». L’île produit l’essentiel des puces électroniques les plus avancées (TSMC).</li></ul>' },
            { t: 'check', q: 'Comment s’appelle le grand projet d’infrastructures chinois lancé en 2013 ?', a: 'Les Nouvelles routes de la soie', w: ['Le plan Marshall', 'La Grande Muraille verte', 'Le Pacte de Varsovie'] },
          ],
        },
        {
          id: 'g3l3', title: 'Russie, UE, Inde et les autres',
          cards: [
            { t: 'text', h: 'Les autres puissances', b: '<ul><li><b>Russie</b> : le plus grand pays du monde, l’un des deux plus grands arsenaux <b>nucléaires</b> (avec les États-Unis), et de grandes exportations de gaz et de pétrole. Depuis l’invasion de l’Ukraine en 2022, elle est visée par de lourdes sanctions occidentales.</li><li><b>Union européenne</b> : un géant économique et commercial, qui impose ses <b>normes</b> au monde (l’« effet Bruxelles », par exemple avec le RGPD sur les données personnelles), mais sans armée commune.</li><li><b>Inde</b> : le pays le plus peuplé, une économie à croissance rapide, qui garde de bonnes relations avec tous les camps.</li><li><b>Puissances régionales</b> : Turquie, Arabie saoudite, Iran, Brésil…</li></ul>' },
            { t: 'check', q: 'Qu’appelle-t-on « l’effet Bruxelles » ?', a: 'Les normes européennes qui s’imposent au reste du monde', w: ['Les embouteillages de Bruxelles', 'La force de l’armée européenne', 'Le pouvoir du roi des Belges'] },
          ],
        },
      ],
      quiz: [
        { id: 'g3q1', q: 'Quel pays est la première économie du monde ?', a: 'Les États-Unis', w: ['La Chine', 'L’Allemagne', 'Le Japon'] },
        { id: 'g3q2', q: 'Quel pays est la deuxième économie du monde ?', a: 'La Chine', w: ['L’Inde', 'La Russie', 'Le Royaume-Uni'] },
        { id: 'g3q3', q: 'Pourquoi Taïwan est-elle stratégique pour l’économie mondiale ?', a: 'Elle produit l’essentiel des puces électroniques les plus avancées', w: ['Elle produit tout le pétrole asiatique', 'Elle contrôle le canal de Suez', 'Elle imprime les dollars'] },
        { id: 'g3q4', q: 'Quels pays possèdent les deux plus grands arsenaux nucléaires ?', a: 'Les États-Unis et la Russie', w: ['La France et le Royaume-Uni', 'La Chine et l’Inde', 'Israël et le Pakistan'] },
        { id: 'g3q5', q: 'Qu’est-ce que le RGPD ?', a: 'Le règlement européen sur la protection des données personnelles', w: ['Une armée européenne', 'Une monnaie', 'Un traité nucléaire'] },
        { id: 'g3q6', q: 'Où la Chine construit-elle des îles artificielles ?', a: 'En mer de Chine méridionale', w: ['En Méditerranée', 'Dans l’Arctique', 'Dans les Caraïbes'] },
        { id: 'g3q7', q: 'Quel est le point faible de l’UE comme puissance ?', a: 'Elle n’a pas d’armée commune', w: ['Elle n’a pas d’économie', 'Elle n’a pas de normes', 'Elle n’a pas de pays membres'] },
        { id: 'g3q8', ...TF('L’Inde garde de bonnes relations avec plusieurs camps rivaux.', true) },
      ],
    },

    // ------------------------------------------------------------------ G4
    {
      id: 'g4', emoji: '⚔️', title: 'Conflits et tensions',
      summary: 'Ukraine, Proche-Orient, Afrique et Asie : les points chauds.',
      lessons: [
        {
          id: 'g4l1', title: 'La guerre en Ukraine',
          cards: [
            { t: 'text', h: 'Les étapes', b: '<ul><li><b>2014</b> : après une révolution pro-européenne à Kiev, la Russie <b>annexe la Crimée</b> et soutient des séparatistes dans le <b>Donbass</b>.</li><li><b>24 février 2022</b> : la Russie lance une <b>invasion à grande échelle</b> de l’Ukraine.</li><li>L’Ukraine résiste avec l’aide militaire et financière des pays occidentaux. L’Europe réduit sa dépendance au gaz russe, et la Finlande et la Suède rejoignent l’OTAN.</li></ul><p class="small muted">Situation évolutive : suis l’actualité pour les derniers développements.</p>' },
            { t: 'check', q: 'Quelle région la Russie a-t-elle annexée en 2014 ?', a: 'La Crimée', w: ['La Moldavie', 'La Biélorussie', 'La Pologne orientale'] },
          ],
        },
        {
          id: 'g4l2', title: 'Le Proche-Orient',
          cards: [
            { t: 'text', h: 'Israël et les Palestiniens', b: '<p>Depuis la création d’<b>Israël</b> en <b>1948</b>, Israéliens et Palestiniens se disputent la même terre. Les territoires palestiniens sont la <b>Cisjordanie</b> et la <b>bande de Gaza</b>.</p><p>Le <b>7 octobre 2023</b>, le Hamas attaque Israël (environ 1 200 morts). La guerre qui suit à Gaza fait des dizaines de milliers de morts et une catastrophe humanitaire.</p>' },
            { t: 'text', h: 'Israël et l’Iran', b: '<p>Longtemps indirect, l’affrontement entre Israël et l’<b>Iran</b> est devenu direct : échanges de frappes en 2024, puis une guerre d’une douzaine de jours en <b>juin 2025</b>, pendant laquelle les États-Unis ont aussi frappé des sites nucléaires iraniens.</p>' },
            { t: 'check', q: 'Quels sont les deux territoires palestiniens ?', a: 'La Cisjordanie et la bande de Gaza', w: ['Le Golan et le Sinaï', 'Le Liban et la Syrie', 'Chypre et la Crète'] },
          ],
        },
        {
          id: 'g4l3', title: 'Afrique et Asie',
          cards: [
            { t: 'text', h: 'En Afrique', b: '<ul><li><b>Sahel</b> : des coups d’État au <b>Mali</b>, au <b>Burkina Faso</b> et au <b>Niger</b> (2020-2023). Les nouvelles juntes ont chassé les troupes françaises, se sont rapprochées de la Russie et ont formé l’<b>Alliance des États du Sahel</b>.</li><li><b>Soudan</b> : depuis avril 2023, une guerre entre l’armée et les Forces de soutien rapide provoque l’une des pires crises humanitaires du monde.</li><li><b>Est de la RD Congo</b> : la rébellion du <b>M23</b>, soutenue par le Rwanda selon l’ONU, a pris Goma début 2025.</li></ul>' },
            { t: 'text', h: 'En Asie', b: '<ul><li><b>Taïwan</b> : la menace d’une invasion chinoise.</li><li><b>Péninsule coréenne</b> : la Corée du Nord, dotée de l’arme nucléaire, face à la Corée du Sud. Les deux pays sont toujours techniquement en guerre depuis 1953 (simple armistice).</li><li><b>Cachemire</b> : une région disputée entre l’Inde et le Pakistan, deux puissances nucléaires, qui se sont encore affrontées en mai 2025.</li></ul>' },
            { t: 'check', q: 'Quelle région est disputée entre l’Inde et le Pakistan ?', a: 'Le Cachemire', w: ['Le Tibet', 'Le Bengale', 'Le Népal'] },
          ],
        },
      ],
      quiz: [
        { id: 'g4q1', q: 'Quand la Russie a-t-elle lancé l’invasion à grande échelle de l’Ukraine ?', a: 'Le 24 février 2022', w: ['Le 11 septembre 2001', 'Le 1er janvier 2014', 'Le 7 octobre 2023'] },
        { id: 'g4q2', q: 'En quelle année l’État d’Israël a-t-il été créé ?', a: '1948', w: ['1918', '1967', '1993'] },
        { id: 'g4q3', q: 'Que s’est-il passé le 7 octobre 2023 ?', a: 'Une attaque du Hamas contre Israël', w: ['L’invasion de l’Ukraine', 'Un coup d’État au Niger', 'Le Brexit'] },
        { id: 'g4q4', q: 'Quels pays forment l’Alliance des États du Sahel ?', a: 'Le Mali, le Burkina Faso et le Niger', w: ['Le Maroc, l’Algérie et la Tunisie', 'Le Kenya, l’Ouganda et la Tanzanie', 'Le Sénégal, la Gambie et le Ghana'] },
        { id: 'g4q5', q: 'Quel groupe armé a pris Goma, dans l’est de la RD Congo, début 2025 ?', a: 'Le M23', w: ['Le Hamas', 'Les Houthis', 'Le Hezbollah'] },
        { id: 'g4q6', q: 'Depuis quand les deux Corées sont-elles sous un simple armistice ?', a: '1953', w: ['1945', '1991', '2018'] },
        { id: 'g4q7', q: 'Dans quel pays une guerre oppose l’armée aux Forces de soutien rapide depuis 2023 ?', a: 'Le Soudan', w: ['L’Égypte', 'Le Tchad', 'L’Éthiopie'] },
        { id: 'g4q8', ...TF('En juin 2025, Israël et l’Iran se sont affrontés directement.', true) },
      ],
    },

    // ------------------------------------------------------------------ G5
    {
      id: 'g5', emoji: '🛢️', title: 'Ressources et enjeux mondiaux',
      summary: 'Énergie, métaux critiques, puces, climat, eau et Arctique.',
      lessons: [
        {
          id: 'g5l1', title: 'L’énergie',
          cards: [
            { t: 'text', h: 'Pétrole et gaz', b: '<p>Le pétrole et le gaz restent au cœur des rapports de force : l’<b>OPEP+</b> influence les prix, et le détroit d’<b>Ormuz</b> est un point de tension permanent.</p><p>Avant 2022, l’Europe dépendait fortement du <b>gaz russe</b>. Après l’invasion de l’Ukraine et le sabotage des gazoducs <b>Nord Stream</b> (septembre 2022), elle s’est tournée vers le <b>gaz naturel liquéfié</b> (GNL), notamment américain et qatari, et vers la Norvège.</p>' },
            { t: 'check', q: 'Quels gazoducs reliant la Russie à l’Allemagne ont été sabotés en 2022 ?', a: 'Nord Stream', w: ['TurkStream', 'Keystone', 'TransMed'] },
          ],
        },
        {
          id: 'g5l2', title: 'Métaux critiques et puces',
          cards: [
            { t: 'text', h: 'Les ressources de la transition', b: '<ul><li><b>Terres rares</b> (aimants des moteurs électriques et des éoliennes) : la <b>Chine</b> domine l’extraction et surtout le raffinage, ce qui lui donne un moyen de pression.</li><li><b>Lithium</b> (batteries) : l’Australie, le Chili et l’Argentine sont de grands producteurs.</li><li><b>Cobalt</b> : environ 70 % vient de la <b>RD Congo</b>.</li><li><b>Semi-conducteurs</b> : Taïwan (TSMC) fabrique l’essentiel des puces les plus avancées, d’où la crainte d’un conflit autour de l’île.</li></ul>' },
            { t: 'check', q: 'Quel pays domine le raffinage des terres rares ?', a: 'La Chine', w: ['Les États-Unis', 'L’Allemagne', 'Le Brésil'] },
          ],
        },
        {
          id: 'g5l3', title: 'Climat, eau et Arctique',
          cards: [
            { t: 'text', h: 'Les défis communs', b: '<ul><li><b>Accord de Paris</b> (COP21, 2015) : limiter le réchauffement bien en dessous de 2 °C et viser 1,5 °C. Les États-Unis en sont sortis deux fois (sous Donald Trump, en 2020 puis en 2025).</li><li><b>Eau</b> : le Grand barrage de la Renaissance, construit par l’<b>Éthiopie</b> sur le Nil bleu, inquiète l’<b>Égypte</b>, qui dépend du Nil pour presque toute son eau.</li><li><b>Arctique</b> : la fonte des glaces ouvre de nouvelles routes maritimes et l’accès à des ressources. Le <b>Groenland</b> (territoire autonome danois) est convoité, notamment par les États-Unis.</li></ul>' },
            { t: 'check', q: 'Quel pays s’inquiète du barrage éthiopien sur le Nil ?', a: 'L’Égypte', w: ['Le Maroc', 'Le Kenya', 'L’Afrique du Sud'] },
          ],
        },
      ],
      quiz: [
        { id: 'g5q1', q: 'Quel type de gaz l’Europe importe-t-elle par bateau depuis 2022 ?', a: 'Du gaz naturel liquéfié (GNL)', w: ['Du gaz de schiste en tuyaux', 'De l’hydrogène uniquement', 'Rien du tout'] },
        { id: 'g5q2', q: 'À quoi servent surtout les terres rares ?', a: 'Aux aimants des moteurs électriques et des éoliennes', w: ['À faire du pain', 'Aux pneus', 'Au béton'] },
        { id: 'g5q3', q: 'D’où vient environ 70 % du cobalt mondial ?', a: 'De la RD Congo', w: ['Du Canada', 'De la Chine', 'De l’Australie'] },
        { id: 'g5q4', q: 'Quel objectif fixe l’accord de Paris ?', a: 'Limiter le réchauffement bien en dessous de 2 °C', w: ['Interdire les voitures', 'Supprimer le nucléaire', 'Réchauffer l’Arctique'] },
        { id: 'g5q5', q: 'En quelle année a été signé l’accord de Paris sur le climat ?', a: '2015', w: ['1997', '2009', '2021'] },
        { id: 'g5q6', q: 'À quel pays le Groenland est-il rattaché ?', a: 'Le Danemark', w: ['La Norvège', 'Le Canada', 'L’Islande'] },
        { id: 'g5q7', q: 'Sur quel fleuve l’Éthiopie a-t-elle construit le Grand barrage de la Renaissance ?', a: 'Le Nil bleu', w: ['Le Congo', 'Le Niger', 'Le Zambèze'] },
        { id: 'g5q8', ...TF('La fonte de l’Arctique ouvre de nouvelles routes maritimes.', true) },
      ],
    },
  ],
};
