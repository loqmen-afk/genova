// Parcours « Mécanique automobile » (VW, BMW, Audi). Même format que belgique.js.
// Les réputations de moteurs viennent des retours d'expérience connus : chaque voiture reste un cas
// particulier, l'historique d'entretien compte plus que tout.

const TF = (q, vrai, x) => ({ q, a: vrai ? 'Vrai' : 'Faux', w: [vrai ? 'Faux' : 'Vrai'], x });

const PRUDENCE = { t: 'key', b: '<p>Ces réputations reposent sur les retours de garagistes et de propriétaires. Un moteur « à problèmes » bien entretenu et déjà réparé peut être une bonne affaire ; un moteur « fiable » mal entretenu peut casser. <b>Exige toujours les factures</b> et fais vérifier les rappels constructeur avec le numéro de châssis (VIN).</p>' };

export default {
  id: 'auto',
  title: 'Mécanique automobile',
  emoji: '🔧',
  theme: 'auto',
  tagline: 'Comment marche un moteur, et quels moteurs VW, BMW et Audi choisir ou éviter.',
  updated: 'Informations à jour : 2025',
  finalExam: { count: 20 },
  parts: [
    { id: 'p1', title: 'Partie 1 · Comprendre le moteur', modules: ['a1', 'a2', 'a3', 'a4'], bilan: { id: 'bilan1', title: 'Bilan 1 · Le moteur', count: 10 } },
    { id: 'p2', title: 'Partie 2 · Boîtes, entretien et achat', modules: ['a5', 'a6'], bilan: { id: 'bilan2', title: 'Bilan 2 · Boîtes et entretien', count: 10 } },
    { id: 'p3', title: 'Partie 3 · Les moteurs à connaître', modules: ['a7', 'a8', 'a9', 'a10'], bilan: { id: 'bilan3', title: 'Bilan 3 · VW, BMW, Audi', count: 12 } },
    { id: 'p4', title: 'Partie 4 · Aujourd’hui et demain', modules: ['a11'], bilan: { id: 'bilan4', title: 'Bilan 4 · Les nouveautés', count: 8 } },
  ],
  modules: [
    // ------------------------------------------------------------------ A1
    {
      id: 'a1', emoji: '⚙️', title: 'Le moteur à 4 temps',
      summary: 'Les pièces d’un moteur, le cycle à 4 temps et les chiffres à comprendre.',
      lessons: [
        {
          id: 'a1l1', title: 'Les pièces principales',
          cards: [
            { t: 'text', h: 'Sous le capot', b: '<ul><li><b>Cylindres</b> : les « tubes » où tout se passe.</li><li><b>Pistons</b> : ils montent et descendent dans les cylindres.</li><li><b>Bielles</b> : elles relient les pistons au vilebrequin.</li><li><b>Vilebrequin</b> : il transforme le va-et-vient des pistons en <b>rotation</b>, qui ira jusqu’aux roues.</li><li><b>Culasse</b> : le « couvercle » des cylindres, avec les <b>soupapes</b> (qui laissent entrer l’air et sortir les gaz) et le ou les <b>arbres à cames</b> (qui les ouvrent).</li></ul>' },
            { t: 'check', q: 'Quelle pièce transforme le mouvement des pistons en rotation ?', a: 'Le vilebrequin', w: ['L’arbre à cames', 'La culasse', 'La soupape'] },
            { t: 'fact', b: '<p>Un moteur 4 cylindres à 3 000 tr/min, c’est chaque piston qui fait <b>100 allers-retours par seconde</b>.</p>' },
          ],
        },
        {
          id: 'a1l2', title: 'Le cycle à 4 temps',
          cards: [
            { t: 'text', h: 'Admission, compression, explosion, échappement', b: '<ol><li><b>Admission</b> : le piston descend, la soupape d’admission s’ouvre, l’air entre.</li><li><b>Compression</b> : tout est fermé, le piston remonte et comprime.</li><li><b>Combustion-détente</b> : le carburant brûle, la pression pousse le piston vers le bas. C’est le seul temps qui produit de l’énergie !</li><li><b>Échappement</b> : le piston remonte et chasse les gaz brûlés.</li></ol><p>Un cycle complet = <b>2 tours</b> de vilebrequin.</p>' },
            { t: 'check', q: 'Lequel des 4 temps produit l’énergie ?', a: 'La combustion-détente', w: ['L’admission', 'La compression', 'L’échappement'] },
          ],
        },
        {
          id: 'a1l3', title: 'Cylindrée, puissance et couple',
          cards: [
            { t: 'text', h: 'Lire une fiche technique', b: '<ul><li><b>Cylindrée</b> : le volume total des cylindres. Un « 1.4 » fait environ 1 400 cm³.</li><li><b>Puissance</b> en kW ou en chevaux : <b>1 kW ≈ 1,36 ch</b>. Elle compte pour la vitesse et les accélérations à haut régime.</li><li><b>Couple</b> en Nm : la « force » du moteur. Il compte pour les reprises à bas régime : un diesel de 150 ch avec 340 Nm pousse fort dès 1 750 tr/min.</li></ul>' },
            { t: 'check', q: '110 kW, ça fait environ combien de chevaux ?', a: '150 ch', w: ['110 ch', '80 ch', '300 ch'], x: '110 × 1,36 ≈ 150 ch.' },
            { t: 'text', h: 'Les sigles VW, BMW, Audi', b: '<ul><li><b>TSI</b> (VW) / <b>TFSI</b> (Audi) : essence turbo à injection directe.</li><li><b>TDI</b> : diesel turbo à injection directe (VW, Audi).</li><li>Chez BMW, le chiffre et la lettre indiquent le modèle : <b>320d</b> = Série 3, diesel ; <b>330i</b> = essence ; <b>330e</b> = hybride rechargeable.</li></ul>' },
          ],
        },
      ],
      quiz: [
        { id: 'a1q1', q: 'À quoi servent les soupapes ?', a: 'À laisser entrer l’air et sortir les gaz brûlés', w: ['À refroidir le moteur', 'À lubrifier les pistons', 'À changer de vitesse'] },
        { id: 'a1q2', q: 'Combien de tours fait le vilebrequin pendant un cycle à 4 temps ?', a: '2 tours', w: ['1 tour', '4 tours', '1/2 tour'] },
        { id: 'a1q3', q: 'Que mesure le couple ?', a: 'La force de rotation du moteur, utile pour les reprises', w: ['La vitesse maximale', 'Le volume des cylindres', 'La consommation'] },
        { id: 'a1q4', q: '1 kW correspond à environ…', a: '1,36 ch', w: ['1 ch', '0,5 ch', '10 ch'] },
        { id: 'a1q5', q: 'Que veut dire « TDI » ?', a: 'Diesel turbo à injection directe', w: ['Essence turbo', 'Moteur électrique', 'Boîte automatique'] },
        { id: 'a1q6', q: 'Une BMW 330e est…', a: 'Une hybride rechargeable', w: ['Une diesel', 'Une électrique', 'Une essence sans turbo'] },
        { id: 'a1q7', q: 'Quelle pièce relie le piston au vilebrequin ?', a: 'La bielle', w: ['La soupape', 'La bougie', 'Le turbo'] },
        { id: 'a1q8', ...TF('Pendant la compression, les soupapes sont fermées.', true) },
      ],
    },

    // ------------------------------------------------------------------ A2
    {
      id: 'a2', emoji: '⛓️', title: 'La distribution : courroie ou chaîne',
      summary: 'La pièce qui synchronise tout, et pourquoi elle peut détruire un moteur.',
      lessons: [
        {
          id: 'a2l1', title: 'Courroie ou chaîne ?',
          cards: [
            { t: 'text', h: 'Le chef d’orchestre', b: '<p>La <b>distribution</b> fait tourner les arbres à cames en rythme parfait avec le vilebrequin, pour que les soupapes s’ouvrent au bon moment.</p><ul><li><b>Courroie</b> : en caoutchouc renforcé, silencieuse, mais elle s’use. Elle se remplace selon le carnet du constructeur, souvent tous les 5 à 10 ans ou entre 90 000 et 240 000 km selon le moteur.</li><li><b>Chaîne</b> : en métal, lubrifiée par l’huile, prévue pour durer très longtemps. Mais ses <b>tendeurs</b> et <b>guides</b> peuvent s’user, surtout si les vidanges sont trop espacées.</li></ul>' },
            { t: 'check', q: 'Qu’est-ce qui use plus vite une chaîne de distribution ?', a: 'Des vidanges trop espacées ou une huile inadaptée', w: ['Rouler sous la pluie', 'Les trajets d’autoroute', 'Un plein d’essence premium'] },
          ],
        },
        {
          id: 'a2l2', title: 'Quand ça casse',
          cards: [
            { t: 'text', h: 'Le moteur « à interférence »', b: '<p>Sur la plupart des moteurs modernes, les soupapes et les pistons occupent le même espace à des moments différents. Si la distribution casse ou saute d’une dent, <b>les pistons frappent les soupapes</b> : le moteur est souvent bon pour la casse.</p>' },
            { t: 'text', h: 'Les signes d’une chaîne fatiguée', b: '<ul><li>Un <b>claquement métallique</b> pendant quelques secondes au <b>démarrage à froid</b>.</li><li>Le voyant moteur allumé avec un défaut de « calage » (synchronisation).</li><li>Des ratés ou une perte de puissance.</li></ul>' },
            { t: 'check', q: 'Quel bruit doit t’alerter au démarrage à froid ?', a: 'Un claquement métallique de quelques secondes', w: ['Le ronronnement du ventilateur', 'Le bip de la ceinture', 'Le bruit de l’essuie-glace'] },
          ],
        },
        {
          id: 'a2l3', title: 'La courroie à bain d’huile',
          cards: [
            { t: 'text', h: 'Une idée moderne… à surveiller', b: '<p>Certains moteurs récents ont une courroie qui baigne <b>dans l’huile</b>, pour moins de frottements. Exemples connus : le <b>1.2 PureTech</b> (Peugeot, Citroën, Opel) et le <b>1.0 EcoBoost</b> (Ford).</p><p>Si l’huile n’est pas exactement celle demandée, ou trop vieille, la courroie se dégrade. Ses débris peuvent boucher la crépine d’huile et casser le moteur.</p>' },
            { t: 'fact', b: '<p>Ces moteurs ne sont pas des VW, BMW ou Audi, mais on les croise partout en occasion. Mieux vaut les connaître !</p>' },
            { t: 'check', q: 'Quel est le risque d’une courroie à bain d’huile mal entretenue ?', a: 'Elle se dégrade et ses débris bouchent la crépine d’huile', w: ['Elle devient trop serrée en hiver', 'Elle fait consommer plus d’essence', 'Aucun risque'] },
          ],
        },
      ],
      quiz: [
        { id: 'a2q1', q: 'À quoi sert la distribution ?', a: 'À synchroniser les arbres à cames avec le vilebrequin', w: ['À distribuer l’essence aux cylindres', 'À changer les vitesses', 'À recharger la batterie'] },
        { id: 'a2q2', q: 'Une courroie de distribution…', a: 'se remplace selon le carnet du constructeur', w: ['dure toute la vie du moteur', 'ne s’use jamais', 'se change à chaque vidange'] },
        { id: 'a2q3', q: 'Qu’est-ce qu’un moteur « à interférence » ?', a: 'Un moteur où pistons et soupapes se touchent si la distribution casse', w: ['Un moteur qui brouille la radio', 'Un moteur électrique', 'Un moteur sans soupapes'] },
        { id: 'a2q4', q: 'Quelles pièces s’usent sur une distribution par chaîne ?', a: 'Les tendeurs et les guides', w: ['Les bougies', 'Les plaquettes', 'Les amortisseurs'] },
        { id: 'a2q5', q: 'Quel moteur connu a une courroie à bain d’huile ?', a: 'Le 1.2 PureTech', w: ['Le 1.9 TDI', 'Le BMW B58', 'Le 2.0 TDI EA288'] },
        { id: 'a2q6', ...TF('Une chaîne de distribution n’a jamais besoin d’attention.', false, 'Ses tendeurs et guides peuvent s’user, surtout avec une huile négligée.') },
        { id: 'a2q7', q: 'Avant d’acheter une voiture à courroie, que faut-il vérifier ?', a: 'La facture du dernier remplacement de la courroie', w: ['La couleur de la courroie', 'La marque des pneus', 'Le nombre de clés'] },
        { id: 'a2q8', q: 'Le claquement à froid d’une chaîne dure généralement…', a: 'Quelques secondes après le démarrage', w: ['Toute la journée', 'Uniquement en marche arrière', 'Seulement moteur chaud'] },
      ],
    },

    // ------------------------------------------------------------------ A3
    {
      id: 'a3', emoji: '⛽', title: 'Essence, diesel et dépollution',
      summary: 'Choisir son carburant et comprendre FAP, EGR, AdBlue et normes Euro.',
      lessons: [
        {
          id: 'a3l1', title: 'Essence ou diesel ?',
          cards: [
            { t: 'text', h: 'Deux façons de brûler', b: '<ul><li><b>Essence</b> : le mélange air-essence est enflammé par une <b>bougie</b>. Le moteur aime monter en régime, il est plus simple et moins cher à entretenir.</li><li><b>Diesel</b> : l’air est tellement comprimé qu’il devient très chaud ; le gazole s’enflamme <b>tout seul</b> en y étant injecté. Le diesel a plus de couple et consomme moins, mais sa dépollution est coûteuse.</li></ul>' },
            { t: 'key', b: '<p>Le diesel a du sens pour les <b>gros rouleurs</b> : beaucoup d’autoroute et environ 20 000 km par an ou plus. Pour la ville et les petits trajets, l’essence, l’hybride ou l’électrique sont souvent plus malins.</p>' },
            { t: 'check', q: 'Dans un diesel, qu’est-ce qui enflamme le carburant ?', a: 'La chaleur de l’air très comprimé', w: ['Une bougie d’allumage', 'Une étincelle de la batterie', 'Le turbo'] },
          ],
        },
        {
          id: 'a3l2', title: 'FAP, EGR et AdBlue',
          cards: [
            { t: 'text', h: 'La dépollution diesel', b: '<ul><li><b>FAP</b> (filtre à particules) : il piège la suie, puis la brûle de temps en temps (« régénération »). Il lui faut des trajets réguliers à vitesse soutenue. En ville uniquement, il se <b>colmate</b>.</li><li><b>Vanne EGR</b> : elle renvoie une partie des gaz d’échappement dans le moteur pour réduire les NOx. Elle s’<b>encrasse</b> avec le temps.</li><li><b>SCR + AdBlue</b> : un liquide à base d’urée, injecté dans l’échappement, transforme les NOx en azote et en eau. Il faut remplir le réservoir d’AdBlue.</li></ul>' },
            { t: 'check', q: 'Quel usage colmate le plus un FAP ?', a: 'Les petits trajets en ville uniquement', w: ['Les longs trajets d’autoroute', 'Les voyages en montagne', 'Rouler à vitesse constante'] },
            { t: 'fact', b: '<p>Depuis la fin des années 2010, les moteurs <b>essence</b> à injection directe ont aussi souvent un filtre à particules (GPF ou OPF).</p>' },
          ],
        },
        {
          id: 'a3l3', title: 'Normes Euro et zones basses émissions',
          cards: [
            { t: 'text', h: 'Les normes Euro', b: '<p>Chaque voiture neuve respecte une <b>norme Euro</b> (de Euro 1 en 1992 à Euro 6d aujourd’hui). Plus le chiffre est élevé, moins elle pollue. La norme est indiquée sur le certificat de conformité.</p>' },
            { t: 'text', h: 'En Belgique : les LEZ', b: '<p><b>Bruxelles</b>, <b>Anvers</b> et <b>Gand</b> ont des <b>zones de basses émissions</b> (LEZ) qui interdisent progressivement les véhicules les plus polluants, surtout les vieux diesels. Le calendrier change régulièrement : vérifie toujours les règles à jour avant d’acheter.</p>' },
            { t: 'check', q: 'Quelles villes belges ont une zone de basses émissions ?', a: 'Bruxelles, Anvers et Gand', w: ['Liège, Namur et Mons', 'Bruges, Louvain et Hasselt', 'Aucune'] },
          ],
        },
      ],
      quiz: [
        { id: 'a3q1', q: 'Dans un moteur essence, qu’est-ce qui enflamme le mélange ?', a: 'La bougie', w: ['La compression seule', 'Le turbo', 'L’AdBlue'] },
        { id: 'a3q2', q: 'Pour qui le diesel est-il le plus adapté ?', a: 'Les gros rouleurs qui font beaucoup d’autoroute', w: ['Les petits trajets en ville', 'Ceux qui roulent 3 000 km par an', 'Les voitures de collection'] },
        { id: 'a3q3', q: 'Que fait le FAP ?', a: 'Il piège et brûle la suie du diesel', w: ['Il refroidit le moteur', 'Il filtre l’air de l’habitacle', 'Il réduit le bruit'] },
        { id: 'a3q4', q: 'À quoi sert l’AdBlue ?', a: 'À réduire les oxydes d’azote (NOx)', w: ['À nettoyer le pare-brise', 'À refroidir le turbo', 'À augmenter la puissance'] },
        { id: 'a3q5', q: 'Que fait la vanne EGR ?', a: 'Elle renvoie une partie des gaz d’échappement dans le moteur', w: ['Elle injecte l’essence', 'Elle change les vitesses', 'Elle gère la climatisation'] },
        { id: 'a3q6', q: 'Une voiture Euro 6d pollue…', a: 'moins qu’une Euro 4', w: ['plus qu’une Euro 4', 'autant qu’une Euro 1', 'zéro'] },
        { id: 'a3q7', q: 'Que signifie LEZ ?', a: 'Zone de basses émissions', w: ['Limite d’entretien zéro', 'Ligne express de zone', 'Licence européenne'] },
        { id: 'a3q8', ...TF('Certains moteurs essence récents ont aussi un filtre à particules.', true) },
      ],
    },

    // ------------------------------------------------------------------ A4
    {
      id: 'a4', emoji: '🌀', title: 'Turbo et injection directe',
      summary: 'Le downsizing, comment ménager un turbo, et le problème de la calamine.',
      lessons: [
        {
          id: 'a4l1', title: 'Comment marche un turbo',
          cards: [
            { t: 'text', h: 'Recycler les gaz', b: '<p>Les gaz d’échappement font tourner une <b>turbine</b> (jusqu’à plus de 150 000 tr/min). Elle entraîne un <b>compresseur</b> qui pousse plus d’air dans le moteur. Plus d’air, plus de carburant : <b>plus de puissance</b>.</p><p>C’est le <b>downsizing</b> : un petit 1.0 turbo peut remplacer un ancien 1.6 sans turbo. L’<b>intercooler</b> refroidit l’air comprimé pour en faire entrer encore plus.</p>' },
            { t: 'check', q: 'Qu’est-ce qui fait tourner la turbine d’un turbo ?', a: 'Les gaz d’échappement', w: ['La courroie d’accessoires', 'Un moteur électrique, toujours', 'Le vent de face'] },
            { t: 'fact', b: '<p>Le <b>1.4 TSI « Twincharger »</b> de VW avait à la fois un compresseur (entraîné par le moteur, pour le bas régime) et un turbo (pour le haut régime).</p>' },
          ],
        },
        {
          id: 'a4l2', title: 'Ménager son turbo',
          cards: [
            { t: 'text', h: 'Les bons gestes', b: '<ul><li>Ne pas pousser le moteur <b>à froid</b> : attendre que l’huile chauffe.</li><li>Après un gros effort (autoroute rapide, montagne), <b>rouler calmement</b> les dernières minutes ou laisser tourner au ralenti quelques dizaines de secondes avant de couper.</li><li>Faire les vidanges avec la <b>bonne huile</b> : le turbo tourne sur un film d’huile.</li></ul>' },
            { t: 'text', h: 'Les signes d’un turbo malade', b: '<p>Un <b>sifflement</b> anormal, de la <b>fumée bleue</b> (de l’huile qui brûle), une perte de puissance soudaine ou un « mode dégradé » qui limite le moteur.</p>' },
            { t: 'check', q: 'Que faire après un long trajet rapide sur autoroute ?', a: 'Rouler calmement à la fin ou laisser tourner un peu avant de couper', w: ['Couper le moteur immédiatement', 'Donner des coups d’accélérateur', 'Ajouter de l’eau dans le moteur'] },
          ],
        },
        {
          id: 'a4l3', title: 'Injection directe et calamine',
          cards: [
            { t: 'text', h: 'Le revers de l’injection directe', b: '<p>Avec l’injection <b>directe</b>, le carburant est injecté directement dans la chambre de combustion : meilleur rendement, moins de consommation.</p><p>Mais sur un moteur <b>essence</b>, l’essence ne passe plus sur les soupapes d’admission et ne les « lave » plus. Des dépôts de carbone, la <b>calamine</b>, s’y accumulent : ratés, perte de puissance, ralenti instable.</p>' },
            { t: 'text', h: 'Les solutions', b: '<ul><li>Un nettoyage mécanique des soupapes, par exemple par microbillage avec des coques de noix.</li><li>Les constructeurs ajoutent maintenant une <b>double injection</b> (directe et indirecte), comme sur le VW/Audi EA888 de troisième génération.</li></ul>' },
            { t: 'check', q: 'Pourquoi l’injection directe essence encrasse-t-elle les soupapes d’admission ?', a: 'L’essence ne passe plus sur les soupapes pour les nettoyer', w: ['L’essence est trop sale', 'Le turbo souffle de la poussière', 'Les soupapes sont en plastique'] },
          ],
        },
      ],
      quiz: [
        { id: 'a4q1', q: 'Qu’est-ce que le « downsizing » ?', a: 'Utiliser un plus petit moteur suralimenté par turbo', w: ['Réduire la taille des roues', 'Supprimer le turbo', 'Rouler moins vite'] },
        { id: 'a4q2', q: 'À quoi sert l’intercooler ?', a: 'À refroidir l’air comprimé par le turbo', w: ['À refroidir l’habitacle', 'À chauffer le moteur l’hiver', 'À filtrer l’essence'] },
        { id: 'a4q3', q: 'Une fumée bleue à l’échappement indique souvent…', a: 'De l’huile qui brûle', w: ['De l’eau qui s’évapore', 'Un pneu dégonflé', 'Un moteur en parfait état'] },
        { id: 'a4q4', q: 'Qu’est-ce que la calamine ?', a: 'Des dépôts de carbone, notamment sur les soupapes', w: ['Une huile moteur', 'Une pièce du turbo', 'Un type de pneu'] },
        { id: 'a4q5', q: 'Quel moteur VW combinait compresseur et turbo ?', a: 'Le 1.4 TSI Twincharger', w: ['Le 1.9 TDI', 'Le 1.0 TSI', 'Le BMW N47'] },
        { id: 'a4q6', q: 'Quelle solution limite la calamine sur les moteurs récents ?', a: 'La double injection directe et indirecte', w: ['Un turbo plus gros', 'Une huile plus épaisse', 'Rouler sur réserve'] },
        { id: 'a4q7', ...TF('Il vaut mieux attendre que l’huile soit chaude avant de pousser un moteur turbo.', true) },
        { id: 'a4q8', q: 'Avec quoi la turbine d’un turbo est-elle lubrifiée ?', a: 'L’huile moteur', w: ['Le liquide de refroidissement', 'L’AdBlue', 'Rien'] },
      ],
    },

    // ------------------------------------------------------------------ A5
    {
      id: 'a5', emoji: '🕹️', title: 'Les boîtes de vitesses',
      summary: 'Manuelle, automatique, double embrayage : leurs forces et leurs faiblesses.',
      lessons: [
        {
          id: 'a5l1', title: 'La boîte manuelle et le volant bimasse',
          cards: [
            { t: 'text', h: 'Simple et durable', b: '<p>La boîte manuelle est la plus simple et la moins chère à entretenir. L’<b>embrayage</b> s’use selon ta conduite.</p><p>Sur beaucoup de diesels et d’essences turbo, il y a un <b>volant moteur bimasse</b>, qui absorbe les vibrations. Quand il est usé : vibrations au ralenti, claquements à l’arrêt du moteur. On le change souvent avec l’embrayage, et la facture est salée.</p>' },
            { t: 'check', q: 'Quel est le rôle du volant bimasse ?', a: 'Absorber les vibrations du moteur', w: ['Augmenter la vitesse maximale', 'Diriger la voiture', 'Recharger la batterie'] },
          ],
        },
        {
          id: 'a5l2', title: 'Les automatiques',
          cards: [
            { t: 'text', h: 'Trois grandes familles', b: '<ul><li><b>À convertisseur de couple</b> : douce et robuste. La <b>ZF 8HP</b> (BMW, Audi « Tiptronic », etc.) est une référence. On la dit parfois lubrifiée « à vie », mais beaucoup de spécialistes conseillent de changer l’huile.</li><li><b>À double embrayage</b> (DSG chez VW, S tronic chez Audi) : deux embrayages, un pour les rapports pairs et un pour les impairs. Les passages sont ultra rapides.</li><li><b>À variation continue (CVT)</b> : pas de rapports fixes, comme un élastique. L’Audi <b>Multitronic</b> en est un exemple.</li></ul>' },
            { t: 'check', q: 'Comment fonctionne une boîte à double embrayage ?', a: 'Un embrayage pour les rapports pairs, un pour les impairs', w: ['Elle n’a pas d’embrayage', 'Deux pédales d’embrayage', 'Elle fonctionne comme un élastique'] },
          ],
        },
        {
          id: 'a5l3', title: 'Les boîtes à surveiller',
          cards: [
            PRUDENCE,
            { t: 'text', h: 'DSG DQ200 et DQ250', b: '<ul><li><b>DQ200</b> (DSG 7 rapports, embrayages <b>à sec</b>) : sur les petits moteurs VW, Audi, Seat et Skoda. Sa <b>mécatronique</b> (le cerveau hydraulique) et ses embrayages sont des points faibles connus, surtout sur les premières années (environ 2008 à 2013).</li><li><b>DQ250</b> (DSG 6 rapports, à <b>bain d’huile</b>) : sur les moteurs plus puissants, elle est plus robuste, à condition de faire la <b>vidange d’huile</b> (souvent tous les 60 000 km).</li></ul>' },
            { t: 'text', h: 'À l’essai', b: '<p>Des à-coups au démarrage ou à basse vitesse, un patinage, une hésitation entre deux rapports ou un voyant de boîte qui clignote doivent alerter.</p>' },
            { t: 'check', q: 'Quelle DSG a des embrayages à sec et une mécatronique fragile ?', a: 'La DQ200 (7 rapports)', w: ['La DQ250 (6 rapports)', 'La ZF 8HP', 'Aucune'] },
          ],
        },
      ],
      quiz: [
        { id: 'a5q1', q: 'Quel symptôme peut indiquer un volant bimasse usé ?', a: 'Vibrations au ralenti et claquements à l’arrêt du moteur', w: ['Un pneu qui siffle', 'La radio qui grésille', 'Une consommation d’AdBlue'] },
        { id: 'a5q2', q: 'Comment Audi appelle-t-il sa boîte à double embrayage ?', a: 'S tronic', w: ['Tiptronic', 'Steptronic', 'Multitronic'] },
        { id: 'a5q3', q: 'Quelle boîte automatique à convertisseur est une référence chez BMW et Audi ?', a: 'La ZF 8HP', w: ['La DQ200', 'La Multitronic', 'La boîte manuelle 5 rapports'] },
        { id: 'a5q4', q: 'Une boîte CVT…', a: 'n’a pas de rapports fixes', w: ['a deux embrayages', 'a 10 rapports fixes', 'est forcément manuelle'] },
        { id: 'a5q5', q: 'Quel entretien est important sur une DSG DQ250 ?', a: 'La vidange de son huile', w: ['Le remplacement des bougies', 'Le changement des pneus', 'Aucun'] },
        { id: 'a5q6', q: 'Qu’est-ce que la mécatronique d’une DSG ?', a: 'Le module qui pilote la boîte (électronique et hydraulique)', w: ['Une pièce du moteur', 'Le volant', 'Le filtre à air'] },
        { id: 'a5q7', ...TF('La DQ200 est réputée plus robuste que la DQ250.', false, 'C’est l’inverse : la DQ250 à bain d’huile est plus robuste.') },
        { id: 'a5q8', q: 'Comment VW appelle-t-il sa boîte à double embrayage ?', a: 'DSG', w: ['S tronic', 'Tiptronic', 'DCT'] },
      ],
    },

    // ------------------------------------------------------------------ A6
    {
      id: 'a6', emoji: '🔍', title: 'Entretien et achat d’occasion',
      summary: 'L’entretien qui compte, le Car-Pass belge et la check-list d’essai.',
      lessons: [
        {
          id: 'a6l1', title: 'L’entretien qui compte',
          cards: [
            { t: 'text', h: 'Les bases', b: '<ul><li><b>Vidange</b> : huile et filtre, avec l’huile qui respecte la <b>norme du constructeur</b> (par exemple VW 504 00 / 507 00 ou BMW Longlife-04).</li><li>Filtres à air, à carburant (diesel) et d’habitacle.</li><li>Bougies (essence).</li><li><b>Liquide de frein</b> : environ tous les 2 ans.</li><li>Liquide de refroidissement et distribution, selon le carnet.</li></ul>' },
            { t: 'text', h: 'Le débat du « LongLife »', b: '<p>Certains constructeurs autorisent jusqu’à <b>30 000 km</b> entre deux vidanges (entretien « LongLife »). Beaucoup de mécaniciens conseillent de vidanger plus souvent, vers <b>15 000 km</b>, surtout sur les moteurs turbo à chaîne.</p>' },
            { t: 'check', q: 'Tous les combien faut-il remplacer le liquide de frein ?', a: 'Environ tous les 2 ans', w: ['Jamais', 'Tous les 10 ans', 'À chaque plein'] },
          ],
        },
        {
          id: 'a6l2', title: 'Acheter en Belgique',
          cards: [
            { t: 'text', h: 'Le Car-Pass', b: '<p>En Belgique, le vendeur d’une voiture d’occasion doit remettre un <b>Car-Pass</b> : il retrace les <b>kilométrages</b> relevés par les garages et le contrôle technique. C’est une protection efficace contre les <b>compteurs trafiqués</b>.</p><p>Un <b>contrôle technique</b> est aussi exigé lors d’un changement de propriétaire.</p>' },
            { t: 'check', q: 'À quoi sert le Car-Pass ?', a: 'À vérifier l’historique du kilométrage', w: ['À payer la taxe de circulation', 'À assurer la voiture', 'À entrer dans une LEZ'] },
            { t: 'fact', b: '<p>Avec le numéro de châssis (VIN), un concessionnaire de la marque peut te dire si des <b>rappels</b> ont été faits sur la voiture.</p>' },
          ],
        },
        {
          id: 'a6l3', title: 'La check-list de l’essai',
          cards: [
            { t: 'text', h: 'Démarre-la à froid !', b: '<ul><li>Pose la main sur le capot : un moteur déjà chaud peut cacher un bruit de chaîne ou un démarrage difficile.</li><li>Regarde l’échappement au démarrage :<br><b>fumée bleue</b> = de l’huile qui brûle ;<br><b>fumée blanche épaisse</b> avec une odeur sucrée = liquide de refroidissement (joint de culasse ?) ;<br><b>fumée noire</b> (diesel) = injecteurs, turbo ou EGR.</li><li>Vérifie les voyants, la boîte (à-coups ?) et l’embrayage (point de patinage très haut ?).</li></ul>' },
            { t: 'text', h: 'Les papiers', b: '<p>Demande les <b>factures</b> : distribution, vidanges et grosses réparations. Un passage au <b>diagnostic</b> (valise OBD) révèle les défauts enregistrés.</p>' },
            { t: 'check', q: 'Une fumée blanche épaisse et une odeur sucrée font penser à…', a: 'Un problème de joint de culasse', w: ['Un pneu crevé', 'Une batterie faible', 'Un moteur en parfait état'] },
          ],
        },
      ],
      quiz: [
        { id: 'a6q1', q: 'Pourquoi respecter la norme d’huile du constructeur ?', a: 'Parce que le moteur (turbo, chaîne, FAP) est conçu pour cette huile', w: ['Pour la couleur', 'C’est juste une recommandation marketing', 'Pour payer moins cher'] },
        { id: 'a6q2', q: 'Que contient le Car-Pass ?', a: 'L’historique des kilométrages relevés', w: ['La liste des propriétaires et leurs adresses', 'Le prix de vente conseillé', 'Les amendes de la voiture'] },
        { id: 'a6q3', q: 'Pourquoi essayer une voiture à froid ?', a: 'Un moteur chaud peut cacher des bruits ou des défauts', w: ['Pour économiser l’essence', 'C’est obligatoire', 'Pour tester la climatisation'] },
        { id: 'a6q4', q: 'Une fumée noire sur un diesel peut venir…', a: 'des injecteurs, du turbo ou de l’EGR', w: ['du liquide lave-glace', 'des plaquettes de frein', 'de la boîte de vitesses'] },
        { id: 'a6q5', q: 'Que permet une valise de diagnostic OBD ?', a: 'Lire les défauts enregistrés par les calculateurs', w: ['Gonfler les pneus', 'Changer l’huile', 'Repeindre la voiture'] },
        { id: 'a6q6', q: 'Quel intervalle de vidange conseillent beaucoup de mécaniciens pour un moteur turbo à chaîne ?', a: 'Environ 15 000 km', w: ['50 000 km', '100 000 km', 'Jamais'] },
        { id: 'a6q7', ...TF('En Belgique, un contrôle technique est exigé lors de la vente d’une voiture d’occasion.', true) },
        { id: 'a6q8', q: 'Avec quoi un concessionnaire vérifie-t-il les rappels d’une voiture ?', a: 'Le numéro de châssis (VIN)', w: ['La plaque d’immatriculation uniquement', 'La couleur', 'Le nom du propriétaire'] },
      ],
    },

    // ------------------------------------------------------------------ A7
    {
      id: 'a7', emoji: '🚙', title: 'Volkswagen : les moteurs essence',
      summary: 'TSI à éviter, TSI à privilégier, et le grand EA888.',
      lessons: [
        {
          id: 'a7l1', title: 'Les TSI à surveiller',
          cards: [
            PRUDENCE,
            { t: 'text', h: 'La famille EA111 (ancienne génération)', b: '<ul><li><b>1.2 TSI EA111</b> (environ 2009 à 2012 : Golf 6, Polo, Fabia, Ibiza…) : sa <b>chaîne de distribution</b> peut s’allonger et sauter des dents, avec un risque de casse moteur.</li><li><b>1.4 TSI EA111</b> (environ 2006 à 2013, de 122 à 180 ch) : mêmes soucis de <b>chaîne et tendeur</b>, et des cas de <b>pistons</b> endommagés sur certaines versions.</li></ul><p>Sur ces moteurs, demande une preuve du <b>remplacement de la chaîne</b>.</p>' },
            { t: 'check', q: 'Quel est le point faible du 1.2 TSI EA111 ?', a: 'La chaîne de distribution', w: ['La boîte manuelle', 'Le volant', 'Les sièges'] },
          ],
        },
        {
          id: 'a7l2', title: 'Les TSI à privilégier',
          cards: [
            { t: 'text', h: 'La famille EA211 (depuis 2012)', b: '<p>VW a corrigé le tir avec les <b>EA211</b> : 1.0 TSI (3 cylindres), 1.2 et 1.4 TSI, puis 1.5 TSI. Ils utilisent une <b>courroie</b> de distribution et sont <b>beaucoup plus fiables</b>.</p><p>Point connu : les premiers <b>1.5 TSI evo</b> (vers 2017-2018) faisaient des <b>à-coups à froid</b>, corrigés ensuite par des mises à jour.</p>' },
            { t: 'key', b: '<p>Pour une petite VW, Seat, Skoda ou Audi essence d’occasion, vise plutôt un <b>moteur EA211</b> (après 2012-2013) qu’un ancien EA111.</p>' },
            { t: 'check', q: 'Quel type de distribution utilisent les TSI EA211 ?', a: 'Une courroie', w: ['Une chaîne', 'Des engrenages', 'Aucune'] },
          ],
        },
        {
          id: 'a7l3', title: 'L’EA888 : 1.8 et 2.0 TSI',
          cards: [
            { t: 'text', h: 'Le moteur des GTI', b: '<p>L’<b>EA888</b> équipe des millions de VW, Audi, Seat et Skoda (Golf GTI, Passat, A3, A4, Octavia RS…).</p><ul><li><b>Générations 1 et 2</b> (environ 2007 à 2012) : <b>surconsommation d’huile</b> due aux segments de pistons, et un <b>tendeur de chaîne</b> fragile sur les premières versions.</li><li><b>Génération 3</b> (dès 2012, Golf 7 GTI et R) : nettement meilleure. Son point faible connu est la <b>pompe à eau / boîtier de thermostat en plastique</b>, qui peut fuir.</li></ul>' },
            { t: 'check', q: 'Quel souci touche surtout l’EA888 de génération 1 et 2 ?', a: 'Une surconsommation d’huile', w: ['Une boîte fragile', 'Un turbo trop petit', 'Des freins faibles'] },
            { t: 'fact', b: '<p>Une surconsommation d’huile se repère en contrôlant la jauge tous les 1 000 km : au-delà d’un demi-litre aux 1 000 km, il y a un vrai souci.</p>' },
          ],
        },
      ],
      quiz: [
        { id: 'a7q1', q: 'Sur quelle période le 1.2 TSI EA111 est-il à surveiller ?', a: 'Environ 2009 à 2012', w: ['Depuis 2020', 'Avant 1990', 'Seulement en 2024'] },
        { id: 'a7q2', q: 'Quelle famille de TSI est la plus fiable ?', a: 'L’EA211', w: ['L’EA111', 'L’EA189', 'L’EA888 génération 1'] },
        { id: 'a7q3', q: 'Quel défaut avaient les premiers 1.5 TSI evo ?', a: 'Des à-coups à froid', w: ['Une chaîne qui casse', 'Une consommation d’AdBlue', 'Un turbo qui explose'] },
        { id: 'a7q4', q: 'Quel est le point faible connu de l’EA888 génération 3 ?', a: 'La pompe à eau / le boîtier de thermostat en plastique', w: ['La chaîne qui saute', 'La consommation d’huile massive', 'Le volant bimasse'] },
        { id: 'a7q5', q: 'Quelle voiture utilise un EA888 ?', a: 'La Golf GTI', w: ['La Polo 1.0', 'La BMW 320d', 'La Peugeot 208 PureTech'] },
        { id: 'a7q6', q: 'Sur un 1.4 TSI EA111, que faut-il demander avant d’acheter ?', a: 'La preuve du remplacement de la chaîne', w: ['Le manuel de la radio', 'La couleur d’origine', 'Le nombre de portes'] },
        { id: 'a7q7', ...TF('L’EA888 équipe aussi des Audi, Seat et Skoda.', true) },
        { id: 'a7q8', q: 'Comment repérer une surconsommation d’huile ?', a: 'Contrôler la jauge régulièrement', w: ['Écouter la radio', 'Regarder les pneus', 'Ouvrir le coffre'] },
      ],
    },

    // ------------------------------------------------------------------ A8
    {
      id: 'a8', emoji: '🛢️', title: 'VW et Audi : les diesels TDI',
      summary: 'Du mythique 1.9 TDI au Dieselgate.',
      lessons: [
        {
          id: 'a8l1', title: 'Le 1.9 et le 2.0 TDI pompe-injecteur',
          cards: [
            PRUDENCE,
            { t: 'text', h: 'Le mythe du 1.9 TDI', b: '<p>Le <b>1.9 TDI</b> (années 1990-2000) est réputé quasi indestructible : des centaines de milliers de kilomètres sans gros souci. Certaines versions plus récentes (comme le <b>BXE</b> de 105 ch) ont toutefois connu des casses de <b>coussinets de bielle</b>.</p>' },
            { t: 'text', h: 'Le 2.0 TDI pompe-injecteur', b: '<p>Entre 2003 et 2008 environ, le <b>2.0 TDI à pompe-injecteur</b> (136 à 170 ch) a connu des <b>fissures de culasse</b> et des soucis d’<b>entraînement de pompe à huile</b> sur certaines versions. Il est à éviter sans historique sérieux.</p>' },
            { t: 'check', q: 'Quel diesel VW est réputé quasi indestructible ?', a: 'Le 1.9 TDI', w: ['Le 2.0 TDI pompe-injecteur', 'Le 3.0 TDI V6', 'Le 1.2 TSI'] },
          ],
        },
        {
          id: 'a8l2', title: 'Le common rail et le Dieselgate',
          cards: [
            { t: 'text', h: 'EA189 et EA288', b: '<ul><li><b>2.0 et 1.6 TDI EA189</b> (environ 2008 à 2015, injection « common rail ») : plus doux et plus fiables que les pompe-injecteur… mais ce sont les moteurs du <b>Dieselgate</b>.</li><li><b>EA288</b> (depuis 2012) : leur successeur, aux normes Euro 6, globalement solide.</li></ul>' },
            { t: 'text', h: 'Le Dieselgate (2015)', b: '<p>En septembre 2015, les autorités américaines révèlent que VW utilise un <b>logiciel truqueur</b> : il détecte les tests d’homologation et ne dépollue correctement que pendant ces tests. Environ <b>11 millions</b> de véhicules sont concernés dans le monde.</p><p>Les voitures ont été rappelées pour une mise à jour (et une petite pièce supplémentaire sur le 1.6 TDI). Le scandale a coûté plus de <b>30 milliards d’euros</b> au groupe.</p>' },
            { t: 'check', q: 'Quel moteur est au cœur du Dieselgate ?', a: 'Le TDI EA189', w: ['Le TSI EA211', 'Le BMW B58', 'Le 1.9 TDI'] },
          ],
        },
        {
          id: 'a8l3', title: 'Le 3.0 TDI V6',
          cards: [
            { t: 'text', h: 'Puissant mais coûteux', b: '<p>Le <b>3.0 TDI V6</b> (Audi A4, A6, Q5, Q7, VW Touareg) est agréable et costaud. Mais ses <b>chaînes de distribution</b> sont situées à l’<b>arrière du moteur</b>, côté boîte de vitesses : pour les changer, il faut souvent déposer le moteur ou la boîte. La facture peut se chiffrer en milliers d’euros.</p>' },
            { t: 'check', q: 'Pourquoi la distribution du 3.0 TDI V6 coûte-t-elle cher à réparer ?', a: 'Les chaînes sont à l’arrière, côté boîte', w: ['Elles sont en or', 'Il y en a dix', 'Elles se changent tous les 10 000 km'] },
          ],
        },
      ],
      quiz: [
        { id: 'a8q1', q: 'Quel souci touche certaines versions BXE du 1.9 TDI ?', a: 'Des coussinets de bielle', w: ['La boîte DSG', 'Le turbo électrique', 'L’AdBlue'] },
        { id: 'a8q2', q: 'Quel défaut est connu sur certains 2.0 TDI pompe-injecteur ?', a: 'Des fissures de culasse', w: ['Une chaîne qui saute', 'Une courroie à bain d’huile', 'Rien'] },
        { id: 'a8q3', q: 'En quelle année le Dieselgate a-t-il éclaté ?', a: '2015', w: ['2008', '2019', '2001'] },
        { id: 'a8q4', q: 'Combien de véhicules environ étaient concernés par le Dieselgate ?', a: '11 millions', w: ['10 000', '500 000', '100 millions'] },
        { id: 'a8q5', q: 'Que faisait le logiciel truqueur ?', a: 'Il dépolluait correctement seulement pendant les tests', w: ['Il augmentait la puissance', 'Il bloquait la voiture', 'Il trafiquait le compteur kilométrique'] },
        { id: 'a8q6', q: 'Quel diesel a succédé à l’EA189 ?', a: 'L’EA288', w: ['L’EA111', 'Le N47', 'L’EA888'] },
        { id: 'a8q7', q: 'Où sont situées les chaînes du 3.0 TDI V6 ?', a: 'À l’arrière du moteur, côté boîte', w: ['À l’avant, faciles d’accès', 'Dans le coffre', 'Il n’a pas de chaîne'] },
        { id: 'a8q8', ...TF('Les EA189 ont été rappelés pour une mise à jour après le Dieselgate.', true) },
      ],
    },

    // ------------------------------------------------------------------ A9
    {
      id: 'a9', emoji: '🔵', title: 'BMW : les moteurs à connaître',
      summary: 'Le N47 à éviter, les N20 et N54 à surveiller, les B48 et B58 à privilégier.',
      lessons: [
        {
          id: 'a9l1', title: 'Les diesels BMW',
          cards: [
            PRUDENCE,
            { t: 'text', h: 'M47, M57, N47, B47', b: '<ul><li><b>M47 / M57</b> (anciens 2.0d et 3.0d, environ 1998 à 2007) : robustes. Attention aux <b>volets de turbulence</b> (swirl flaps), qui peuvent se casser et tomber dans le moteur. Beaucoup de propriétaires les font retirer.</li><li><b>N47</b> (2.0d, environ 2007 à 2014 : 118d, 120d, 320d, 520d…) : sa <b>chaîne de distribution</b>, placée à l’arrière côté boîte, peut casser, surtout sur les modèles d’avant 2011. La réparation est très chère.</li><li><b>B47</b> (depuis 2014) : le successeur, corrigé et <b>bien plus fiable</b>.</li></ul>' },
            { t: 'check', q: 'Quel diesel BMW est connu pour sa chaîne de distribution fragile ?', a: 'Le N47', w: ['Le B47', 'Le M57', 'Le B58'] },
          ],
        },
        {
          id: 'a9l2', title: 'Les essences BMW à surveiller',
          cards: [
            { t: 'text', h: 'N54, N20, N13', b: '<ul><li><b>N54</b> (3.0 biturbo, 335i et autres, environ 2006 à 2010) : très puissant, mais <b>pompe haute pression d’essence</b>, <b>injecteurs</b> et <b>wastegates</b> fragiles. Son successeur <b>N55</b> (monoturbo) est plus fiable.</li><li><b>N20</b> (2.0 turbo, environ 2011 à 2016 : 320i, 328i, 520i…) : des <b>guides de chaîne en plastique</b> qui peuvent casser sur les premières versions.</li><li><b>N13</b> (1.6, 116i à 120i, environ 2011 à 2015) et le moteur « <b>Prince</b> » des Mini (conçu avec PSA) : chaîne, calamine et consommation d’huile.</li></ul>' },
            { t: 'check', q: 'Quel est le point faible du BMW N20 ?', a: 'Les guides de chaîne en plastique', w: ['La pompe AdBlue', 'Les volets de turbulence', 'La courroie à bain d’huile'] },
          ],
        },
        {
          id: 'a9l3', title: 'Les bons choix BMW',
          cards: [
            { t: 'text', h: 'B48, B58, B47, B57', b: '<p>La génération modulaire lancée vers 2015 est un grand pas en avant :</p><ul><li><b>B48</b> : 2.0 essence 4 cylindres.</li><li><b>B58</b> : 3.0 essence 6 cylindres, considéré comme l’un des meilleurs moteurs BMW récents.</li><li><b>B47 / B57</b> : diesels 4 et 6 cylindres.</li></ul><p>Souvent associés à la boîte automatique <b>ZF 8HP</b>, c’est la combinaison à rechercher.</p>' },
            { t: 'text', h: 'Le classique des BMW qui vieillissent', b: '<p>Les <b>fuites d’huile</b> : joint de couvre-culasse, joint du support de filtre à huile, joint de carter. Elles ne sont pas graves si on les traite tôt, mais l’huile peut abîmer les courroies et durites voisines.</p>' },
            { t: 'check', q: 'Quel 6 cylindres essence BMW est réputé excellent ?', a: 'Le B58', w: ['Le N54', 'Le N47', 'Le N13'] },
          ],
        },
      ],
      quiz: [
        { id: 'a9q1', q: 'Où se trouve la chaîne de distribution du N47 ?', a: 'À l’arrière du moteur, côté boîte', w: ['À l’avant', 'Dans la boîte', 'Il a une courroie'] },
        { id: 'a9q2', q: 'Quel diesel BMW a remplacé le N47 ?', a: 'Le B47', w: ['Le M47', 'Le N54', 'Le N20'] },
        { id: 'a9q3', q: 'Quel risque présentent les volets de turbulence des M47/M57 ?', a: 'Ils peuvent se casser et tomber dans le moteur', w: ['Ils font consommer de l’AdBlue', 'Ils bloquent la boîte', 'Aucun'] },
        { id: 'a9q4', q: 'Quelle pièce est fragile sur le N54 ?', a: 'La pompe haute pression d’essence', w: ['La courroie de distribution', 'Le volant bimasse uniquement', 'La boîte DSG'] },
        { id: 'a9q5', q: 'Quel moteur BMW a été conçu avec PSA pour les Mini ?', a: 'Le moteur « Prince »', w: ['Le B58', 'Le M57', 'Le N54'] },
        { id: 'a9q6', q: 'Quelle boîte automatique accompagne souvent les BMW récentes ?', a: 'La ZF 8HP', w: ['La DSG DQ200', 'La Multitronic', 'La boîte CVT'] },
        { id: 'a9q7', q: 'Quel est le « classique » des BMW qui vieillissent ?', a: 'Les fuites d’huile', w: ['La rouille du toit', 'Les vitres qui tombent', 'Les pneus qui éclatent'] },
        { id: 'a9q8', ...TF('Le N55 est réputé plus fiable que le N54.', true) },
      ],
    },

    // ------------------------------------------------------------------ A10
    {
      id: 'a10', emoji: '⭕', title: 'Audi : moteurs, boîtes et quattro',
      summary: 'Ce que partagent Audi et VW, et ce qui est propre à Audi.',
      lessons: [
        {
          id: 'a10l1', title: 'Audi, cousine de VW',
          cards: [
            PRUDENCE,
            { t: 'text', h: 'Les mêmes moteurs', b: '<p>Audi fait partie du groupe Volkswagen : ses moteurs <b>TFSI</b> et <b>TDI</b> sont ceux de VW (EA111, EA211, EA888, EA189, EA288, V6 TDI…). Les points d’attention vus pour VW valent donc aussi pour Audi.</p>' },
            { t: 'text', h: 'Le 2.0 TFSI qui boit de l’huile', b: '<p>Le <b>2.0 TFSI de 211 ch</b> (environ 2008 à 2011 : A4, A5, Q5) est connu pour sa <b>forte consommation d’huile</b>, liée aux segments de pistons. Certaines voitures ont eu leurs pistons remplacés.</p>' },
            { t: 'check', q: 'Pourquoi les moteurs Audi ont-ils les mêmes points faibles que VW ?', a: 'Audi utilise les moteurs du groupe Volkswagen', w: ['C’est un hasard', 'Audi achète ses moteurs à BMW', 'Ils ont les mêmes pneus'] },
          ],
        },
        {
          id: 'a10l2', title: 'Les boîtes Audi',
          cards: [
            { t: 'text', h: 'Tiptronic, S tronic, Multitronic', b: '<ul><li><b>Tiptronic</b> : automatique à convertisseur (souvent ZF), la plus robuste.</li><li><b>S tronic</b> : double embrayage. Sur les petites Audi (A1, A3), c’est la DSG de VW (DQ200 ou DQ250). Sur les A4, A5 et A6, la <b>DL501</b> à 7 rapports a connu des soucis de <b>mécatronique</b>.</li><li><b>Multitronic</b> : la boîte CVT des A4 et A6 à traction (années 2000 à 2015 environ), dont la <b>fiabilité est médiocre</b>. Elle est à éviter sans historique.</li></ul>' },
            { t: 'check', q: 'Quelle boîte Audi a la plus mauvaise réputation ?', a: 'La Multitronic (CVT)', w: ['La Tiptronic', 'La boîte manuelle', 'La ZF 8HP'] },
          ],
        },
        {
          id: 'a10l3', title: 'Le quattro et les bons choix',
          cards: [
            { t: 'text', h: 'Deux quattro différents', b: '<ul><li>Sur les modèles à moteur <b>longitudinal</b> (A4, A5, A6, Q5, Q7…) : un vrai différentiel central (souvent <b>Torsen</b>), très efficace.</li><li>Sur les modèles à moteur <b>transversal</b> (A3, TT, Q3) : un coupleur <b>Haldex</b>, qui demande une <b>vidange de son huile</b> régulière, souvent oubliée.</li></ul>' },
            { t: 'key', b: '<p>Pour une Audi d’occasion, privilégie un <b>2.0 TFSI EA888 de génération 3</b> (vers 2013 et après) ou un <b>2.0 TDI EA288</b>, de préférence avec une boîte <b>Tiptronic</b> ou une S tronic bien entretenue.</p>' },
            { t: 'check', q: 'Quel entretien est souvent oublié sur un quattro Haldex ?', a: 'La vidange de l’huile du coupleur Haldex', w: ['Le changement des essuie-glaces', 'Le nettoyage des tapis', 'La recharge de la clim'] },
          ],
        },
      ],
      quiz: [
        { id: 'a10q1', q: 'Quel Audi 2.0 TFSI est connu pour sa forte consommation d’huile ?', a: 'Le 211 ch de 2008 à 2011 environ', w: ['Le 2.0 TDI EA288', 'Le 1.0 TFSI', 'Le e-tron électrique'] },
        { id: 'a10q2', q: 'Qu’est-ce qu’une boîte Tiptronic chez Audi ?', a: 'Une automatique à convertisseur', w: ['Une boîte à double embrayage', 'Une boîte CVT', 'Une boîte manuelle'] },
        { id: 'a10q3', q: 'Sur une Audi A3, la S tronic correspond à…', a: 'La DSG de VW (DQ200 ou DQ250)', w: ['La ZF 8HP', 'La Multitronic', 'Une boîte BMW'] },
        { id: 'a10q4', q: 'Quel système quattro équipe les A4, A5 et A6 ?', a: 'Un différentiel central, souvent Torsen', w: ['Un coupleur Haldex', 'Aucun', 'Un moteur électrique arrière'] },
        { id: 'a10q5', q: 'Quel système quattro équipe les A3 et TT ?', a: 'Un coupleur Haldex', w: ['Un différentiel Torsen', 'Une boîte CVT', 'Aucun'] },
        { id: 'a10q6', q: 'Quel moteur Audi récent est un bon choix en essence ?', a: 'Le 2.0 TFSI EA888 de génération 3', w: ['Le 2.0 TFSI de 2009', 'Le 1.4 TFSI EA111', 'Le 1.2 TFSI EA111'] },
        { id: 'a10q7', q: 'De quel groupe Audi fait-il partie ?', a: 'Volkswagen', w: ['BMW', 'Stellantis', 'Mercedes-Benz'] },
        { id: 'a10q8', ...TF('La Multitronic est une boîte à double embrayage.', false, 'C’est une boîte à variation continue (CVT).') },
      ],
    },

    // ------------------------------------------------------------------ A11
    {
      id: 'a11', emoji: '⚡', title: 'Nouveautés : hybride, électrique, normes',
      summary: 'Les types d’hybrides, l’électrique, et ce qui change pour les voitures.',
      lessons: [
        {
          id: 'a11l1', title: 'Les hybrides',
          cards: [
            { t: 'text', h: 'Quatre niveaux d’électrification', b: '<ul><li><b>Micro-hybride (MHEV, 48 V)</b> : un petit alterno-démarreur aide le moteur, mais la voiture ne roule pas en électrique.</li><li><b>Hybride (HEV)</b> : elle peut rouler un peu en électrique et se recharge toute seule, en freinant.</li><li><b>Hybride rechargeable (PHEV)</b> : une plus grosse batterie qu’on branche, avec souvent 40 à 100 km en électrique. Elle n’est économique que si on la <b>recharge</b> vraiment.</li><li><b>Électrique (BEV)</b> : uniquement une batterie et des moteurs électriques.</li></ul>' },
            { t: 'check', q: 'Quel type d’hybride se branche sur une prise ?', a: 'L’hybride rechargeable (PHEV)', w: ['Le micro-hybride', 'L’hybride simple (HEV)', 'Aucun'] },
          ],
        },
        {
          id: 'a11l2', title: 'La voiture électrique',
          cards: [
            { t: 'text', h: 'L’essentiel', b: '<ul><li>La <b>batterie</b> se mesure en <b>kWh</b>, comme le réservoir en litres.</li><li>Deux chimies courantes : <b>LFP</b> (moins chère, très durable, peut être chargée à 100 %) et <b>NMC</b> (plus d’autonomie pour le même poids).</li><li>Recharge en <b>AC</b> à la maison (environ 7 à 11 kW) ou en <b>DC rapide</b> sur autoroute (de 50 à plus de 300 kW).</li><li>Entretien réduit : pas de vidange, et les freins s’usent moins grâce au <b>freinage régénératif</b>.</li></ul>' },
            { t: 'text', h: 'Chez VW, BMW et Audi', b: '<p>VW (ID.3, ID.4…) et Audi (Q4 e-tron) utilisent la plateforme électrique <b>MEB</b> du groupe. BMW propose notamment les i4 et iX.</p>' },
            { t: 'check', q: 'Quelle chimie de batterie est réputée très durable et chargeable à 100 % ?', a: 'LFP', w: ['NMC', 'Plomb', 'AdBlue'] },
          ],
        },
        {
          id: 'a11l3', title: 'Ce qui change',
          cards: [
            { t: 'text', h: 'Des règles plus strictes', b: '<ul><li><b>WLTP</b> (depuis 2018) : un cycle d’homologation plus réaliste que l’ancien NEDC. Les consommations annoncées ont augmenté.</li><li><b>Euro 7</b> (adoptée en 2024) : elle prend en compte pour la première fois les <b>particules des freins et des pneus</b>, ainsi que la durabilité des batteries.</li><li><b>2035</b> : l’UE prévoit la fin des ventes de voitures neuves qui émettent du CO2. Cet objectif est régulièrement débattu et peut évoluer.</li></ul>' },
            { t: 'text', h: 'En Belgique', b: '<p>La fiscalité des <b>voitures de société</b>, très nombreuses en Belgique, pousse fortement vers l’électrique depuis 2023. Les règles évoluent souvent : vérifie toujours les dernières décisions.</p>' },
            { t: 'check', q: 'Quelle nouveauté apporte la norme Euro 7 ?', a: 'Elle prend en compte les particules des freins et des pneus', w: ['Elle interdit les pneus d’hiver', 'Elle supprime les limitations de vitesse', 'Elle impose le diesel'] },
          ],
        },
      ],
      quiz: [
        { id: 'a11q1', q: 'Un micro-hybride 48 V peut-il rouler en tout électrique ?', a: 'Non', w: ['Oui, 100 km', 'Oui, sur autoroute', 'Oui, uniquement la nuit'] },
        { id: 'a11q2', q: 'Quand un hybride rechargeable est-il vraiment économique ?', a: 'Quand on le recharge régulièrement', w: ['Quand on ne le recharge jamais', 'Seulement sur autoroute à 130 km/h', 'Jamais'] },
        { id: 'a11q3', q: 'En quelle unité mesure-t-on la capacité d’une batterie ?', a: 'En kWh', w: ['En litres', 'En Nm', 'En chevaux'] },
        { id: 'a11q4', q: 'Quelle recharge est la plus rapide ?', a: 'La recharge DC sur borne rapide', w: ['La prise domestique', 'La recharge AC à 7 kW', 'Le freinage seul'] },
        { id: 'a11q5', q: 'Quelle plateforme électrique partagent VW et Audi ?', a: 'La MEB', w: ['La CLAR', 'La EA888', 'La PureTech'] },
        { id: 'a11q6', q: 'Qu’a remplacé le cycle WLTP ?', a: 'Le cycle NEDC', w: ['La norme Euro 7', 'Le Car-Pass', 'Le contrôle technique'] },
        { id: 'a11q7', q: 'Que prévoit l’UE pour 2035 ?', a: 'La fin des ventes de voitures neuves qui émettent du CO2', w: ['L’interdiction de toutes les voitures', 'Le retour du diesel', 'La fin des voitures électriques'] },
        { id: 'a11q8', ...TF('Le freinage régénératif fait moins s’user les freins d’une voiture électrique.', true) },
      ],
    },
  ],
};
