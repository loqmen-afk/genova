// Parcours « Économie ». Même format que belgique.js.
// Contenu pédagogique général : ce n'est jamais un conseil d'investissement personnalisé.

const TF = (q, vrai, x) => ({ q, a: vrai ? 'Vrai' : 'Faux', w: [vrai ? 'Faux' : 'Vrai'], x });

export default {
  id: 'eco',
  title: 'Économie',
  emoji: '💶',
  theme: 'eco',
  tagline: 'PIB, inflation, banques, impôts, commerce mondial et économie belge, expliqués simplement.',
  updated: 'Chiffres à jour : 2025',
  finalExam: { count: 20 },
  parts: [
    { id: 'p1', title: 'Partie 1 · Les bases', modules: ['e1', 'e2', 'e3', 'e4'], bilan: { id: 'bilan1', title: 'Bilan 1 · Les bases', count: 10 } },
    { id: 'p2', title: 'Partie 2 · L’État et l’économie', modules: ['e5', 'e6', 'e7'], bilan: { id: 'bilan2', title: 'Bilan 2 · L’État', count: 10 } },
    { id: 'p3', title: 'Partie 3 · Le monde et la Belgique', modules: ['e8', 'e9', 'e10', 'e11'], bilan: { id: 'bilan3', title: 'Bilan 3 · Le monde et la Belgique', count: 12 } },
  ],
  modules: [
    // ------------------------------------------------------------------ E1
    {
      id: 'e1', emoji: '⚖️', title: 'C’est quoi, l’économie ?',
      summary: 'La rareté, l’offre et la demande, les acteurs de l’économie.',
      lessons: [
        {
          id: 'e1l1', title: 'Gérer la rareté',
          cards: [
            { t: 'text', h: 'Une définition simple', b: '<p>L’économie étudie comment les gens, les entreprises et les États utilisent des <b>ressources limitées</b> (temps, argent, matières premières, travail) pour satisfaire des <b>besoins illimités</b>.</p><p>Comme tout est rare, il faut toujours <b>choisir</b>. Ce à quoi on renonce s’appelle le <b>coût d’opportunité</b> : une soirée passée à étudier, c’est une soirée sans sortie.</p>' },
            { t: 'text', h: 'Micro et macro', b: '<ul><li>La <b>microéconomie</b> étudie les choix individuels : un ménage, une entreprise, un marché.</li><li>La <b>macroéconomie</b> étudie l’ensemble d’un pays : croissance, chômage, inflation, dette.</li></ul>' },
            { t: 'check', q: 'Qu’est-ce que le coût d’opportunité ?', a: 'Ce à quoi on renonce en faisant un choix', w: ['Le prix affiché d’un produit', 'Un impôt', 'Le coût d’une opportunité d’emploi'] },
          ],
        },
        {
          id: 'e1l2', title: 'L’offre et la demande',
          cards: [
            { t: 'text', h: 'La rencontre qui fait le prix', b: '<ul><li>La <b>demande</b> : ce que les acheteurs veulent acheter. Plus le prix monte, moins on achète.</li><li>L’<b>offre</b> : ce que les vendeurs veulent vendre. Plus le prix monte, plus ils veulent vendre.</li><li>Le <b>prix d’équilibre</b> est celui où l’offre égale la demande.</li></ul><p>Exemple : avant un concert complet, la demande dépasse l’offre et les prix de revente s’envolent.</p>' },
            { t: 'check', q: 'Si la demande d’un produit augmente et que l’offre ne bouge pas, le prix…', a: 'augmente', w: ['baisse', 'ne change pas', 'devient gratuit'] },
            { t: 'fact', b: '<p>En 1776, Adam Smith parlait de la « <b>main invisible</b> » : en cherchant chacun son intérêt, les individus contribueraient, sans le vouloir, à l’intérêt général grâce au marché.</p>' },
          ],
        },
        {
          id: 'e1l3', title: 'Les acteurs de l’économie',
          cards: [
            { t: 'text', h: 'Qui fait tourner la machine ?', b: '<ul><li>Les <b>ménages</b> : ils travaillent, consomment et épargnent.</li><li>Les <b>entreprises</b> : elles produisent et investissent.</li><li>L’<b>État</b> : il prélève des impôts, fournit des services (écoles, routes, justice) et redistribue.</li><li>Les <b>banques</b> : elles collectent l’épargne et prêtent.</li><li>Le <b>reste du monde</b> : importations et exportations.</li></ul><p>Tous sont reliés par des flux d’argent et de biens : c’est le <b>circuit économique</b>.</p>' },
            { t: 'check', q: 'Quel acteur prélève des impôts et redistribue ?', a: 'L’État', w: ['Les ménages', 'Les entreprises', 'Les banques'] },
          ],
        },
      ],
      quiz: [
        { id: 'e1q1', q: 'Sur quel problème de base repose l’économie ?', a: 'La rareté des ressources', w: ['L’abondance de tout', 'La météo', 'La politique étrangère'] },
        { id: 'e1q2', q: 'Que fait la demande quand le prix augmente ?', a: 'Elle baisse en général', w: ['Elle augmente toujours', 'Elle ne bouge jamais', 'Elle disparaît'] },
        { id: 'e1q3', q: 'Qu’est-ce que le prix d’équilibre ?', a: 'Le prix où l’offre égale la demande', w: ['Le prix fixé par l’État', 'Le prix le plus bas possible', 'Le prix moyen sur 10 ans'] },
        { id: 'e1q4', q: 'Qui a parlé de la « main invisible » ?', a: 'Adam Smith', w: ['Karl Marx', 'John Maynard Keynes', 'Napoléon'] },
        { id: 'e1q5', q: 'La macroéconomie étudie…', a: 'l’économie d’un pays dans son ensemble', w: ['le budget d’une famille', 'une seule entreprise', 'les petites pièces de monnaie'] },
        { id: 'e1q6', q: 'Que font les banques dans le circuit économique ?', a: 'Elles collectent l’épargne et prêtent', w: ['Elles votent les lois', 'Elles produisent des voitures', 'Elles fixent les salaires de tous'] },
        { id: 'e1q7', q: 'Le budget d’un ménage relève de…', a: 'la microéconomie', w: ['la macroéconomie', 'la géopolitique', 'la météorologie'] },
        { id: 'e1q8', ...TF('Plus le prix monte, plus les vendeurs veulent vendre.', true) },
      ],
    },

    // ------------------------------------------------------------------ E2
    {
      id: 'e2', emoji: '📈', title: 'Le PIB et la croissance',
      summary: 'Mesurer la richesse d’un pays, la croissance, la récession, et les limites du PIB.',
      lessons: [
        {
          id: 'e2l1', title: 'Le PIB',
          cards: [
            { t: 'text', h: 'Produit intérieur brut', b: '<p>Le <b>PIB</b> est la valeur de tout ce qui est <b>produit</b> dans un pays pendant une année (biens et services), sans compter deux fois ce qui sert à produire autre chose.</p><p>On compare souvent le <b>PIB par habitant</b> pour savoir si un pays est riche, car un grand pays a forcément un gros PIB.</p>' },
            { t: 'check', q: 'Pourquoi comparer le PIB par habitant plutôt que le PIB total ?', a: 'Parce qu’un pays très peuplé a forcément un gros PIB', w: ['Parce que c’est plus facile à calculer', 'Parce que le PIB total n’existe pas', 'Pour payer moins d’impôts'] },
          ],
        },
        {
          id: 'e2l2', title: 'Croissance et récession',
          cards: [
            { t: 'text', h: 'Quand l’économie avance ou recule', b: '<ul><li>La <b>croissance</b> est l’augmentation du PIB d’une année à l’autre, en général hors inflation (« en volume »).</li><li>On parle souvent de <b>récession</b> quand le PIB baisse pendant <b>deux trimestres de suite</b>.</li><li>Une crise longue et profonde est une <b>dépression</b>, comme dans les années 1930.</li></ul>' },
            { t: 'check', q: 'Quelle est la définition courante d’une récession ?', a: 'Deux trimestres de suite de baisse du PIB', w: ['Une hausse des prix', 'Un jour de bourse en baisse', 'Un budget en déficit'] },
          ],
        },
        {
          id: 'e2l3', title: 'Les limites du PIB',
          cards: [
            { t: 'text', h: 'Ce que le PIB ne voit pas', b: '<ul><li>Le travail <b>non payé</b> (s’occuper de ses enfants, bénévolat).</li><li>Les <b>inégalités</b> : un PIB élevé peut cacher une grande pauvreté.</li><li>La <b>pollution</b> et l’épuisement des ressources. Réparer après une catastrophe fait même <b>monter</b> le PIB !</li></ul><p>D’où d’autres indicateurs, comme l’<b>IDH</b> (indice de développement humain), créé par l’ONU en 1990, qui combine revenu, santé (espérance de vie) et éducation.</p>' },
            { t: 'check', q: 'Que mesure l’IDH en plus du revenu ?', a: 'La santé et l’éducation', w: ['Le nombre de voitures', 'La météo', 'Le cours de la bourse'] },
          ],
        },
      ],
      quiz: [
        { id: 'e2q1', q: 'Que signifie PIB ?', a: 'Produit intérieur brut', w: ['Prix indexé de base', 'Profit international bancaire', 'Plan d’investissement belge'] },
        { id: 'e2q2', q: 'Que mesure le PIB ?', a: 'La valeur de ce qui est produit dans un pays en un an', w: ['L’argent qui dort dans les banques', 'Le nombre d’habitants', 'La dette de l’État'] },
        { id: 'e2q3', q: 'Qu’est-ce que la croissance économique ?', a: 'L’augmentation du PIB', w: ['La hausse de la population', 'La hausse des impôts', 'La baisse du chômage'] },
        { id: 'e2q4', q: 'Quelle crise est l’exemple type d’une dépression ?', a: 'La crise des années 1930', w: ['La crise du Covid de 2020', 'Le Brexit', 'L’inflation de 2022'] },
        { id: 'e2q5', q: 'Pourquoi le PIB est-il un indicateur imparfait ?', a: 'Il ignore le travail non payé, les inégalités et la pollution', w: ['Il est calculé par le Roi', 'Il change chaque jour', 'Il ne compte que l’agriculture'] },
        { id: 'e2q6', q: 'Qui a créé l’IDH ?', a: 'L’ONU (le PNUD), en 1990', w: ['La BCE', 'Le FMI en 1945', 'La Banque nationale de Belgique'] },
        { id: 'e2q7', q: 'Que signifie une croissance calculée « en volume » ?', a: 'Hors effet de la hausse des prix', w: ['En tonnes de marchandises', 'En nombre de travailleurs', 'En litres de pétrole'] },
        { id: 'e2q8', ...TF('Les réparations après une catastrophe peuvent faire monter le PIB.', true) },
      ],
    },

    // ------------------------------------------------------------------ E3
    {
      id: 'e3', emoji: '🏦', title: 'La monnaie et les banques',
      summary: 'À quoi sert la monnaie, comment les banques la créent, et le rôle de la BCE.',
      lessons: [
        {
          id: 'e3l1', title: 'La monnaie',
          cards: [
            { t: 'text', h: 'Trois fonctions', b: '<ol><li><b>Intermédiaire des échanges</b> : plus besoin de troquer.</li><li><b>Unité de compte</b> : on peut comparer la valeur de tout.</li><li><b>Réserve de valeur</b> : on peut épargner pour plus tard.</li></ol><p>Aujourd’hui, plus de 90 % de la monnaie n’est pas en billets mais en <b>monnaie scripturale</b> : des chiffres sur des comptes bancaires.</p>' },
            { t: 'check', q: 'Laquelle n’est PAS une fonction de la monnaie ?', a: 'Produire des biens', w: ['Faciliter les échanges', 'Mesurer la valeur', 'Épargner'] },
          ],
        },
        {
          id: 'e3l2', title: 'Les banques créent de l’argent',
          cards: [
            { t: 'text', h: '« Les crédits font les dépôts »', b: '<p>Quand une banque t’accorde un <b>prêt</b>, elle ne prend pas l’argent dans un coffre : elle <b>crée</b> de la monnaie en inscrivant la somme sur ton compte. Quand tu rembourses, cette monnaie disparaît.</p><p>Ce pouvoir est encadré par la <b>banque centrale</b> et par des règles de prudence (les banques doivent garder des fonds propres).</p>' },
            { t: 'check', q: 'Que fait une banque quand elle accorde un prêt ?', a: 'Elle crée de la monnaie sur le compte de l’emprunteur', w: ['Elle imprime des billets', 'Elle prend l’argent d’un autre client', 'Elle demande l’accord du Roi'] },
          ],
        },
        {
          id: 'e3l3', title: 'La BCE et l’euro',
          cards: [
            { t: 'text', h: 'La Banque centrale européenne', b: '<ul><li>Créée en <b>1998</b>, son siège est à <b>Francfort</b>. Elle est présidée par <b>Christine Lagarde</b> depuis 2019.</li><li>Sa mission principale : garder une inflation proche de <b>2 %</b> à moyen terme.</li><li>Son outil principal : les <b>taux directeurs</b>. Quand elle les monte, le crédit coûte plus cher, on emprunte et on dépense moins, et l’inflation ralentit.</li></ul><p>Pour casser l’inflation, elle a monté son taux de dépôt de −0,5 % à 4 % entre 2022 et 2023, puis l’a ramené à 2 % en 2025.</p>' },
            { t: 'text', h: 'L’euro', b: '<p>L’euro existe sur les comptes depuis <b>1999</b>, en billets et pièces depuis <b>2002</b>. Avec l’arrivée de la <b>Bulgarie</b> le 1er janvier 2026, la zone euro compte <b>21 pays</b>. Les pièces ont une face commune et une face nationale : en Belgique, le roi.</p>' },
            { t: 'check', q: 'Que fait la BCE pour freiner l’inflation ?', a: 'Elle monte ses taux directeurs', w: ['Elle imprime plus de billets', 'Elle baisse les impôts', 'Elle ferme les banques'] },
          ],
        },
      ],
      quiz: [
        { id: 'e3q1', q: 'Qu’est-ce que la monnaie scripturale ?', a: 'L’argent inscrit sur les comptes bancaires', w: ['Les pièces de monnaie', 'Les billets uniquement', 'Les cryptomonnaies'] },
        { id: 'e3q2', q: 'Où se trouve le siège de la BCE ?', a: 'À Francfort', w: ['À Bruxelles', 'À Paris', 'À Luxembourg'] },
        { id: 'e3q3', q: 'Quel objectif d’inflation vise la BCE ?', a: 'Environ 2 % à moyen terme', w: ['0 % exactement', '10 %', 'Aucun objectif'] },
        { id: 'e3q4', q: 'Qui préside la BCE depuis 2019 ?', a: 'Christine Lagarde', w: ['Mario Draghi', 'Ursula von der Leyen', 'Jean-Claude Trichet'] },
        { id: 'e3q5', q: 'Depuis quand les billets en euros circulent-ils ?', a: '2002', w: ['1992', '1999', '2008'] },
        { id: 'e3q6', q: 'Quand une banque centrale monte ses taux, le crédit devient…', a: 'plus cher', w: ['moins cher', 'gratuit', 'interdit'] },
        { id: 'e3q7', q: 'Quel pays a rejoint la zone euro le 1er janvier 2026 ?', a: 'La Bulgarie', w: ['La Pologne', 'La Suède', 'La Hongrie'] },
        { id: 'e3q8', ...TF('Quand un prêt est remboursé, la monnaie créée disparaît.', true) },
      ],
    },

    // ------------------------------------------------------------------ E4
    {
      id: 'e4', emoji: '🔥', title: 'L’inflation',
      summary: 'Pourquoi les prix montent, qui y perd, et l’indexation automatique belge.',
      lessons: [
        {
          id: 'e4l1', title: 'C’est quoi, l’inflation ?',
          cards: [
            { t: 'text', h: 'La hausse générale des prix', b: '<p>L’<b>inflation</b> est la hausse <b>générale et durable</b> des prix. Avec la même somme, on achète moins : le <b>pouvoir d’achat</b> de la monnaie baisse.</p><p>On la mesure avec l’<b>indice des prix à la consommation</b> (IPC), calculé à partir d’un « panier » de biens et services typiques. En Belgique, c’est <b>Statbel</b> qui le calcule.</p><p>Le contraire, une baisse générale des prix, est la <b>déflation</b>. Elle est dangereuse aussi : on reporte ses achats, et l’économie ralentit.</p>' },
            { t: 'check', q: 'Avec une inflation de 10 %, 100 € achètent l’année suivante…', a: 'environ ce que valaient 91 € l’année d’avant', w: ['exactement la même chose', 'plus de choses', 'ce que valaient 110 €'], x: '100 / 1,10 ≈ 91 € de pouvoir d’achat d’avant.' },
          ],
        },
        {
          id: 'e4l2', title: 'D’où vient l’inflation ?',
          cards: [
            { t: 'text', h: 'Trois grandes causes', b: '<ul><li><b>Par la demande</b> : tout le monde veut acheter plus que ce qui est produit.</li><li><b>Par les coûts</b> : l’énergie ou les matières premières flambent, et les entreprises répercutent la hausse. C’est le cas de 2022, avec la guerre en Ukraine et le prix du gaz.</li><li><b>Par la monnaie</b> : trop de monnaie créée par rapport à la production.</li></ul>' },
            { t: 'fact', b: '<p>En Belgique, l’inflation a dépassé <b>12 %</b> en octobre 2022, un niveau jamais vu depuis les années 1970.</p>' },
            { t: 'check', q: 'Quelle a été la principale cause de l’inflation de 2022 en Europe ?', a: 'La flambée de l’énergie', w: ['La baisse des salaires', 'Trop de vacances', 'La fin de l’euro'] },
          ],
        },
        {
          id: 'e4l3', title: 'L’indexation automatique belge',
          cards: [
            { t: 'text', h: 'Une spécialité belge', b: '<p>En Belgique, les salaires et les allocations sont <b>indexés automatiquement</b> : ils suivent les prix. Seuls la Belgique et le Luxembourg appliquent ce système à presque tous les salaires en Europe.</p><p>On utilise l’<b>indice santé</b> : l’IPC sans le tabac, l’alcool et les carburants (essence, diesel).</p>' },
            { t: 'text', h: 'Avantages et inconvénients', b: '<ul><li>✅ Elle <b>protège le pouvoir d’achat</b> des travailleurs et des allocataires.</li><li>⚠️ Elle augmente le <b>coût du travail</b> pour les entreprises, qui peuvent perdre en compétitivité face aux pays voisins.</li></ul>' },
            { t: 'check', q: 'Qu’exclut l’indice santé ?', a: 'Le tabac, l’alcool et les carburants', w: ['La nourriture', 'Le loyer', 'Les médicaments'] },
          ],
        },
      ],
      quiz: [
        { id: 'e4q1', q: 'Qu’est-ce que l’inflation ?', a: 'Une hausse générale et durable des prix', w: ['Une hausse des salaires', 'Une baisse du chômage', 'Une hausse de la bourse'] },
        { id: 'e4q2', q: 'Qui calcule l’indice des prix en Belgique ?', a: 'Statbel', w: ['La BCE', 'Le Roi', 'Les syndicats'] },
        { id: 'e4q3', q: 'Comment appelle-t-on une baisse générale des prix ?', a: 'La déflation', w: ['La récession', 'La stagnation', 'La dévaluation'] },
        { id: 'e4q4', q: 'Quel niveau l’inflation belge a-t-elle dépassé en octobre 2022 ?', a: '12 %', w: ['2 %', '5 %', '50 %'] },
        { id: 'e4q5', q: 'Quel est l’effet principal de l’indexation automatique ?', a: 'Les salaires suivent la hausse des prix', w: ['Les prix baissent', 'Les impôts disparaissent', 'Le chômage augmente forcément'] },
        { id: 'e4q6', q: 'Quel est le défaut reproché à l’indexation automatique ?', a: 'Elle augmente le coût du travail', w: ['Elle fait baisser les salaires', 'Elle supprime les pensions', 'Elle bloque les prix'] },
        { id: 'e4q7', q: 'Une inflation causée par la flambée du pétrole est une inflation…', a: 'par les coûts', w: ['par la demande', 'par la monnaie', 'par la déflation'] },
        { id: 'e4q8', ...TF('La Belgique et le Luxembourg sont presque les seuls en Europe à indexer automatiquement les salaires.', true) },
      ],
    },

    // ------------------------------------------------------------------ E5
    {
      id: 'e5', emoji: '🧾', title: 'Budget, impôts et dette',
      summary: 'D’où vient l’argent de l’État, où il va, et la différence entre déficit et dette.',
      lessons: [
        {
          id: 'e5l1', title: 'Les recettes de l’État',
          cards: [
            { t: 'text', h: 'Les impôts', b: '<ul><li><b>Impôts directs</b> : sur les revenus des personnes (IPP), sur les bénéfices des sociétés.</li><li><b>Impôts indirects</b> : surtout la <b>TVA</b>, payée sur ce qu’on achète. En Belgique, le taux normal est de <b>21 %</b>, avec des taux réduits de 12 % et 6 % (par exemple pour l’alimentation).</li><li><b>Cotisations sociales</b> : prélevées sur les salaires pour financer la sécurité sociale.</li></ul>' },
            { t: 'fact', b: '<p>La Belgique fait partie des pays où la <b>fiscalité sur le travail</b> est la plus lourde du monde développé.</p>' },
            { t: 'check', q: 'Quel est le taux normal de TVA en Belgique ?', a: '21 %', w: ['6 %', '15 %', '25 %'] },
          ],
        },
        {
          id: 'e5l2', title: 'Déficit et dette',
          cards: [
            { t: 'text', h: 'Ne pas confondre', b: '<ul><li>Le <b>déficit</b> : sur une année, l’État dépense plus qu’il ne reçoit.</li><li>La <b>dette</b> : la somme de tous les déficits passés qui n’ont pas été remboursés.</li></ul><p>Image simple : le déficit, c’est le robinet qui coule cette année ; la dette, c’est la baignoire qui se remplit depuis des années.</p>' },
            { t: 'text', h: 'Les règles européennes', b: '<p>Les pays de l’UE doivent viser un déficit sous <b>3 % du PIB</b> et une dette sous <b>60 % du PIB</b>.</p><p>La Belgique a une dette d’environ <b>105 % de son PIB</b> et un déficit d’environ 4,5 %. L’UE a ouvert contre elle une <b>procédure de déficit excessif</b> en 2024.</p>' },
            { t: 'check', q: 'Quelle est la différence entre déficit et dette ?', a: 'Le déficit est annuel, la dette est l’accumulation des déficits', w: ['C’est la même chose', 'La dette est annuelle, le déficit est cumulé', 'Le déficit concerne les ménages, la dette l’État'] },
          ],
        },
        {
          id: 'e5l3', title: 'Relancer ou économiser ?',
          cards: [
            { t: 'text', h: 'Le grand débat', b: '<ul><li><b>Keynes</b> (1936) : en période de crise, l’État doit <b>dépenser plus</b> pour relancer l’activité, quitte à s’endetter.</li><li>Les partisans de la <b>rigueur</b> : une dette trop élevée coûte cher en intérêts et limite les marges de manœuvre futures. Il faut réduire les dépenses.</li></ul><p>En pratique, la plupart des gouvernements alternent : relance pendant les crises (2008, Covid), économies ensuite.</p>' },
            { t: 'check', q: 'Que conseille Keynes en période de crise ?', a: 'Que l’État dépense plus pour relancer l’économie', w: ['Que l’État ne fasse rien', 'Qu’on supprime la monnaie', 'Qu’on ferme les frontières'] },
          ],
        },
      ],
      quiz: [
        { id: 'e5q1', q: 'La TVA est un impôt…', a: 'indirect, payé sur la consommation', w: ['direct, sur le salaire', 'sur les bénéfices des sociétés', 'sur l’héritage'] },
        { id: 'e5q2', q: 'Quels sont les taux réduits de TVA en Belgique ?', a: '6 % et 12 %', w: ['5 % et 10 %', '2 % et 8 %', 'Il n’y en a pas'] },
        { id: 'e5q3', q: 'À quoi servent les cotisations sociales ?', a: 'À financer la sécurité sociale', w: ['À payer l’armée', 'À construire les routes', 'À payer la BCE'] },
        { id: 'e5q4', q: 'Quel déficit maximal visent les règles européennes ?', a: '3 % du PIB', w: ['0 %', '10 % du PIB', '60 % du PIB'] },
        { id: 'e5q5', q: 'Quelle dette maximale visent les règles européennes ?', a: '60 % du PIB', w: ['3 % du PIB', '100 % du PIB', '200 % du PIB'] },
        { id: 'e5q6', q: 'Quelle est la dette publique belge, environ ?', a: '105 % du PIB', w: ['20 % du PIB', '60 % du PIB', '250 % du PIB'] },
        { id: 'e5q7', q: 'Quel économiste a défendu la relance par la dépense publique ?', a: 'John Maynard Keynes', w: ['Adam Smith', 'David Ricardo', 'Milton Friedman'] },
        { id: 'e5q8', ...TF('L’UE a ouvert une procédure de déficit excessif contre la Belgique en 2024.', true) },
      ],
    },

    // ------------------------------------------------------------------ E6
    {
      id: 'e6', emoji: '👷', title: 'Le travail et le chômage',
      summary: 'Comment on mesure le chômage, ses causes, et la situation belge.',
      lessons: [
        {
          id: 'e6l1', title: 'Mesurer le chômage',
          cards: [
            { t: 'text', h: 'Deux indicateurs', b: '<ul><li>Le <b>taux de chômage</b> : la part des personnes qui cherchent un emploi parmi celles qui travaillent ou cherchent. En Belgique, il tourne autour de <b>6 %</b>, avec de fortes différences : plus bas en Flandre, plus haut en Wallonie et surtout à Bruxelles.</li><li>Le <b>taux d’emploi</b> : la part des 20-64 ans qui ont un emploi. En Belgique, il est d’environ <b>72 %</b>, et l’objectif est d’atteindre 80 % en 2030.</li></ul>' },
            { t: 'check', q: 'Dans quelle région belge le chômage est-il le plus bas ?', a: 'En Flandre', w: ['À Bruxelles', 'En Wallonie', 'Il est identique partout'] },
          ],
        },
        {
          id: 'e6l2', title: 'Les causes du chômage',
          cards: [
            { t: 'text', h: 'Trois types de chômage', b: '<ul><li><b>Frictionnel</b> : le temps de passer d’un emploi à un autre. Il est normal.</li><li><b>Conjoncturel</b> : il vient d’une crise. Les entreprises produisent moins et embauchent moins.</li><li><b>Structurel</b> : les compétences ne correspondent pas aux emplois disponibles, ou le travail coûte trop cher. Il dure longtemps.</li></ul><p>La Belgique a beaucoup de <b>métiers en pénurie</b> (techniciens, infirmiers, informaticiens…) malgré son chômage : c’est le signe d’un chômage structurel.</p>' },
            { t: 'check', q: 'Des emplois vacants et des chômeurs en même temps, c’est le signe d’un chômage…', a: 'structurel', w: ['frictionnel', 'conjoncturel', 'inexistant'] },
          ],
        },
        {
          id: 'e6l3', title: 'Les réformes en Belgique',
          cards: [
            { t: 'text', h: 'Ce qui change', b: '<p>La Belgique était l’un des rares pays où les allocations de chômage n’étaient <b>pas limitées dans le temps</b>. Le gouvernement De Wever (2025) les limite désormais, en général à <b>2 ans maximum</b>. La réforme s’applique progressivement à partir de 2026.</p><p>Objectif affiché : pousser vers l’emploi et atteindre un taux d’emploi de 80 %. Les critiques craignent un report des personnes vers les CPAS des communes.</p>' },
            { t: 'check', q: 'Que change la réforme du chômage de 2025-2026 en Belgique ?', a: 'Les allocations sont limitées dans le temps', w: ['Le chômage est supprimé', 'Les allocations doublent', 'Seuls les jeunes y ont droit'] },
          ],
        },
      ],
      quiz: [
        { id: 'e6q1', q: 'Quel est le taux de chômage belge, environ ?', a: '6 %', w: ['1 %', '15 %', '25 %'] },
        { id: 'e6q2', q: 'Quel taux d’emploi la Belgique vise-t-elle pour 2030 ?', a: '80 %', w: ['50 %', '60 %', '100 %'] },
        { id: 'e6q3', q: 'Le temps de passer d’un emploi à un autre crée un chômage…', a: 'frictionnel', w: ['structurel', 'conjoncturel', 'saisonnier'] },
        { id: 'e6q4', q: 'Un chômage dû à une crise économique est…', a: 'conjoncturel', w: ['frictionnel', 'structurel', 'volontaire'] },
        { id: 'e6q5', q: 'Où le chômage est-il le plus élevé en Belgique ?', a: 'À Bruxelles', w: ['En Flandre', 'En Communauté germanophone', 'Il est partout égal'] },
        { id: 'e6q6', q: 'Que mesure le taux d’emploi ?', a: 'La part des 20-64 ans qui ont un emploi', w: ['Le nombre d’entreprises', 'La part des chômeurs', 'Le salaire moyen'] },
        { id: 'e6q7', q: 'Que craignent les critiques de la limitation du chômage ?', a: 'Un report des personnes vers les CPAS', w: ['Une hausse de la TVA', 'Une baisse des pensions', 'La fin de l’euro'] },
        { id: 'e6q8', ...TF('La Belgique manque de travailleurs dans certains métiers malgré le chômage.', true) },
      ],
    },

    // ------------------------------------------------------------------ E7
    {
      id: 'e7', emoji: '🛡️', title: 'La sécurité sociale belge',
      summary: 'Ses branches, son financement et le défi du vieillissement.',
      lessons: [
        {
          id: 'e7l1', title: 'Un filet de sécurité',
          cards: [
            { t: 'text', h: 'Depuis 1944', b: '<p>La sécurité sociale belge moderne est née d’un <b>pacte social</b> conclu à la fin de la Seconde Guerre mondiale (<b>1944</b>) entre patrons, syndicats et État.</p><p>Ses grandes branches :</p><ul><li><b>Pensions</b>.</li><li><b>Chômage</b>.</li><li><b>Soins de santé</b> et indemnités en cas de maladie, gérés via l’<b>INAMI</b> et les mutualités.</li><li><b>Accidents du travail</b> et <b>maladies professionnelles</b>.</li><li><b>Allocations familiales</b>, gérées par les Communautés depuis la 6e réforme de l’État.</li></ul>' },
            { t: 'check', q: 'Par quoi passe le remboursement de tes soins de santé ?', a: 'Les mutualités et l’INAMI', w: ['La commune', 'La BCE', 'Le Sénat'] },
          ],
        },
        {
          id: 'e7l2', title: 'Le financement',
          cards: [
            { t: 'text', h: 'Qui paie ?', b: '<p>Surtout les <b>cotisations sociales</b>, payées par les travailleurs et les employeurs sur les salaires, complétées par des impôts (une partie de la TVA, notamment).</p><p>C’est un système de <b>répartition</b> : les cotisations des travailleurs d’aujourd’hui paient les pensions d’aujourd’hui. Ce n’est pas une épargne personnelle.</p>' },
            { t: 'check', q: 'Qu’est-ce qu’un système de pension par « répartition » ?', a: 'Les actifs d’aujourd’hui paient les pensions d’aujourd’hui', w: ['Chacun épargne pour sa propre pension', 'L’État imprime de l’argent pour les pensions', 'Les pensions sont tirées au sort'] },
          ],
        },
        {
          id: 'e7l3', title: 'Le défi du vieillissement',
          cards: [
            { t: 'text', h: 'De moins en moins d’actifs par retraité', b: '<p>Les baby-boomers partent à la retraite et l’espérance de vie augmente : il y a de moins en moins de travailleurs pour financer chaque pension.</p><p>Réponse belge : l’<b>âge légal de la pension</b> passe de 65 ans à <b>66 ans en 2025</b>, puis à <b>67 ans en 2030</b>. Le gouvernement De Wever a aussi décidé d’un système de bonus-malus selon la durée de la carrière.</p>' },
            { t: 'check', q: 'Quel sera l’âge légal de la pension en Belgique en 2030 ?', a: '67 ans', w: ['60 ans', '65 ans', '70 ans'] },
          ],
        },
      ],
      quiz: [
        { id: 'e7q1', q: 'De quand date le pacte social à l’origine de la sécurité sociale belge ?', a: '1944', w: ['1831', '1918', '1993'] },
        { id: 'e7q2', q: 'Qui gère les allocations familiales depuis la 6e réforme de l’État ?', a: 'Les Communautés', w: ['L’État fédéral', 'Les communes', 'L’Union européenne'] },
        { id: 'e7q3', q: 'Comment la sécurité sociale est-elle surtout financée ?', a: 'Par les cotisations sociales sur les salaires', w: ['Par la bourse', 'Par les amendes', 'Par la vente de pétrole'] },
        { id: 'e7q4', q: 'Quel est l’âge légal de la pension en Belgique depuis 2025 ?', a: '66 ans', w: ['60 ans', '65 ans', '67 ans'] },
        { id: 'e7q5', q: 'Pourquoi le vieillissement pose-t-il problème ?', a: 'Il y a moins d’actifs pour financer chaque pension', w: ['Les personnes âgées paient trop d’impôts', 'Il n’y a plus de mutualités', 'L’euro disparaît'] },
        { id: 'e7q6', q: 'Quel organisme fédéral gère l’assurance maladie ?', a: 'L’INAMI', w: ['Le Forem', 'Statbel', 'La SNCB'] },
        { id: 'e7q7', q: 'Laquelle de ces branches fait partie de la sécurité sociale ?', a: 'Les accidents du travail', w: ['L’enseignement', 'La défense', 'Les routes'] },
        { id: 'e7q8', ...TF('Dans un système par répartition, chacun cotise uniquement pour sa propre pension.', false, 'Les cotisations des actifs paient les pensions actuelles.') },
      ],
    },

    // ------------------------------------------------------------------ E8
    {
      id: 'e8', emoji: '🚢', title: 'Le commerce international',
      summary: 'Pourquoi les pays échangent, mondialisation, OMC et guerres commerciales.',
      lessons: [
        {
          id: 'e8l1', title: 'Pourquoi échanger ?',
          cards: [
            { t: 'text', h: 'Les avantages comparatifs', b: '<p>En 1817, <b>David Ricardo</b> montre que deux pays ont intérêt à échanger, même si l’un est meilleur que l’autre en tout. Chacun se <b>spécialise</b> dans ce qu’il fait <b>relativement</b> le mieux.</p><p>Son exemple : le Portugal produit du vin, l’Angleterre du drap, et les deux y gagnent en échangeant.</p>' },
            { t: 'check', q: 'Qui a formulé la théorie des avantages comparatifs ?', a: 'David Ricardo', w: ['Adam Smith', 'Karl Marx', 'Keynes'] },
          ],
        },
        {
          id: 'e8l2', title: 'Mondialisation et OMC',
          cards: [
            { t: 'text', h: 'Un monde connecté', b: '<p>Avec les conteneurs, Internet et la baisse des droits de douane, les chaînes de production s’étalent sur toute la planète : un smartphone est conçu aux États-Unis, assemblé en Chine, avec des composants de dizaines de pays.</p><p>L’<b>OMC</b> (Organisation mondiale du commerce), créée en <b>1995</b> à Genève (après le GATT de 1947), fixe les règles du commerce mondial.</p>' },
            { t: 'fact', b: '<p>La Belgique est l’une des économies les plus <b>ouvertes</b> du monde : ses exportations représentent plus de 80 % de son PIB. Le port d’<b>Anvers-Bruges</b> est le deuxième port d’Europe, après Rotterdam.</p>' },
            { t: 'check', q: 'En quelle année l’OMC a-t-elle été créée ?', a: '1995', w: ['1945', '1957', '2001'] },
          ],
        },
        {
          id: 'e8l3', title: 'Le retour du protectionnisme',
          cards: [
            { t: 'text', h: 'Droits de douane et guerres commerciales', b: '<p>Le <b>protectionnisme</b> consiste à protéger ses entreprises de la concurrence étrangère, surtout avec des <b>droits de douane</b> (une taxe sur les importations).</p><ul><li>Depuis 2018, les États-Unis et la Chine se livrent une <b>guerre commerciale</b>.</li><li>En <b>2025</b>, les États-Unis ont fortement relevé leurs droits de douane sur la plupart de leurs partenaires, y compris l’Union européenne.</li></ul><p>Effets : des prix plus élevés pour les consommateurs, des représailles, et des entreprises qui réorganisent leurs chaînes d’approvisionnement.</p>' },
            { t: 'check', q: 'Qu’est-ce qu’un droit de douane ?', a: 'Une taxe sur les produits importés', w: ['Un permis de conduire', 'Un salaire minimum', 'Une subvention à l’exportation'] },
          ],
        },
      ],
      quiz: [
        { id: 'e8q1', q: 'Selon Ricardo, chaque pays devrait se spécialiser dans…', a: 'ce qu’il fait relativement le mieux', w: ['tout ce qu’il peut produire', 'l’agriculture uniquement', 'la finance'] },
        { id: 'e8q2', q: 'Où siège l’OMC ?', a: 'À Genève', w: ['À New York', 'À Bruxelles', 'À Pékin'] },
        { id: 'e8q3', q: 'Quel accord a précédé l’OMC ?', a: 'Le GATT (1947)', w: ['Le traité de Rome', 'Les accords de Bretton Woods', 'L’accord de Paris'] },
        { id: 'e8q4', q: 'Quel est le deuxième port d’Europe ?', a: 'Anvers-Bruges', w: ['Marseille', 'Hambourg', 'Le Havre'] },
        { id: 'e8q5', q: 'Qu’est-ce que le protectionnisme ?', a: 'Protéger ses entreprises de la concurrence étrangère', w: ['Ouvrir totalement ses frontières', 'Protéger l’environnement', 'Une assurance pour les entreprises'] },
        { id: 'e8q6', q: 'Depuis quand les États-Unis et la Chine se livrent-ils une guerre commerciale ?', a: '2018', w: ['1945', '1995', '2024'] },
        { id: 'e8q7', q: 'Que représentent les exportations dans le PIB belge ?', a: 'Plus de 80 %', w: ['Environ 5 %', 'Environ 20 %', 'Rien, la Belgique n’exporte pas'] },
        { id: 'e8q8', ...TF('Les droits de douane font souvent monter les prix pour les consommateurs.', true) },
      ],
    },

    // ------------------------------------------------------------------ E9
    {
      id: 'e9', emoji: '📊', title: 'Épargne, bourse et placements',
      summary: 'Actions, obligations, intérêts composés et risques. Pour comprendre, pas un conseil.',
      lessons: [
        {
          id: 'e9l1', title: 'Actions et obligations',
          cards: [
            { t: 'key', b: '<p>Ce module explique comment fonctionnent les placements. Ce n’est <b>pas un conseil d’investissement</b> : pour tes propres choix, renseigne-toi auprès d’un professionnel agréé.</p>' },
            { t: 'text', h: 'Deux grandes familles', b: '<ul><li>Une <b>action</b> est un petit morceau d’une entreprise. Tu peux recevoir une part des bénéfices (le <b>dividende</b>) et profiter de la hausse du cours, ou subir sa baisse.</li><li>Une <b>obligation</b> est un prêt à une entreprise ou à un État, qui te verse des <b>intérêts</b>. C’est généralement moins risqué qu’une action, mais aussi moins rémunérateur.</li></ul><p>La bourse belge est <b>Euronext Bruxelles</b>. Son indice principal, le <b>BEL 20</b>, suit les 20 plus grandes entreprises cotées.</p>' },
            { t: 'check', q: 'Qu’est-ce qu’une obligation ?', a: 'Un prêt à une entreprise ou à un État', w: ['Un morceau d’entreprise', 'Une assurance', 'Une cryptomonnaie'] },
          ],
        },
        {
          id: 'e9l2', title: 'Risque, rendement et intérêts composés',
          cards: [
            { t: 'text', h: 'Les règles d’or', b: '<ul><li><b>Pas de rendement sans risque</b> : un placement qui promet beaucoup, sans risque, est presque toujours une arnaque.</li><li><b>Diversifier</b> : ne pas mettre tous ses œufs dans le même panier. Les fonds indiciels (ETF) achètent d’un coup des centaines d’entreprises.</li><li><b>Les intérêts composés</b> : les intérêts produisent à leur tour des intérêts. 1 000 € placés à 5 % par an deviennent environ 1 630 € en 10 ans et 2 650 € en 20 ans.</li></ul>' },
            { t: 'fact', b: '<p>Les <b>cryptomonnaies</b> comme le bitcoin sont très <b>volatiles</b> : leur valeur peut perdre plus de la moitié en quelques mois.</p>' },
            { t: 'check', q: 'Un placement promet 20 % par an sans aucun risque. C’est probablement…', a: 'Une arnaque', w: ['Une excellente affaire', 'Un livret d’épargne', 'Une obligation d’État'] },
          ],
        },
        {
          id: 'e9l3', title: 'L’épargne des Belges',
          cards: [
            { t: 'text', h: 'Des champions de l’épargne', b: '<p>Les Belges épargnent beaucoup, notamment sur des <b>livrets d’épargne réglementés</b>, longtemps peu rémunérés.</p><p>En septembre 2023, l’État belge a émis un <b>bon d’État</b> à un an qui a attiré près de <b>22 milliards d’euros</b>, un record, et poussé les banques à mieux rémunérer l’épargne.</p>' },
            { t: 'text', h: 'L’ennemi discret : l’inflation', b: '<p>Si ton épargne rapporte 1 % et que l’inflation est de 3 %, tu <b>perds</b> environ 2 % de pouvoir d’achat par an. C’est la différence entre le taux <b>nominal</b> et le taux <b>réel</b>.</p>' },
            { t: 'check', q: 'Taux d’intérêt de 1 % et inflation de 3 % : ton taux réel est d’environ…', a: '−2 %', w: ['+4 %', '+1 %', '+3 %'] },
          ],
        },
      ],
      quiz: [
        { id: 'e9q1', q: 'Comment s’appelle la part des bénéfices versée aux actionnaires ?', a: 'Le dividende', w: ['L’intérêt', 'La TVA', 'La cotisation'] },
        { id: 'e9q2', q: 'Quel est l’indice principal de la bourse de Bruxelles ?', a: 'Le BEL 20', w: ['Le CAC 40', 'Le DAX', 'Le Dow Jones'] },
        { id: 'e9q3', q: 'Que signifie diversifier ses placements ?', a: 'Répartir son argent sur de nombreux placements', w: ['Tout mettre sur une seule action', 'Garder tout en liquide', 'Changer de banque chaque mois'] },
        { id: 'e9q4', q: 'Qu’est-ce qu’un ETF ?', a: 'Un fonds qui suit un indice et contient beaucoup d’entreprises', w: ['Une seule action', 'Un compte courant', 'Un impôt européen'] },
        { id: 'e9q5', q: 'Que sont les intérêts composés ?', a: 'Des intérêts qui produisent à leur tour des intérêts', w: ['Des intérêts payés deux fois par an', 'Une taxe sur l’épargne', 'Des frais bancaires'] },
        { id: 'e9q6', q: 'Combien le bon d’État belge de septembre 2023 a-t-il attiré ?', a: 'Près de 22 milliards d’euros', w: ['200 millions d’euros', '2 milliards d’euros', '200 milliards d’euros'] },
        { id: 'e9q7', q: 'Qu’est-ce que le taux d’intérêt réel ?', a: 'Le taux d’intérêt moins l’inflation', w: ['Le taux affiché par la banque', 'Le taux de la BCE', 'Le taux de TVA'] },
        { id: 'e9q8', ...TF('En général, une action est plus risquée qu’une obligation d’État.', true) },
      ],
    },

    // ------------------------------------------------------------------ E10
    {
      id: 'e10', emoji: '💥', title: 'Les grandes crises',
      summary: 'De 1929 au Covid : ce que les crises nous ont appris, Fortis et Dexia compris.',
      lessons: [
        {
          id: 'e10l1', title: '1929 et les chocs pétroliers',
          cards: [
            { t: 'text', h: 'Les crises du XXe siècle', b: '<ul><li><b>1929</b> : le krach de Wall Street (le « jeudi noir », 24 octobre) déclenche la <b>Grande Dépression</b>. Chômage de masse, montée des extrêmes en Europe.</li><li><b>1973</b> : premier <b>choc pétrolier</b>. Les pays arabes de l’OPEP imposent un embargo, le prix du pétrole est multiplié par quatre. C’est la fin des « Trente Glorieuses » et le début de la « stagflation » (inflation et chômage en même temps).</li></ul>' },
            { t: 'check', q: 'Qu’est-ce que la stagflation ?', a: 'Inflation et chômage élevés en même temps', w: ['Une croissance très forte', 'Une baisse des prix', 'Une bourse stable'] },
          ],
        },
        {
          id: 'e10l2', title: 'La crise de 2008',
          cards: [
            { t: 'text', h: 'Des subprimes à la faillite', b: '<p>Aux États-Unis, des banques ont prêté à des ménages incapables de rembourser (les <b>subprimes</b>), puis ont revendu ces crédits dans le monde entier. Quand les prix de l’immobilier chutent, tout s’effondre. La banque <b>Lehman Brothers</b> fait faillite le <b>15 septembre 2008</b>.</p>' },
            { t: 'text', h: 'En Belgique : Fortis et Dexia', b: '<ul><li><b>Fortis</b>, première banque belge, doit être sauvée par l’État, puis sa partie bancaire est vendue au français <b>BNP Paribas</b> (devenue BNP Paribas Fortis).</li><li><b>Dexia</b> est sauvée en 2008, puis démantelée en 2011. Sa branche belge devient <b>Belfius</b>, détenue par l’État.</li></ul>' },
            { t: 'check', q: 'Quelle banque belge est devenue Belfius ?', a: 'Dexia Banque Belgique', w: ['Fortis', 'KBC', 'ING Belgique'] },
          ],
        },
        {
          id: 'e10l3', title: 'L’euro, le Covid et 2022',
          cards: [
            { t: 'text', h: 'Les crises récentes', b: '<ul><li><b>Crise de la dette en zone euro</b> (2010-2012) : la <b>Grèce</b>, puis l’Irlande, le Portugal, l’Espagne et Chypre ont besoin d’aide. La BCE promet de faire « tout ce qu’il faudra » (Mario Draghi, 2012) pour sauver l’euro.</li><li><b>Covid-19</b> (2020) : l’économie est mise à l’arrêt, et les États dépensent massivement (chômage temporaire, aides aux entreprises).</li><li><b>2022</b> : la flambée de l’énergie provoque la plus forte inflation depuis 40 ans.</li></ul>' },
            { t: 'check', q: 'Quel pays a été au cœur de la crise de la dette en zone euro ?', a: 'La Grèce', w: ['L’Allemagne', 'Les Pays-Bas', 'La Belgique'] },
          ],
        },
      ],
      quiz: [
        { id: 'e10q1', q: 'Quel événement a déclenché la Grande Dépression ?', a: 'Le krach de Wall Street en 1929', w: ['Le premier choc pétrolier', 'La faillite de Lehman Brothers', 'La crise du Covid'] },
        { id: 'e10q2', q: 'Que s’est-il passé en 1973 ?', a: 'Le premier choc pétrolier', w: ['La création de l’euro', 'Le krach de 1929', 'La faillite de Fortis'] },
        { id: 'e10q3', q: 'Que sont les « subprimes » ?', a: 'Des crédits immobiliers risqués accordés à des ménages fragiles', w: ['Des obligations d’État très sûres', 'Une monnaie américaine', 'Un impôt sur les banques'] },
        { id: 'e10q4', q: 'Quand Lehman Brothers a-t-elle fait faillite ?', a: 'Le 15 septembre 2008', w: ['Le 24 octobre 1929', 'Le 1er janvier 2002', 'Le 11 mars 2020'] },
        { id: 'e10q5', q: 'À qui a été vendue la partie bancaire de Fortis ?', a: 'BNP Paribas', w: ['KBC', 'Deutsche Bank', 'Belfius'] },
        { id: 'e10q6', q: 'Qui a promis de faire « tout ce qu’il faudra » pour sauver l’euro en 2012 ?', a: 'Mario Draghi', w: ['Christine Lagarde', 'Angela Merkel', 'Herman Van Rompuy'] },
        { id: 'e10q7', q: 'Qu’est-ce qui a provoqué l’inflation de 2022 ?', a: 'La flambée des prix de l’énergie', w: ['La faillite de Lehman Brothers', 'Le krach de 1929', 'La création de l’euro'] },
        { id: 'e10q8', ...TF('La fin des « Trente Glorieuses » coïncide avec le premier choc pétrolier.', true) },
      ],
    },

    // ------------------------------------------------------------------ E11
    {
      id: 'e11', emoji: '🍫', title: 'L’économie belge',
      summary: 'Ses forces, ses faiblesses, ses grandes entreprises et ses différences régionales.',
      lessons: [
        {
          id: 'e11l1', title: 'Le portrait',
          cards: [
            { t: 'text', h: 'Une petite économie très riche', b: '<ul><li>Un PIB d’environ <b>600 milliards d’euros</b>, l’un des plus élevés par habitant de l’UE.</li><li>Les <b>services</b> représentent environ trois quarts de l’économie.</li><li>Une économie très <b>ouverte</b>, au cœur de l’Europe, avec le port d’Anvers-Bruges et les institutions européennes à Bruxelles.</li><li>Des faiblesses : un <b>coût du travail</b> élevé, une <b>dette</b> publique importante et un taux d’emploi plus bas que ses voisins.</li></ul>' },
            { t: 'check', q: 'Quel secteur pèse le plus dans l’économie belge ?', a: 'Les services', w: ['L’agriculture', 'Les mines de charbon', 'La pêche'] },
          ],
        },
        {
          id: 'e11l2', title: 'Les fleurons belges',
          cards: [
            { t: 'text', h: 'Des champions mondiaux', b: '<ul><li><b>AB InBev</b> (siège à Louvain) : le <b>premier brasseur du monde</b> (Stella Artois, Jupiler, Corona, Budweiser…).</li><li><b>Chimie et pharma</b> : le port d’Anvers abrite le plus grand pôle chimique d’Europe. <b>UCB</b>, <b>GSK</b> à Wavre, et l’usine <b>Pfizer</b> de Puurs, qui a produit des vaccins contre le Covid pour le monde entier.</li><li><b>Umicore</b> (recyclage de métaux, batteries), <b>Solvay</b> (chimie), <b>KBC</b> (banque-assurance).</li></ul>' },
            { t: 'check', q: 'Quelle entreprise belge est le premier brasseur du monde ?', a: 'AB InBev', w: ['Duvel Moortgat', 'Heineken', 'Carlsberg'] },
            { t: 'fact', b: '<p>Heineken est néerlandaise et Carlsberg danoise : AB InBev, née à Louvain, les dépasse toutes les deux.</p>' },
          ],
        },
        {
          id: 'e11l3', title: 'Trois économies régionales',
          cards: [
            { t: 'text', h: 'Flandre, Wallonie, Bruxelles', b: '<ul><li><b>Flandre</b> : environ 60 % de la population, une industrie et une logistique fortes (port, chimie, PME exportatrices), un chômage bas.</li><li><b>Wallonie</b> : une reconversion difficile après le déclin du charbon et de l’acier, mais des pôles forts dans la pharma, les biotechnologies et l’aéronautique (Liège Airport pour le fret).</li><li><b>Bruxelles</b> : un PIB par habitant très élevé, car beaucoup de navetteurs y travaillent, mais aussi un chômage élevé et beaucoup de pauvreté chez ses habitants.</li></ul>' },
            { t: 'check', q: 'Pourquoi le PIB par habitant de Bruxelles est-il trompeur ?', a: 'Beaucoup de gens y travaillent mais habitent ailleurs', w: ['Bruxelles ne paie pas d’impôts', 'Le PIB n’y est pas calculé', 'Tous les Bruxellois sont riches'] },
          ],
        },
      ],
      quiz: [
        { id: 'e11q1', q: 'Quel est le PIB de la Belgique, environ ?', a: '600 milliards d’euros', w: ['60 milliards d’euros', '6 000 milliards d’euros', '6 milliards d’euros'] },
        { id: 'e11q2', q: 'Où se trouve le siège d’AB InBev ?', a: 'À Louvain', w: ['À Bruxelles', 'À Anvers', 'À Liège'] },
        { id: 'e11q3', q: 'Où se trouve le plus grand pôle chimique d’Europe ?', a: 'Au port d’Anvers', w: ['À Charleroi', 'À Gand', 'À Namur'] },
        { id: 'e11q4', q: 'Quelle usine belge a produit des vaccins contre le Covid pour le monde ?', a: 'Pfizer à Puurs', w: ['AB InBev à Louvain', 'Umicore à Hoboken', 'KBC à Bruxelles'] },
        { id: 'e11q5', q: 'Dans quel domaine Umicore est-elle spécialisée ?', a: 'Le recyclage de métaux et les batteries', w: ['La bière', 'La banque', 'Le chocolat'] },
        { id: 'e11q6', q: 'Quelle région belge a le chômage le plus bas ?', a: 'La Flandre', w: ['La Wallonie', 'Bruxelles', 'Toutes pareilles'] },
        { id: 'e11q7', q: 'Quel est un point faible de l’économie belge ?', a: 'Un coût du travail élevé', w: ['Un chômage nul', 'Pas de ports', 'Aucune entreprise internationale'] },
        { id: 'e11q8', ...TF('Liège Airport est un aéroport important pour le fret.', true) },
      ],
    },
  ],
};
