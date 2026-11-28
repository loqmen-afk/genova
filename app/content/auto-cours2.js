// Cursus mécanique automobile — 2e moitié : électricité, identification, expertise moteurs, électrique, achat.
import * as S from './svg-meca.js';

const TF = (q, vrai, x) => ({ q, a: vrai ? 'Vrai' : 'Faux', w: [vrai ? 'Faux' : 'Vrai'], x });
const vid = (items) => ({ t: 'video', h: '🎥 Voir en vidéo', items });
const PRUDENCE = { t: 'key', b: '<p>Ces verdicts viennent des retours d’expérience connus. Un moteur « à problème » déjà réparé (factures à l’appui) peut être une bonne affaire ; un moteur « fiable » négligé peut casser. <b>Le code moteur et l’historique priment sur la réputation.</b></p>' };
const OUTIL = { t: 'tool', h: '🔎 L’outil Fiches moteurs', b: '<p>Toutes les fiches détaillées (codes, années, modèles, problèmes, quoi vérifier) sont dans l’outil. Tu peux filtrer par marque, carburant et verdict.</p>', href: '#/outil/moteurs', label: 'Ouvrir les fiches moteurs' };

export const MODULES_2 = [
  // =============================================================== ÉLECTRICITÉ ET DIAGNOSTIC
  {
    id: 'v13', emoji: '🔋', title: 'Électricité et diagnostic',
    summary: 'Batterie, alternateur, démarreur, start & stop, prise OBD et codes défauts.',
    lessons: [
      {
        id: 'v13l1', title: 'Le circuit de charge',
        cards: [
          { t: 'text', h: 'Batterie, alternateur, démarreur', b: '<ul><li>La <b>batterie</b> 12 V fournit le courant pour démarrer. Moteur arrêté, une batterie en forme affiche <b>12,4 à 12,7 V</b>.</li><li>L’<b>alternateur</b>, entraîné par la courroie d’accessoires, recharge la batterie : moteur tournant, on mesure <b>13,8 à 14,7 V</b>.</li><li>Le <b>démarreur</b> lance le moteur. Un « clic » sans démarrage : batterie faible ou démarreur.</li></ul>' },
          { t: 'text', h: 'Start & Stop', b: '<p>Les voitures à arrêt automatique utilisent des batteries <b>AGM</b> ou <b>EFB</b>, plus chères. Sur beaucoup de modèles (BMW, VW récents), une batterie neuve doit être <b>enregistrée</b> au diagnostic, sinon elle est mal rechargée.</p>' },
          { t: 'check', q: 'Moteur tournant, le voltmètre affiche 12,1 V. Que suspecter ?', a: 'L’alternateur ne charge pas', w: ['Tout est normal', 'Les pneus', 'Le filtre à huile'] },
        ],
      },
      {
        id: 'v13l2', title: 'La prise OBD et les codes',
        cards: [
          { t: 'text', h: 'Brancher une valise', b: '<p>Toutes les voitures essence depuis 2001 et diesel depuis 2004 (en Europe) ont une <b>prise OBD</b>, souvent sous le volant. Une valise de diagnostic (de 20 € en Bluetooth à plusieurs milliers d’euros) lit les <b>codes défauts</b> et les valeurs en direct.</p><p>Pour VW, Audi, Seat et Skoda, l’outil de référence des passionnés est <b>VCDS</b> (ou OBDeleven) ; pour BMW, <b>ISTA</b> ou des applications comme BimmerLink.</p>' },
          { t: 'text', h: 'Lire un code', b: '<p>Format <b>P0301</b> : <b>P</b> = moteur et boîte (B = carrosserie, C = châssis, U = réseau), <b>0</b> = code standard (1 = spécifique constructeur), puis le système et le numéro.</p><ul><li>P0300 – P0306 : ratés d’allumage.</li><li>P0016 / P0017 : décalage vilebrequin / arbre à cames (chaîne ?).</li><li>P2002 / P2463 : filtre à particules.</li><li>P0299 : sous-suralimentation (turbo, durite).</li><li>P0420 : efficacité du catalyseur.</li></ul>' },
          { t: 'match', q: 'Relie chaque code à sa signification', pairs: [['P0301', 'Raté d’allumage cylindre 1'], ['P0016', 'Décalage vilebrequin / arbre à cames'], ['P0299', 'Manque de pression turbo'], ['P0420', 'Catalyseur peu efficace']] },
        ],
      },
      {
        id: 'v13l3', title: 'Le multiplexage',
        cards: [
          { t: 'text', h: 'Des dizaines de calculateurs', b: '<p>Une voiture moderne contient des dizaines de calculateurs (moteur, boîte, ABS, airbags, confort…) qui communiquent par un réseau, le <b>bus CAN</b>. Un défaut électrique peut donc provoquer des voyants en cascade : il faut un diagnostic complet, pas seulement le calculateur moteur.</p>' },
          { t: 'key', b: '<p>Avant d’acheter une occasion, un <b>diagnostic complet</b> (tous les calculateurs) révèle les défauts mémorisés, même si les voyants ont été effacés juste avant ta visite.</p>' },
          vid([['Utiliser une valise OBD pour débutant', 'valise diagnostic OBD débutant lire codes défauts'], ['Tester batterie et alternateur au multimètre', 'tester batterie alternateur multimètre voiture']]),
        ],
      },
    ],
    quiz: [
      { id: 'v13q1', q: 'Quelle tension montre une batterie chargée, moteur arrêté ?', a: '12,4 à 12,7 V', w: ['6 V', '9 V', '24 V'] },
      { id: 'v13q2', q: 'Quelle tension montre un alternateur qui charge bien ?', a: '13,8 à 14,7 V', w: ['10 V', '12 V', '20 V'] },
      { id: 'v13q3', q: 'Quel type de batterie équipe les voitures Start & Stop ?', a: 'AGM ou EFB', w: ['Pile AA', 'Batterie de moto', 'Aucune'] },
      { id: 'v13q4', q: 'Que désigne la lettre P d’un code défaut ?', a: 'Moteur et boîte (powertrain)', w: ['Pneus', 'Phares', 'Portes'] },
      { id: 'v13q5', q: 'Quel outil de diagnostic est la référence pour le groupe VW ?', a: 'VCDS', w: ['ISTA', 'Photoshop', 'Excel'] },
      { id: 'v13q6', q: 'Le code P0299 signifie…', a: 'Un manque de pression de suralimentation', w: ['Un pneu crevé', 'Une portière ouverte', 'Une radio en panne'] },
      { id: 'v13q7', q: 'Pourquoi faire un diagnostic complet avant d’acheter ?', a: 'Les défauts mémorisés apparaissent même si les voyants ont été effacés', w: ['Pour le plaisir', 'C’est obligatoire', 'Pour gonfler les pneus'] },
      { id: 'v13q8', ...TF('Une batterie neuve doit souvent être enregistrée au diagnostic sur les BMW et VW récentes.', true) },
    ],
  },

  // =============================================================== IDENTIFIER UNE VOITURE
  {
    id: 'v14', emoji: '🪪', title: 'Identifier une voiture',
    summary: 'Le VIN, l’année modèle, le code moteur, les générations de modèles.',
    lessons: [
      {
        id: 'v14l1', title: 'Le numéro de châssis (VIN)',
        cards: [
          { t: 'svg', h: 'Décoder un VIN', svg: S.vin, cap: 'Le VIN figure sur le certificat d’immatriculation (case E), sous le pare-brise et sur la carrosserie.' },
          { t: 'check', q: 'Le 10e caractère d’un VIN est « J ». Quelle année modèle ?', a: '2018', w: ['2010', '2015', '2022'] },
        ],
      },
      {
        id: 'v14l2', title: 'Trouver le code moteur',
        cards: [
          { t: 'text', h: 'Où le chercher', b: '<ul><li>Sur l’<b>étiquette de données</b> du carnet d’entretien et, chez VW / Audi / Seat / Skoda, dans le <b>coffre</b> (près de la roue de secours) : une ligne de 3-4 lettres comme <b>CAXA</b> ou <b>CRLB</b>.</li><li>Gravé sur le <b>bloc moteur</b>.</li><li>Via le <b>VIN</b> : un concessionnaire ou un outil de diagnostic le retrouve.</li><li>Chez BMW : sur le bloc et dans les données du véhicule (N47D20, B47D20…).</li></ul>' },
          { t: 'key', b: '<p>Un même modèle peut avoir des moteurs très différents la même année : une Golf 6 de 2011 peut avoir un 1.2 TSI <b>CBZB</b> (❌ chaîne) ou un 1.6 TDI <b>CAYC</b> (✅). <b>Le code moteur décide, pas le nom du modèle.</b></p>' },
          { t: 'check', q: 'Où trouver le code moteur d’une VW ?', a: 'Sur l’étiquette dans le coffre ou le carnet d’entretien', w: ['Sur les pneus', 'Sur la clé', 'Sur le volant'] },
        ],
      },
      {
        id: 'v14l3', title: 'Les générations de modèles',
        cards: [
          { t: 'text', h: 'Les codes de génération', b: '<p>Les passionnés désignent les modèles par leur génération :</p><ul><li><b>Golf</b> : Golf 5 (2003-2008), Golf 6 (2008-2012), Golf 7 (2012-2019), Golf 8 (2019 →).</li><li><b>Audi A4</b> : B7 (2004-2008), B8 (2007-2015), B9 (2015 →).</li><li><b>BMW Série 3</b> : E90 (2005-2012), F30 (2011-2019), G20 (2019 →). Les codes E, F, G se suivent dans le temps.</li><li><b>Seat Leon</b> : 1P (2005-2012), 5F (2012-2020), KL (2020 →).</li></ul>' },
          { t: 'order', q: 'Remets les Golf dans l’ordre', items: ['Golf 5', 'Golf 6', 'Golf 7', 'Golf 8'] },
          { t: 'match', q: 'Relie chaque génération à sa période', pairs: [['BMW E90', '2005 – 2012'], ['BMW F30', '2011 – 2019'], ['Audi A4 B8', '2007 – 2015'], ['Golf 7', '2012 – 2019']] },
          vid([['Décoder un numéro VIN', 'décoder numéro VIN voiture année modèle'], ['Trouver le code moteur d’une Volkswagen', 'trouver code moteur volkswagen étiquette coffre']]),
        ],
      },
    ],
    quiz: [
      { id: 'v14q1', q: 'Combien de caractères compte un VIN ?', a: '17', w: ['8', '10', '25'] },
      { id: 'v14q2', q: 'Que désignent les 3 premiers caractères du VIN ?', a: 'Le constructeur (WMI)', w: ['L’année', 'La couleur', 'Le numéro de série'] },
      { id: 'v14q3', q: 'Un VIN commençant par « WBA » est une…', a: 'BMW', w: ['Audi', 'Volkswagen', 'Seat'] },
      { id: 'v14q4', q: 'Le 10e caractère « P » signifie l’année…', a: '2023', w: ['2013', '2016', '2020'] },
      { id: 'v14q5', q: 'Pourquoi le code moteur est-il plus important que le nom du modèle ?', a: 'Un même modèle a des moteurs de fiabilité très différente', w: ['Il donne la couleur', 'Il donne le prix', 'Il n’est pas important'] },
      { id: 'v14q6', q: 'Quelle génération de BMW Série 3 a suivi la E90 ?', a: 'La F30', w: ['La E46', 'La G20', 'La E36'] },
      { id: 'v14q7', q: 'Quelle Golf a été produite de 2012 à 2019 ?', a: 'La Golf 7', w: ['La Golf 5', 'La Golf 6', 'La Golf 8'] },
      { id: 'v14q8', ...TF('Le VIN figure sur le certificat d’immatriculation.', true) },
    ],
  },

  // =============================================================== EXPERTISE MOTEURS
  {
    id: 'v15', emoji: '🚙', title: 'Expertise : VW, Audi, Seat, Skoda essence',
    summary: 'Les familles EA111, EA211, EA113, EA888 : lesquelles choisir, de quelle année.',
    lessons: [
      {
        id: 'v15l1', title: 'Les petits TSI : EA111 contre EA211',
        cards: [
          PRUDENCE,
          {
            t: 'html', h: 'La règle des petits TSI', b: `<table class="tbl compare">
            <thead><tr><th>Famille</th><th>Années</th><th>Distribution</th><th>Verdict</th></tr></thead>
            <tbody>
              <tr><td>1.2 TSI EA111 (CBZA/CBZB)</td><td>2009 – 2012</td><td>Chaîne</td><td>❌</td></tr>
              <tr><td>1.4 TSI EA111 (CAXA, CAVD…)</td><td>2006 – 2014</td><td>Chaîne</td><td>⚠️</td></tr>
              <tr><td>1.2 / 1.4 TSI EA211</td><td>2012 →</td><td>Courroie</td><td>✅</td></tr>
              <tr><td>1.0 TSI 3 cyl. EA211</td><td>2015 →</td><td>Courroie</td><td>✅</td></tr>
              <tr><td>1.5 TSI evo</td><td>2017 →</td><td>Courroie</td><td>✅ (après 2019)</td></tr>
            </tbody></table>` },
          { t: 'text', h: 'Comment les distinguer', b: '<p>Le changement s’est fait <b>vers 2012-2013</b>, au passage de la Golf 6 à la Golf 7, de la Polo 6R à la 6C, de l’Audi A3 8P à la 8V. Les codes EA211 commencent souvent par <b>CJZ, CZC, CZD, CHP, CHZ</b>. Vérifie l’étiquette dans le coffre.</p>' },
          { t: 'check', q: 'Une Polo 1.2 TSI de 2011 a probablement…', a: 'Un EA111 à chaîne (à vérifier de près)', w: ['Un EA211 à courroie', 'Un moteur électrique', 'Un diesel'] },
        ],
      },
      {
        id: 'v15l2', title: 'Les 2.0 : EA113 et EA888',
        cards: [
          {
            t: 'html', h: 'Les 1.8 et 2.0 TSI-TFSI', b: `<table class="tbl compare">
            <thead><tr><th>Moteur</th><th>Années</th><th>Point faible</th><th>Verdict</th></tr></thead>
            <tbody>
              <tr><td>2.0 TFSI EA113 (Golf 5 GTI)</td><td>2004 – 2009</td><td>Poussoir de pompe HP</td><td>⚠️</td></tr>
              <tr><td>EA888 génération 1</td><td>2007 – 2009</td><td>Tendeur de chaîne</td><td>⚠️</td></tr>
              <tr><td>EA888 génération 2</td><td>2008 – 2013</td><td>Consommation d’huile (segments)</td><td>❌</td></tr>
              <tr><td>EA888 génération 3 / 4</td><td>2012 →</td><td>Pompe à eau plastique</td><td>✅</td></tr>
            </tbody></table>` },
          { t: 'text', h: 'Le piège Audi A4 / A5 / Q5 B8', b: '<p>Les Audi A4, A5 et Q5 essence de <b>2008 à 2012</b> (1.8 TFSI <b>CDHA</b>, 2.0 TFSI <b>CDNC</b> 211 ch) sont les plus touchées par la consommation d’huile. Exige la facture de <b>pistons et segments modifiés</b>.</p>' },
          { t: 'match', q: 'Relie chaque moteur à son point faible', pairs: [['EA113 2.0 TFSI', 'Poussoir de pompe HP'], ['EA888 gen 2', 'Consommation d’huile'], ['EA888 gen 3', 'Pompe à eau en plastique'], ['1.2 TSI EA111', 'Chaîne de distribution']] },
          OUTIL,
        ],
      },
      {
        id: 'v15l3', title: 'Étude de cas',
        cards: [
          { t: 'text', h: 'Trois annonces', b: '<ol><li><b>Golf 6 GTI 2010, 140 000 km, CCZB</b>, pas de factures moteur. → EA888 gen 2 : risque de consommation d’huile et de tendeur. ⚠️ Négocier, vérifier la jauge et l’historique.</li><li><b>Golf 7 GTI 2015, 120 000 km, CHHB</b>, entretien VW. → EA888 gen 3 : bon choix ✅ ; vérifier la pompe à eau.</li><li><b>Audi A4 B8 1.8 TFSI 2010, CDHA</b>, « consomme un peu d’huile ». → ❌ sauf facture de pistons modifiés.</li></ol>' },
          { t: 'check', q: 'Quelle annonce est la plus sûre ?', a: 'La Golf 7 GTI CHHB avec entretien suivi', w: ['L’Audi A4 CDHA qui consomme', 'La Golf 6 GTI sans factures', 'Elles se valent toutes'] },
          vid([['EA888 : générations et problèmes connus', 'moteur EA888 génération 2 génération 3 consommation huile'], ['1.2 TSI chaîne de distribution : le problème', '1.2 TSI CBZB chaîne distribution problème']]),
        ],
      },
    ],
    quiz: [
      { id: 'v15q1', q: 'Vers quelle année les petits TSI passent-ils de la chaîne (EA111) à la courroie (EA211) ?', a: '2012 – 2013', w: ['2000', '2008', '2020'] },
      { id: 'v15q2', q: 'Quel est le verdict sur le 1.2 TSI EA111 ?', a: 'À éviter sans preuve de chaîne refaite', w: ['Le meilleur moteur VW', 'Indestructible', 'Électrique'] },
      { id: 'v15q3', q: 'Quel problème touche l’EA888 génération 2 ?', a: 'Une forte consommation d’huile', w: ['Une boîte qui casse', 'Un turbo électrique', 'Rien'] },
      { id: 'v15q4', q: 'Le 2.0 TFSI de la Golf 5 GTI (EA113) a pour point faible…', a: 'Le poussoir de pompe haute pression', w: ['La courroie à bain d’huile', 'Le FAP', 'L’AdBlue'] },
      { id: 'v15q5', q: 'Quelles Audi essence sont les plus touchées par la consommation d’huile ?', a: 'A4, A5, Q5 B8 de 2008 à 2012', w: ['Audi e-tron', 'A3 8Y 2021', 'R8 V10'] },
      { id: 'v15q6', q: 'Quel est le point faible connu de l’EA888 génération 3 ?', a: 'La pompe à eau en plastique', w: ['La chaîne qui casse', 'La consommation massive d’huile', 'Le FAP'] },
      { id: 'v15q7', q: 'Le code moteur CHHB correspond à…', a: 'Un EA888 génération 3 (Golf 7 GTI)', w: ['Un 1.2 TSI EA111', 'Un diesel N47', 'Un PureTech'] },
      { id: 'v15q8', ...TF('Le 1.0 TSI 3 cylindres EA211 est considéré comme fiable.', true) },
    ],
  },
  {
    id: 'v16', emoji: '🛢️', title: 'Expertise : les diesels TDI',
    summary: 'Du 1.9 TDI au 2.0 TDI evo, en passant par le Dieselgate et les V6.',
    lessons: [
      {
        id: 'v16l1', title: 'La frise des TDI',
        cards: [
          PRUDENCE,
          {
            t: 'html', h: '30 ans de TDI', b: `<table class="tbl compare">
            <thead><tr><th>Moteur</th><th>Années</th><th>Injection</th><th>Verdict</th></tr></thead>
            <tbody>
              <tr><td>1.9 TDI ALH</td><td>1996 – 2004</td><td>Pompe rotative</td><td>✅ (âge)</td></tr>
              <tr><td>1.9 TDI PD (AXR, BKC, BXE)</td><td>2000 – 2010</td><td>Pompe-injecteur</td><td>⚠️ (BXE)</td></tr>
              <tr><td>2.0 TDI PD (BKD, BMM, BRE)</td><td>2003 – 2008</td><td>Pompe-injecteur</td><td>❌</td></tr>
              <tr><td>2.5 TDI V6</td><td>1997 – 2005</td><td>Pompe rotative</td><td>❌</td></tr>
              <tr><td>1.6 / 2.0 TDI EA189</td><td>2008 – 2015</td><td>Common rail</td><td>⚠️ (Dieselgate)</td></tr>
              <tr><td>1.6 / 2.0 TDI EA288</td><td>2012 – 2020</td><td>Common rail</td><td>✅</td></tr>
              <tr><td>2.0 TDI evo</td><td>2019 →</td><td>Common rail + double AdBlue</td><td>✅</td></tr>
            </tbody></table>` },
          { t: 'order', q: 'Remets les générations de TDI dans l’ordre', items: ['Pompe rotative (ALH)', 'Pompe-injecteur (PD)', 'Common rail EA189', 'Common rail EA288', 'TDI evo'] },
        ],
      },
      {
        id: 'v16l2', title: 'Le Dieselgate en pratique',
        cards: [
          { t: 'text', h: 'Ce que tu dois vérifier', b: '<p>Les <b>EA189</b> (1.2, 1.6 et 2.0 TDI de 2008 à 2015) avaient un logiciel truqueur. Ils ont été rappelés : mise à jour du calculateur (et un petit « redresseur de flux » sur le 1.6). Avec le VIN, un concessionnaire peut te dire si la <b>campagne de rappel</b> a été faite.</p><p>Certains propriétaires signalent après la mise à jour des soucis d’EGR, de FAP ou d’injecteurs ; le groupe a parfois étendu des garanties.</p>' },
          { t: 'check', q: 'Comment savoir si le rappel Dieselgate a été fait ?', a: 'Avec le VIN, auprès d’un concessionnaire', w: ['En regardant les pneus', 'En écoutant la radio', 'Impossible'] },
        ],
      },
      {
        id: 'v16l3', title: 'Les gros V6 TDI',
        cards: [
          { t: 'text', h: 'Agréables mais chers', b: '<p>Les <b>2.7 et 3.0 TDI V6</b> (Audi A4 à A8, Q5, Q7, VW Touareg) ont leurs <b>chaînes de distribution à l’arrière du moteur</b>. Leur remplacement impose de déposer la boîte, voire le moteur : plusieurs milliers d’euros. Les premières générations (2004-2010) sont les plus touchées.</p>' },
          { t: 'key', b: '<p>Pour un diesel VAG d’occasion : vise un <b>EA288</b> (2013 →) avec entretien suivi, et fuis les <b>2.0 TDI PD</b> et <b>2.5 TDI V6</b> sans historique.</p>' },
          OUTIL,
          vid([['TDI pompe-injecteur vs common rail', 'TDI pompe injecteur vs common rail différence'], ['Dieselgate expliqué', 'dieselgate volkswagen expliqué EA189']]),
        ],
      },
    ],
    quiz: [
      { id: 'v16q1', q: 'Quel 1.9 TDI est réputé quasi indestructible ?', a: 'L’ALH à pompe rotative', w: ['Le BXE', 'Le 2.0 BKD', 'Le 2.5 V6'] },
      { id: 'v16q2', q: 'Quel 1.9 TDI a connu des casses de coussinets de bielle ?', a: 'Le BXE', w: ['L’ALH', 'L’AXR', 'L’EA288'] },
      { id: 'v16q3', q: 'Quel est le verdict sur les 2.0 TDI pompe-injecteur (BKD) ?', a: 'À éviter sans historique (culasse, pompe à huile)', w: ['Le meilleur choix', 'Sans aucun défaut', 'Électrique'] },
      { id: 'v16q4', q: 'Quelle famille de TDI est concernée par le Dieselgate ?', a: 'L’EA189', w: ['L’EA288', 'L’EA111', 'Le N47'] },
      { id: 'v16q5', q: 'Quel diesel VAG conseiller en occasion ?', a: 'Un EA288 avec entretien suivi', w: ['Un 2.5 TDI V6 sans factures', 'Un 2.0 TDI PD BRE', 'N’importe lequel'] },
      { id: 'v16q6', q: 'Où sont les chaînes de distribution des 3.0 TDI V6 ?', a: 'À l’arrière du moteur, côté boîte', w: ['À l’avant, faciles d’accès', 'Ils ont une courroie', 'Dans le coffre'] },
      { id: 'v16q7', q: 'Quel est le point faible du 2.5 TDI V6 ?', a: 'L’usure des arbres à cames et des poussoirs', w: ['La batterie', 'Les essuie-glaces', 'Le toit ouvrant'] },
      { id: 'v16q8', ...TF('Le 2.0 TDI evo (2019 →) utilise une double injection d’AdBlue.', true) },
    ],
  },
  {
    id: 'v17', emoji: '🔵', title: 'Expertise : BMW et Mini',
    summary: 'Diesels N47, B47, N57 ; essences N52, N54, N55, N20, B48, B58 ; Mini Prince.',
    lessons: [
      {
        id: 'v17l1', title: 'Les diesels BMW',
        cards: [
          PRUDENCE,
          {
            t: 'html', h: 'Diesels : la règle', b: `<table class="tbl compare">
            <thead><tr><th>Moteur</th><th>Années</th><th>Point faible</th><th>Verdict</th></tr></thead>
            <tbody>
              <tr><td>M47 / M57</td><td>1998 – 2010</td><td>Volets de turbulence</td><td>⚠️</td></tr>
              <tr><td>N47 (2.0d)</td><td>2007 – 2014</td><td>Chaîne à l’arrière</td><td>❌</td></tr>
              <tr><td>N57 (3.0d)</td><td>2008 – 2018</td><td>Rares</td><td>✅</td></tr>
              <tr><td>B47 / B57</td><td>2014 →</td><td>Rares</td><td>✅</td></tr>
            </tbody></table>` },
          { t: 'text', h: 'Reconnaître un N47 fatigué', b: '<p>La chaîne du N47 est côté boîte. Signe : un <b>sifflement</b> ou un <b>cliquetis métallique</b> à l’arrière du moteur, plus audible à chaud au ralenti. Les 116d, 118d, 120d, 318d, 320d et 520d de <b>2007 à 2011</b> sont les plus touchées. Le passage au <b>B47</b> s’est fait vers 2014-2015 (F20 restylée, F30, F10 fin de carrière).</p>' },
          { t: 'check', q: 'Une 320d E90 de 2009 a quel moteur, et quel verdict ?', a: 'Un N47 : à éviter sans chaîne refaite', w: ['Un B47 : très fiable', 'Un V8 : idéal', 'Un moteur électrique'] },
        ],
      },
      {
        id: 'v17l2', title: 'Les essences BMW',
        cards: [
          {
            t: 'html', h: 'Essences : du meilleur au pire', b: `<table class="tbl compare">
            <thead><tr><th>Moteur</th><th>Années</th><th>Verdict</th></tr></thead>
            <tbody>
              <tr><td>B58 (3.0 6 cyl. turbo)</td><td>2015 →</td><td>✅ référence</td></tr>
              <tr><td>B48 / B38</td><td>2014 →</td><td>✅</td></tr>
              <tr><td>N52 (6 cyl. atmo)</td><td>2004 – 2011</td><td>✅ (fuites d’huile)</td></tr>
              <tr><td>N55 (3.0 turbo)</td><td>2009 – 2017</td><td>✅</td></tr>
              <tr><td>N54 (3.0 biturbo)</td><td>2006 – 2010</td><td>⚠️ pompe HP, injecteurs</td></tr>
              <tr><td>N20 (2.0 turbo)</td><td>2011 – 2017</td><td>⚠️ guides de chaîne</td></tr>
              <tr><td>N13 (1.6 turbo)</td><td>2011 – 2015</td><td>⚠️ chaîne, calamine</td></tr>
              <tr><td>N63 (V8 biturbo)</td><td>2008 – 2013</td><td>❌</td></tr>
            </tbody></table>` },
          { t: 'match', q: 'Relie chaque moteur BMW à son verdict', pairs: [['B58', '✅ Référence'], ['N47', '❌ Chaîne côté boîte'], ['N54', '⚠️ Pompe haute pression'], ['N63', '❌ Le moins fiable']] },
        ],
      },
      {
        id: 'v17l3', title: 'Mini et les classiques BMW',
        cards: [
          { t: 'text', h: 'Mini : attention au moteur « Prince »', b: '<p>Les Mini <b>R56 / R55 / R57 / R60</b> (2006-2015) ont le moteur « Prince » conçu avec PSA (N12, N14, N16, N18) : chaîne, calamine, consommation d’huile. Le <b>Cooper S N14</b> (2006-2010) est le plus fragile. Les Mini <b>F56</b> (2014 →) reçoivent les excellents <b>B38 / B48</b>.</p>' },
          { t: 'text', h: 'Les classiques de toutes les BMW qui vieillissent', b: '<ul><li><b>Fuites d’huile</b> : joint du support de filtre (OFHG), couvre-culasse, carter.</li><li><b>Pompe à eau électrique</b> et thermostat (6 cylindres).</li><li>Liquide de refroidissement sur la courroie : risque qu’elle soit aspirée dans le moteur.</li></ul>' },
          OUTIL,
          vid([['BMW N47 : le problème de chaîne', 'bmw n47 chaîne distribution problème bruit'], ['BMW B58 : pourquoi il est si réputé', 'moteur bmw b58 fiabilité']]),
        ],
      },
    ],
    quiz: [
      { id: 'v17q1', q: 'Quel diesel BMW a une chaîne fragile placée côté boîte ?', a: 'Le N47', w: ['Le B47', 'Le N57', 'Le B57'] },
      { id: 'v17q2', q: 'Quel est le point faible des M47 / M57 ?', a: 'Les volets de turbulence', w: ['La chaîne côté boîte', 'La courroie à bain d’huile', 'Le PureTech'] },
      { id: 'v17q3', q: 'Quel 6 cylindres essence BMW est une référence ?', a: 'Le B58', w: ['Le N54', 'Le N63', 'Le N13'] },
      { id: 'v17q4', q: 'Quel est le point faible du N20 ?', a: 'Les guides de chaîne en plastique', w: ['Les volets de turbulence', 'La boîte DSG', 'Le turbo électrique'] },
      { id: 'v17q5', q: 'Quelle Mini a le moteur le plus fragile ?', a: 'La Cooper S R56 N14 (2006-2010)', w: ['La Mini F56 B48', 'La Mini électrique', 'Aucune'] },
      { id: 'v17q6', q: 'Quel est le défaut classique des BMW qui vieillissent ?', a: 'Les fuites d’huile', w: ['La rouille du toit', 'Les sièges qui tombent', 'Les vitres qui éclatent'] },
      { id: 'v17q7', q: 'Quel moteur BMW est souvent cité comme le moins fiable ?', a: 'Le N63 V8 biturbo', w: ['Le B48', 'Le N52', 'Le B58'] },
      { id: 'v17q8', ...TF('Les Mini F56 (2014 →) utilisent des moteurs BMW B38 et B48.', true) },
    ],
  },
  {
    id: 'v18', emoji: '⭕', title: 'Expertise : spécificités Audi et boîtes',
    summary: 'Multitronic, S tronic, quattro, et les autres moteurs à connaître sur le marché.',
    lessons: [
      {
        id: 'v18l1', title: 'Les boîtes Audi',
        cards: [
          { t: 'text', h: 'Le nom de la boîte compte', b: '<ul><li><b>Multitronic</b> (CVT, Audi A4/A5/A6 à <b>traction</b>, 2000-2016) : ❌ fragile et très chère à réparer.</li><li><b>S tronic transversale</b> (A1, A3, TT, Q2, Q3) = DSG VW (DQ200 / DQ250 / DQ381).</li><li><b>S tronic longitudinale DL501</b> (A4/A5/A6/Q5) : ⚠️ mécatronique, vidanges indispensables.</li><li><b>Tiptronic</b> (ZF à convertisseur) : ✅ la plus robuste.</li></ul>' },
          { t: 'check', q: 'Une Audi A4 2.0 TDI « Multitronic » à traction, c’est…', a: 'Une boîte à éviter', w: ['La boîte la plus fiable', 'Une boîte manuelle', 'Une 4x4 quattro'] },
        ],
      },
      {
        id: 'v18l2', title: 'Les autres moteurs du marché',
        cards: [
          { t: 'text', h: 'Ceux qu’on croise partout en occasion', b: '<ul><li><b>1.2 PureTech</b> (Peugeot, Citroën, Opel, DS, 2014-2022) : ❌ courroie à bain d’huile qui se désagrège, consommation d’huile. Le constructeur a reconnu le problème.</li><li><b>1.2 TCe / DIG-T</b> (Renault, Dacia, Nissan, 2012-2016) : ❌ consommation d’huile.</li><li><b>1.0 EcoBoost</b> (Ford, 2012-2018) : ⚠️ durites de refroidissement.</li></ul>' },
          { t: 'match', q: 'Relie chaque moteur à son problème', pairs: [['1.2 PureTech', 'Courroie à bain d’huile'], ['1.2 TCe (2012-2016)', 'Consommation d’huile'], ['1.0 EcoBoost (2012-2018)', 'Durites de refroidissement'], ['Multitronic', 'Boîte CVT fragile']] },
          OUTIL,
        ],
      },
    ],
    quiz: [
      { id: 'v18q1', q: 'Sur quelles Audi trouve-t-on la Multitronic ?', a: 'Les A4, A5, A6 à traction', w: ['Les A4 quattro', 'Les R8', 'Les e-tron'] },
      { id: 'v18q2', q: 'La S tronic d’une Audi A3 correspond à…', a: 'La DSG de VW', w: ['La Multitronic', 'La ZF 8HP', 'Une boîte manuelle'] },
      { id: 'v18q3', q: 'Quelle boîte Audi est la plus robuste ?', a: 'La Tiptronic (ZF à convertisseur)', w: ['La Multitronic', 'La DQ200 de 2009', 'Aucune'] },
      { id: 'v18q4', q: 'Quel est le problème du 1.2 PureTech ?', a: 'La courroie à bain d’huile qui se désagrège', w: ['La chaîne côté boîte', 'Les volets de turbulence', 'Le poussoir de pompe'] },
      { id: 'v18q5', q: 'Quelle marque a eu le 1.2 TCe gourmand en huile ?', a: 'Renault (et Dacia, Nissan)', w: ['BMW', 'Audi', 'Skoda'] },
      { id: 'v18q6', q: 'Quel est le point faible du 1.0 EcoBoost (2012-2018) ?', a: 'Les durites de refroidissement', w: ['La boîte Multitronic', 'Le FAP', 'Les injecteurs piézo'] },
      { id: 'v18q7', q: 'La DL501 est une boîte…', a: 'S tronic longitudinale à double embrayage', w: ['Manuelle à 5 vitesses', 'À variation continue', 'Électrique'] },
      { id: 'v18q8', ...TF('Le constructeur a reconnu le problème de courroie du PureTech.', true) },
    ],
  },
  {
    id: 'v19', emoji: '⚡', title: 'Hybrides et électriques',
    summary: 'MHEV, HEV, PHEV, BEV ; batteries, recharge, et ce qu’il faut vérifier en occasion.',
    lessons: [
      {
        id: 'v19l1', title: 'Les niveaux d’électrification',
        cards: [
          { t: 'match', q: 'Relie chaque type à sa définition', pairs: [['MHEV (48 V)', 'Aide électrique, pas de roulage électrique'], ['HEV', 'Hybride qui se recharge seul'], ['PHEV', 'Hybride rechargeable sur prise'], ['BEV', '100 % électrique']] },
          { t: 'text', h: 'Chez VW, Audi et BMW', b: '<ul><li>VW <b>eTSI</b> (MHEV), <b>GTE / eHybrid</b> (PHEV), <b>ID.3, ID.4…</b> (BEV, plateforme MEB, comme l’Audi Q4 e-tron, la Skoda Enyaq, la Cupra Born).</li><li>BMW <b>330e, 530e, X5 45e</b> (PHEV), <b>i3, i4, iX</b> (BEV).</li></ul><p>Un PHEV n’est économique que si on le <b>recharge souvent</b> ; sinon il transporte une batterie lourde pour rien.</p>' },
        ],
      },
      {
        id: 'v19l2', title: 'Acheter un électrique d’occasion',
        cards: [
          { t: 'text', h: 'La batterie avant tout', b: '<ul><li>Demande un <b>certificat d’état de santé</b> de la batterie (SoH, en %) : au-dessus de 90 % après quelques années, c’est très bien.</li><li>Vérifie la <b>garantie batterie</b> restante (souvent 8 ans / 160 000 km).</li><li>Teste la <b>recharge rapide DC</b> et la recharge AC.</li><li>Les pneus et les freins s’usent différemment (poids, freinage régénératif) ; les disques peuvent rouiller par manque d’usage.</li></ul>' },
          { t: 'check', q: 'Quel document est essentiel pour une électrique d’occasion ?', a: 'Le certificat d’état de santé de la batterie', w: ['Le carnet de vidange', 'La facture de courroie', 'Le ticket de péage'] },
          vid([['Hybride, rechargeable, électrique : les différences', 'différence hybride hybride rechargeable électrique expliqué'], ['Contrôler la batterie d’une électrique d’occasion', 'voiture électrique occasion état de santé batterie SoH']]),
        ],
      },
    ],
    quiz: [
      { id: 'v19q1', q: 'Un MHEV peut-il rouler en tout électrique ?', a: 'Non', w: ['Oui, 100 km', 'Oui, sur autoroute', 'Oui, la nuit'] },
      { id: 'v19q2', q: 'Quelle plateforme électrique partagent ID.3, Q4 e-tron et Enyaq ?', a: 'La MEB', w: ['La CLAR', 'L’EA888', 'La PQ35'] },
      { id: 'v19q3', q: 'Que signifie SoH pour une batterie ?', a: 'Son état de santé en %', w: ['Sa couleur', 'Son prix', 'Son poids'] },
      { id: 'v19q4', q: 'Quelle garantie batterie est courante ?', a: '8 ans / 160 000 km', w: ['6 mois', '1 an', 'Aucune'] },
      { id: 'v19q5', q: 'Quand un PHEV est-il économique ?', a: 'Quand on le recharge souvent', w: ['Jamais', 'Quand on ne le recharge jamais', 'Uniquement sur circuit'] },
      { id: 'v19q6', q: 'Pourquoi les disques d’une électrique peuvent-ils rouiller ?', a: 'Le freinage régénératif les sollicite peu', w: ['L’électricité les attaque', 'Ils sont en bois', 'Ils sont toujours neufs'] },
      { id: 'v19q7', q: 'La BMW 330e est…', a: 'Une hybride rechargeable', w: ['Une diesel', 'Une 100 % électrique', 'Une essence sans turbo'] },
      { id: 'v19q8', ...TF('Une Cupra Born utilise la même plateforme qu’une VW ID.3.', true) },
    ],
  },

  // =============================================================== L'EXPERTISE D'ACHAT
  {
    id: 'v20', emoji: '🔍', title: 'Expertiser une occasion pas à pas',
    summary: 'La méthode complète : annonce, papiers, inspection, essai, diagnostic, négociation.',
    lessons: [
      {
        id: 'v20l1', title: 'Avant de te déplacer',
        cards: [
          { t: 'text', h: 'Analyser l’annonce', b: '<ol><li>Identifier le <b>moteur exact</b> (demande le code ou une photo de l’étiquette du coffre) et la <b>boîte</b>.</li><li>Le chercher dans l’<b>outil Fiches moteurs</b>.</li><li>Demander : <b>Car-Pass</b>, carnet, factures (distribution, embrayage, pièces connues), nombre de propriétaires, contrôle technique.</li><li>Vérifier les <b>rappels</b> avec le VIN.</li></ol>' },
          OUTIL,
        ],
      },
      {
        id: 'v20l2', title: 'L’inspection en 20 points',
        cards: [
          { t: 'text', h: 'Moteur froid, capot ouvert', b: '<ul><li>Main sur le capot : il doit être <b>froid</b>.</li><li>Niveau et aspect de l’<b>huile</b> (ni trop bas, ni mayonnaise), du <b>liquide de refroidissement</b>, du liquide de frein.</li><li><b>Fuites</b> sous le moteur et la boîte.</li><li><b>Démarrage à froid</b> : bruit de chaîne, fumée (bleue, blanche, noire), ralenti stable.</li><li>Voyants qui s’allument puis s’éteignent tous au contact.</li></ul>' },
          { t: 'text', h: 'Carrosserie et châssis', b: '<ul><li>Écarts entre les éléments, différences de teinte (accident ?).</li><li>Rouille (bas de caisse, passages de roue, berceaux).</li><li>Pneus : même marque, usure régulière, date DOT.</li><li>Disques et plaquettes, amortisseurs (rebond).</li><li>Habitacle : usure du volant et du pommeau cohérente avec le kilométrage, odeur d’humidité.</li></ul>' },
          { t: 'order', q: 'Remets les étapes de la visite dans l’ordre', items: ['Vérifier que le moteur est froid', 'Contrôler les niveaux', 'Démarrer à froid en écoutant', 'Faire l’essai routier', 'Brancher la valise de diagnostic'] },
        ],
      },
      {
        id: 'v20l3', title: 'L’essai routier et la décision',
        cards: [
          { t: 'text', h: 'Pendant l’essai (20 minutes minimum)', b: '<ul><li>Montée en température normale, ventilateur qui se déclenche.</li><li>Accélérations franches : pas de trou, pas de fumée, pas de patinage d’embrayage.</li><li>Boîte : passages doux, pas d’à-coups (DSG à basse vitesse).</li><li>Freinage en ligne droite, sans vibration.</li><li>Direction droite, pas de bruit de cardan en braquant.</li><li>Après l’essai : diagnostic complet, fuites, odeurs.</li></ul>' },
          { t: 'text', h: 'Décider et négocier', b: '<p>Chaque défaut a un prix : distribution à faire (500 – 1 500 €), embrayage et volant bimasse (800 – 2 000 €), pneus, freins, FAP… Additionne-les pour négocier, ou <b>renonce</b> si le moteur est sur la liste ❌ sans preuve de réparation.</p>' },
          { t: 'key', b: '<p>En Belgique, le vendeur d’une voiture d’occasion doit fournir un <b>Car-Pass</b> et, en règle générale, un <b>contrôle technique « en vue de la vente »</b> récent. Pour une vraie certitude, fais faire une expertise par un garage indépendant avant de payer.</p>' },
          vid([['Inspecter une voiture d’occasion : la check-list', 'inspection voiture occasion check-list avant achat'], ['Essai routier : que vérifier', 'essai routier voiture occasion que vérifier']]),
        ],
      },
    ],
    quiz: [
      { id: 'v20q1', q: 'Quelle est la première chose à identifier dans une annonce ?', a: 'Le code moteur exact et la boîte', w: ['La couleur', 'La marque des tapis', 'Le nom du vendeur'] },
      { id: 'v20q2', q: 'Pourquoi exiger un moteur froid à l’arrivée ?', a: 'Un moteur chaud masque bruits de chaîne et démarrages difficiles', w: ['Pour économiser du carburant', 'C’est obligatoire', 'Pour la photo'] },
      { id: 'v20q3', q: 'Des écarts irréguliers entre les éléments de carrosserie font penser à…', a: 'Un accident réparé', w: ['Une voiture neuve', 'Un bon entretien', 'Des pneus neufs'] },
      { id: 'v20q4', q: 'Combien de temps faut-il essayer une voiture au minimum ?', a: 'Environ 20 minutes', w: ['30 secondes', '2 minutes', 'Ce n’est pas utile'] },
      { id: 'v20q5', q: 'Combien coûte typiquement un embrayage avec volant bimasse ?', a: '800 à 2 000 €', w: ['50 €', '200 €', '20 000 €'] },
      { id: 'v20q6', q: 'Que doit fournir le vendeur d’une voiture d’occasion en Belgique ?', a: 'Un Car-Pass et, en général, un contrôle technique en vue de la vente', w: ['Rien', 'Une photo du vendeur', 'Un ticket de caisse'] },
      { id: 'v20q7', q: 'Un moteur de la liste ❌ sans preuve de réparation, que faire ?', a: 'Renoncer, ou négocier fortement en connaissance de cause', w: ['Acheter les yeux fermés', 'Payer plus cher', 'Ignorer'] },
      { id: 'v20q8', ...TF('Une usure du volant incohérente avec le kilométrage peut trahir un compteur trafiqué.', true) },
    ],
  },
];
