// Parcours « Politique belge ».
// Format d'une carte de leçon :
//   { t:'text', h:'Titre', b:'HTML' }   explication
//   { t:'check', q, a, w:[...], x }     petite question (a = bonne réponse, w = mauvaises, x = explication)
//   { t:'key', b }                      à retenir
//   { t:'fact', b }                     le savais-tu ?
//   { t:'fr', b }                       encadré « Et en France ? » (comparaison, jamais mélangée)
//   { t:'html', h, b }                  schéma
// Les quiz utilisent le même format que les petites questions.

const TF = (q, vrai, x) => ({ q, a: vrai ? 'Vrai' : 'Faux', w: [vrai ? 'Faux' : 'Vrai'], x });

export default {
  id: 'belgique',
  title: 'Politique belge',
  emoji: '<span class="flag flag-be" role="img" aria-label="Belgique"></span>',
  theme: 'belgique',
  tagline: 'Comprendre comment la Belgique est gouvernée, des origines à aujourd’hui.',
  updated: 'Situation politique décrite : 2025',
  finalExam: { count: 20 },
  parts: [
    { id: 'p1', title: 'Partie 1 · Les fondations', modules: ['m1', 'm2', 'm3', 'm4'], bilan: { id: 'bilan1', title: 'Bilan 1 · Les fondations', count: 10 } },
    { id: 'p2', title: 'Partie 2 · Comment le pays est organisé', modules: ['m5', 'm6', 'm7', 'm8'], bilan: { id: 'bilan2', title: 'Bilan 2 · L’organisation', count: 10 } },
    { id: 'p3', title: 'Partie 3 · Le pouvoir en pratique', modules: ['m9', 'm10', 'm11', 'm12', 'm13'], bilan: { id: 'bilan3', title: 'Bilan 3 · Le pouvoir en pratique', count: 10 } },
  ],
  modules: [
    // ------------------------------------------------------------------ M1
    {
      id: 'm1', emoji: '🧭', title: 'La Belgique en un coup d’œil',
      summary: 'Le type d’État, les trois langues et les différents niveaux de pouvoir.',
      lessons: [
        {
          id: 'm1l1', title: 'Un royaume fédéral',
          cards: [
            { t: 'text', h: 'Un petit pays très organisé', b: '<p>La Belgique compte environ <b>11,8 millions d’habitants</b> sur à peine 30 700 km². Sa capitale est <b>Bruxelles</b>.</p><p>Petit pays, mais système politique parmi les plus complexes du monde. Bonne nouvelle : une fois qu’on a compris la logique, tout s’éclaire.</p>' },
            { t: 'text', h: 'Quatre mots pour tout résumer', b: '<p>La Belgique est une <b>monarchie constitutionnelle, parlementaire et fédérale</b> :</p><ul><li><b>Monarchie</b> : le chef de l’État est un roi, qui hérite de sa fonction.</li><li><b>Constitutionnelle</b> : les pouvoirs du roi sont strictement limités par la Constitution.</li><li><b>Parlementaire</b> : le gouvernement n’existe que s’il a la confiance du Parlement.</li><li><b>Fédérale</b> : le pouvoir est partagé entre l’État fédéral et des entités fédérées (Communautés et Régions).</li></ul>' },
            { t: 'check', q: 'Qui gouverne réellement la Belgique ?', a: 'Le gouvernement, soutenu par une majorité au Parlement', w: ['Le Roi, seul', 'Un président élu par le peuple', 'La Commission européenne'], x: 'Le Roi règne mais ne gouverne pas : c’est le gouvernement, responsable devant le Parlement, qui décide.' },
            { t: 'key', b: '<p>Article 1<sup>er</sup> de la Constitution : <i>« La Belgique est un État fédéral qui se compose des communautés et des régions. »</i></p>' },
            { t: 'fr', b: '<p>La France est une <b>République</b> : son chef de l’État est un <b>Président élu</b> par les citoyens pour 5 ans. C’est aussi un <b>État unitaire</b> : les grandes décisions sont prises à Paris, pour tout le pays.</p>' },
          ],
        },
        {
          id: 'm1l2', title: 'Trois langues officielles',
          cards: [
            { t: 'text', h: 'Néerlandais, français, allemand', b: '<ul><li>Le <b>néerlandais</b> est parlé par environ 60 % des Belges, surtout en Flandre (au nord).</li><li>Le <b>français</b> par environ 40 %, en Wallonie (au sud) et par la majorité des Bruxellois.</li><li>L’<b>allemand</b> par environ 80 000 personnes, dans l’est du pays (autour d’Eupen et Saint-Vith).</li></ul>' },
            { t: 'text', h: 'Quatre régions linguistiques', b: '<p>La Constitution découpe le territoire en <b>4 régions linguistiques</b> :</p><ol><li>la région de langue néerlandaise ;</li><li>la région de langue française ;</li><li>la région bilingue de Bruxelles-Capitale ;</li><li>la région de langue allemande.</li></ol><p>La <b>frontière linguistique</b> a été fixée définitivement en 1962-1963.</p>' },
            { t: 'check', q: 'Combien de régions linguistiques compte la Belgique ?', a: '4', w: ['2', '3', '6'], x: 'Néerlandaise, française, allemande, et la région bilingue de Bruxelles-Capitale.' },
            { t: 'fact', b: '<p>Une vingtaine de communes près de la frontière linguistique sont des <b>« communes à facilités »</b> : les habitants qui parlent l’autre langue peuvent y demander leurs documents administratifs dans leur langue. Exemples : Fourons, Rhode-Saint-Genèse ou Mouscron.</p>' },
          ],
        },
        {
          id: 'm1l3', title: 'Les niveaux de pouvoir',
          cards: [
            { t: 'text', h: 'Un millefeuille', b: '<p>Un Belge dépend de plusieurs niveaux de pouvoir en même temps :</p><ul><li>l’<b>Union européenne</b> ;</li><li>l’<b>État fédéral</b> ;</li><li>sa <b>Communauté</b> (liée à la langue) ;</li><li>sa <b>Région</b> (liée au territoire) ;</li><li>sa <b>province</b> ;</li><li>sa <b>commune</b>.</li></ul>' },
            { t: 'text', h: 'Pas de chef entre eux', b: '<p>Point essentiel : il n’y a <b>pas de hiérarchie</b> entre l’État fédéral, les Communautés et les Régions. Chacun est maître dans ses propres compétences.</p><p>Un <b>décret</b> régional a la même force qu’une <b>loi</b> fédérale, chacun dans son domaine.</p>' },
            { t: 'check', q: 'Une loi fédérale peut-elle annuler un décret régional ?', a: 'Non : chaque niveau est souverain dans ses compétences', w: ['Oui, le fédéral est toujours supérieur', 'Oui, si le Roi est d’accord', 'Oui, mais seulement à Bruxelles'], x: 'En cas de conflit, c’est la Cour constitutionnelle qui tranche, pas le fédéral.' },
            { t: 'fr', b: '<p>En France, les <b>régions</b> gèrent par exemple les lycées et les trains régionaux, mais elles <b>ne votent pas de lois</b>. Seul le Parlement national fait la loi, et elle s’applique partout de la même façon.</p>' },
          ],
        },
      ],
      quiz: [
        { id: 'm1q1', q: 'Quelle expression décrit le mieux la Belgique ?', a: 'Une monarchie constitutionnelle, parlementaire et fédérale', w: ['Une république fédérale', 'Une monarchie absolue', 'Un État unitaire centralisé'] },
        { id: 'm1q2', q: 'Quelles sont les langues officielles de la Belgique ?', a: 'Néerlandais, français et allemand', w: ['Français et néerlandais uniquement', 'Français, néerlandais et anglais', 'Français, néerlandais et luxembourgeois'] },
        { id: 'm1q3', q: 'Quelle est la langue la plus parlée en Belgique ?', a: 'Le néerlandais', w: ['Le français', 'L’allemand', 'L’anglais'], x: 'Environ 60 % des Belges sont néerlandophones.' },
        { id: 'm1q4', q: 'Selon l’article 1er de la Constitution, la Belgique se compose…', a: 'des communautés et des régions', w: ['des provinces et des communes', 'des cantons', 'des départements'] },
        { id: 'm1q5', q: 'Quelle région linguistique est bilingue ?', a: 'Bruxelles-Capitale', w: ['Le Brabant wallon', 'La région de langue allemande', 'La Flandre-Orientale'] },
        { id: 'm1q6', ...TF('Un décret régional a la même force qu’une loi fédérale dans son domaine.', true, 'Il n’y a pas de hiérarchie entre les niveaux de pouvoir.') },
        { id: 'm1q7', q: 'Combien d’habitants compte la Belgique, environ ?', a: '11,8 millions', w: ['6 millions', '25 millions', '3 millions'] },
        { id: 'm1q8', q: 'Que sont les « communes à facilités » ?', a: 'Des communes où l’on peut être servi par l’administration dans l’autre langue', w: ['Des communes sans impôts', 'Des communes gérées par la province', 'Des communes réservées aux étrangers'] },
      ],
    },

    // ------------------------------------------------------------------ M2
    {
      id: 'm2', emoji: '🏛️', title: 'Naissance d’un pays',
      summary: 'De la révolution de 1830 à l’État unitaire du XIXe siècle.',
      lessons: [
        {
          id: 'm2l1', title: '1830 : la révolution belge',
          cards: [
            { t: 'text', h: 'Avant la Belgique', b: '<p>Pendant des siècles, nos régions passent de main en main : Bourguignons, Espagnols, Autrichiens, puis Français sous Napoléon.</p><p>En 1815, après la défaite de Napoléon à Waterloo, le Congrès de Vienne les rattache au <b>Royaume uni des Pays-Bas</b>, dirigé par le roi <b>Guillaume Ier</b>.</p>' },
            { t: 'text', h: 'Une soirée à l’opéra', b: '<p>Beaucoup d’habitants du sud se sentent mal traités : impôts, langue néerlandaise imposée, religion…</p><p>Le <b>25 août 1830</b>, à Bruxelles, la représentation de l’opéra <i>La Muette de Portici</i> au théâtre de la Monnaie déclenche une émeute. C’est le début de la révolution.</p><p>L’indépendance est proclamée le <b>4 octobre 1830</b>.</p>' },
            { t: 'check', q: 'Quel événement a lancé la révolution belge ?', a: 'Une représentation de l’opéra « La Muette de Portici »', w: ['La bataille de Waterloo', 'Un match de football', 'La mort de Guillaume Ier'] },
            { t: 'fact', b: '<p>Les Pays-Bas n’ont reconnu l’indépendance belge qu’en <b>1839</b>, par le traité de Londres, soit neuf ans après la révolution.</p>' },
          ],
        },
        {
          id: 'm2l2', title: 'La Constitution et le premier roi',
          cards: [
            { t: 'text', h: 'Une Constitution très moderne', b: '<p>La <b>Constitution du 7 février 1831</b> est l’une des plus libérales de son époque : liberté de la presse, de religion, d’association et d’enseignement.</p><p>Elle est toujours en vigueur aujourd’hui, même si elle a été très souvent modifiée.</p>' },
            { t: 'text', h: 'Léopold Ier', b: '<p>Le Congrès national choisit la monarchie. Le prince allemand <b>Léopold de Saxe-Cobourg</b> prête serment le <b>21 juillet 1831</b> et devient Léopold Ier.</p><p>C’est pour cela que le 21 juillet est la <b>fête nationale</b>.</p>' },
            { t: 'check', q: 'Quelle est la date de la fête nationale belge ?', a: 'Le 21 juillet', w: ['Le 14 juillet', 'Le 4 octobre', 'Le 15 novembre'], x: 'Le 15 novembre, c’est la Fête du Roi.' },
            { t: 'key', b: '<p>On dit « <b>Roi des Belges</b> » et non « roi de Belgique » : il est le roi d’un peuple, pas le propriétaire d’un territoire.</p>' },
            { t: 'fr', b: '<p>La fête nationale française, le <b>14 juillet</b>, rappelle la prise de la Bastille en 1789. La France a changé de Constitution une quinzaine de fois. L’actuelle, celle de la <b>Ve République</b>, date de <b>1958</b>.</p>' },
          ],
        },
        {
          id: 'm2l3', title: 'Un pays qui parle français',
          cards: [
            { t: 'text', h: 'L’élite parle français', b: '<p>Au XIXe siècle, la Belgique est un <b>État unitaire</b> : tout est décidé depuis Bruxelles. La bourgeoisie, l’administration, la justice, l’armée et l’université fonctionnent <b>en français</b>, même en Flandre où le peuple parle néerlandais.</p><p>La Wallonie, riche de son charbon et de son acier, est alors le moteur économique du pays.</p>' },
            { t: 'text', h: 'Le droit de vote s’élargit', b: '<ul><li><b>1831</b> : seuls les hommes riches votent (suffrage censitaire).</li><li><b>1893</b> : tous les hommes votent, mais certains ont plusieurs voix (vote plural). Le <b>vote devient obligatoire</b>.</li><li><b>1919</b> : un homme, une voix.</li><li><b>1948</b> : les femmes votent aux élections nationales.</li></ul>' },
            { t: 'check', q: 'Depuis quand le vote est-il obligatoire en Belgique ?', a: '1893', w: ['1831', '1948', '1970'] },
            { t: 'fact', b: '<p>Le vote obligatoire belge est l’un des plus anciens au monde encore en vigueur.</p>' },
          ],
        },
      ],
      quiz: [
        { id: 'm2q1', q: 'En quelle année la Belgique devient-elle indépendante ?', a: '1830', w: ['1815', '1848', '1914'] },
        { id: 'm2q2', q: 'Avant 1830, de quel royaume nos régions faisaient-elles partie ?', a: 'Le Royaume uni des Pays-Bas', w: ['Le Royaume de France', 'L’Empire d’Autriche', 'Le Royaume-Uni'] },
        { id: 'm2q3', q: 'Qui est le premier roi des Belges ?', a: 'Léopold Ier', w: ['Guillaume Ier', 'Albert Ier', 'Baudouin'] },
        { id: 'm2q4', q: 'De quand date la Constitution belge ?', a: '1831', w: ['1830', '1958', '1993'] },
        { id: 'm2q5', q: 'Pourquoi la fête nationale tombe-t-elle le 21 juillet ?', a: 'C’est le jour où Léopold Ier a prêté serment en 1831', w: ['C’est le jour de la révolution', 'C’est l’anniversaire du roi Philippe', 'C’est la fin de la Première Guerre mondiale'] },
        { id: 'm2q6', q: 'Au XIXe siècle, quelle langue dominait l’État belge ?', a: 'Le français', w: ['Le néerlandais', 'L’allemand', 'Le latin'] },
        { id: 'm2q7', q: 'En quelle année les femmes votent-elles pour la première fois aux élections nationales ?', a: '1948', w: ['1893', '1919', '1968'] },
        { id: 'm2q8', ...TF('Le titre officiel du roi est « roi de Belgique ».', false, 'C’est « Roi des Belges ».') },
      ],
    },

    // ------------------------------------------------------------------ M3
    {
      id: 'm3', emoji: '🗣️', title: 'La question communautaire',
      summary: 'Pourquoi Flamands et francophones ont construit un pays à plusieurs étages.',
      lessons: [
        {
          id: 'm3l1', title: 'Le mouvement flamand',
          cards: [
            { t: 'text', h: 'Être citoyen dans sa langue', b: '<p>Dès le XIXe siècle, le <b>mouvement flamand</b> réclame que le néerlandais soit traité à égalité avec le français, en justice, à l’école et dans l’administration.</p>' },
            { t: 'text', h: 'Les grandes étapes', b: '<ul><li><b>1898</b> : loi d’égalité, les lois sont votées en français et en néerlandais.</li><li><b>1930</b> : l’université de Gand devient néerlandophone.</li><li><b>1932</b> : lois linguistiques. Chaque région utilise sa langue dans l’administration et à l’école. C’est le <b>principe de territorialité</b>.</li></ul>' },
            { t: 'check', q: 'Que signifie le « principe de territorialité » ?', a: 'La langue officielle dépend du lieu, pas de la personne', w: ['Chacun choisit sa langue partout', 'Le français est obligatoire partout', 'Chaque commune vote sa langue chaque année'] },
          ],
        },
        {
          id: 'm3l2', title: 'La frontière et Louvain',
          cards: [
            { t: 'text', h: 'La frontière linguistique', b: '<p>En <b>1962-1963</b>, des lois fixent définitivement la frontière linguistique. Quelques communes changent de province : les <b>Fourons</b> passent au Limbourg (Flandre), <b>Comines</b> et <b>Mouscron</b> au Hainaut (Wallonie).</p>' },
            { t: 'text', h: '« Walen buiten ! »', b: '<p>En 1968, l’université de Louvain, en terre flamande, enseigne aussi en français. Des étudiants flamands crient <i>« Walen buiten »</i> (« les Wallons dehors »).</p><p>Le gouvernement tombe. L’université se scinde : la <b>KU Leuven</b> reste à Louvain, et l’<b>UCLouvain</b> part construire une ville nouvelle en Brabant wallon, <b>Louvain-la-Neuve</b>.</p>' },
            { t: 'check', q: 'Pourquoi la ville de Louvain-la-Neuve a-t-elle été créée ?', a: 'Après la scission de l’université de Louvain en 1968', w: ['Pour accueillir l’Exposition universelle', 'Pour devenir la capitale de la Wallonie', 'Après la fusion des communes de 1977'] },
            { t: 'fact', b: '<p>La crise de Louvain a aussi fait éclater le grand parti chrétien en deux partis, l’un flamand, l’autre francophone. Les autres partis suivront dans les années 1970.</p>' },
          ],
        },
        {
          id: 'm3l3', title: 'Deux demandes différentes',
          cards: [
            { t: 'text', h: 'L’économie bascule', b: '<p>Au XXe siècle, les mines et la sidérurgie wallonnes déclinent. La Flandre, elle, se développe très vite grâce au port d’Anvers et à de nouvelles industries.</p><p>Aujourd’hui, la Flandre est la région la plus riche, ce qui alimente des débats sur la solidarité entre régions.</p>' },
            { t: 'text', h: 'La clé pour tout comprendre', b: '<ul><li>Les <b>Flamands</b> voulaient surtout l’<b>autonomie culturelle</b> (langue, enseignement). Cela a donné les <b>Communautés</b>.</li><li>Les <b>Wallons</b> voulaient surtout l’<b>autonomie économique</b>, pour redresser leur économie. Cela a donné les <b>Régions</b>.</li></ul><p>Voilà pourquoi la Belgique a <b>les deux</b> !</p>' },
            { t: 'check', q: 'Pourquoi la Belgique a-t-elle à la fois des Communautés et des Régions ?', a: 'Les Flamands voulaient l’autonomie culturelle, les Wallons l’autonomie économique', w: ['Pour avoir plus de ministres', 'Parce que l’Union européenne l’impose', 'Par hasard, lors d’un vote serré'] },
            { t: 'fr', b: '<p>En France, la Constitution dit : <i>« La langue de la République est le français. »</i> Les langues régionales (breton, alsacien, occitan…) sont reconnues comme un patrimoine, mais il n’existe <b>aucune région linguistique</b>.</p>' },
          ],
        },
      ],
      quiz: [
        { id: 'm3q1', q: 'Que réclamait principalement le mouvement flamand ?', a: 'L’égalité du néerlandais avec le français', w: ['L’indépendance immédiate en 1830', 'Le retour aux Pays-Bas', 'Le rattachement à l’Allemagne'] },
        { id: 'm3q2', q: 'Quelle université devient néerlandophone en 1930 ?', a: 'Gand', w: ['Liège', 'Louvain-la-Neuve', 'Bruxelles (ULB)'] },
        { id: 'm3q3', q: 'Quand la frontière linguistique a-t-elle été fixée ?', a: 'En 1962-1963', w: ['En 1831', 'En 1919', 'En 2014'] },
        { id: 'm3q4', q: 'Que signifie le slogan « Walen buiten » ?', a: '« Les Wallons dehors »', w: ['« Vive la Wallonie »', '« Wallons, venez »', '« Les Bruxellois dehors »'] },
        { id: 'm3q5', q: 'Où l’UCLouvain s’est-elle installée après la scission ?', a: 'À Louvain-la-Neuve', w: ['À Namur', 'À Bruxelles', 'À Mons'] },
        { id: 'm3q6', q: 'Les Communautés répondent surtout à une demande…', a: 'flamande d’autonomie culturelle', w: ['wallonne d’autonomie économique', 'européenne', 'bruxelloise de bilinguisme'] },
        { id: 'm3q7', q: 'Les Régions répondent surtout à une demande…', a: 'wallonne d’autonomie économique', w: ['flamande d’autonomie culturelle', 'germanophone', 'royale'] },
        { id: 'm3q8', ...TF('Aujourd’hui, la Wallonie est la région la plus riche de Belgique.', false, 'C’est la Flandre depuis plusieurs décennies.') },
      ],
    },

    // ------------------------------------------------------------------ M4
    {
      id: 'm4', emoji: '🔧', title: 'Les six réformes de l’État',
      summary: 'Comment un État unitaire est devenu fédéral, étape par étape.',
      lessons: [
        {
          id: 'm4l1', title: 'De 1970 à 1989',
          cards: [
            { t: 'text', h: 'Une transformation progressive', b: '<p>La Belgique n’est pas devenue fédérale d’un coup. Il a fallu <b>six réformes de l’État</b> : 1970, 1980, 1988-89, 1993, 2001 et 2011-2014.</p><p>À chaque fois, des compétences sont transférées du niveau national vers les Communautés et les Régions.</p>' },
            { t: 'text', h: 'Les trois premières', b: '<ul><li><b>1970</b> : création de trois communautés culturelles et inscription des trois Régions dans la Constitution. Le Parlement est divisé en groupes linguistiques, et le gouvernement compte autant de ministres francophones que néerlandophones.</li><li><b>1980</b> : les Régions flamande et wallonne reçoivent leurs institutions. Les Communautés gèrent aussi des « matières personnalisables » comme l’aide aux personnes. Une Cour d’arbitrage est prévue (elle fonctionne dès 1984).</li><li><b>1988-89</b> : l’<b>enseignement</b> passe aux Communautés, et la <b>Région de Bruxelles-Capitale</b> est enfin créée.</li></ul>' },
            { t: 'check', q: 'Quand l’enseignement est-il confié aux Communautés ?', a: 'Lors de la réforme de 1988-89', w: ['En 1970', 'En 2001', 'En 2014'] },
          ],
        },
        {
          id: 'm4l2', title: 'De 1993 à 2014',
          cards: [
            { t: 'text', h: '1993 : la Belgique devient fédérale', b: '<p>La quatrième réforme (accords de la Saint-Michel) inscrit dans la Constitution que la Belgique est un <b>État fédéral</b>.</p><p>Les parlements régionaux et communautaires sont désormais élus directement (à partir de 1995). La province de Brabant est coupée en deux : <b>Brabant flamand</b> et <b>Brabant wallon</b>.</p>' },
            { t: 'text', h: '2001 et la sixième réforme', b: '<ul><li><b>2001</b> : les Régions reçoivent l’agriculture, le commerce extérieur, l’organisation des communes et des provinces, et plus d’autonomie fiscale.</li><li><b>2011-2014</b> : scission de la circonscription électorale de <b>Bruxelles-Hal-Vilvorde</b>. Le Sénat n’est plus élu directement. Les <b>allocations familiales</b> et une partie de l’emploi et de la santé sont transférées. Les Régions reçoivent plus de recettes fiscales.</li></ul>' },
            { t: 'check', q: 'Quelle réforme fait officiellement de la Belgique un État fédéral ?', a: 'Celle de 1993', w: ['Celle de 1970', 'Celle de 1980', 'Celle de 2014'] },
            { t: 'fact', b: '<p>La sixième réforme a été négociée pendant la plus longue crise politique de l’histoire belge : <b>541 jours</b> sans nouveau gouvernement en 2010-2011.</p>' },
          ],
        },
        {
          id: 'm4l3', title: 'Et après ?',
          cards: [
            { t: 'text', h: 'Le débat continue', b: '<p>Le fédéralisme belge reste en mouvement :</p><ul><li>certains partis, surtout flamands comme la <b>N-VA</b>, veulent aller vers le <b>confédéralisme</b> (des entités encore plus autonomes) ;</li><li>d’autres veulent au contraire <b>refédéraliser</b> certaines compétences, par exemple la santé après la crise du Covid ;</li><li>une <b>7e réforme</b> de l’État est régulièrement évoquée.</li></ul>' },
            { t: 'key', b: '<p>1970 · 1980 · 1988-89 · <b>1993 (État fédéral)</b> · 2001 · 2011-2014. Six réformes pour passer d’un État unitaire à un État fédéral.</p>' },
            { t: 'fr', b: '<p>La France a choisi la <b>décentralisation</b>, pas le fédéralisme : lois de 1982, révision de la Constitution en 2003 (« organisation décentralisée »), puis fusion des régions en 2016 (de 22 à 13 en métropole). Les collectivités gèrent des services, mais l’État reste unique.</p>' },
          ],
        },
      ],
      quiz: [
        { id: 'm4q1', q: 'Combien de réformes de l’État la Belgique a-t-elle connues ?', a: '6', w: ['3', '4', '10'] },
        { id: 'm4q2', q: 'En quelle année a eu lieu la première réforme de l’État ?', a: '1970', w: ['1831', '1945', '1993'] },
        { id: 'm4q3', q: 'Quelle réforme crée la Région de Bruxelles-Capitale ?', a: '1988-89', w: ['1970', '1993', '2001'] },
        { id: 'm4q4', q: 'Qu’a changé la réforme de 1993 pour le Brabant ?', a: 'La province a été divisée en Brabant flamand et Brabant wallon', w: ['Elle est devenue une Région', 'Elle a été rattachée à Bruxelles', 'Rien'] },
        { id: 'm4q5', q: 'Quelle circonscription électorale la 6e réforme a-t-elle scindée ?', a: 'Bruxelles-Hal-Vilvorde', w: ['Liège-Verviers', 'Anvers-Malines', 'Namur-Dinant'] },
        { id: 'm4q6', q: 'Depuis la 6e réforme, le Sénat…', a: 'n’est plus élu directement par les citoyens', w: ['a été supprimé', 'est élu par le Roi', 'a plus de pouvoirs que la Chambre'] },
        { id: 'm4q7', q: 'Que demande le « confédéralisme » défendu par la N-VA ?', a: 'Des entités fédérées encore plus autonomes', w: ['Le retour à un État unitaire', 'Le rattachement à la France', 'La suppression des Régions'] },
        { id: 'm4q8', ...TF('Les allocations familiales ont été transférées aux entités fédérées par la 6e réforme.', true) },
      ],
    },

    // ------------------------------------------------------------------ M5
    {
      id: 'm5', emoji: '🧩', title: 'Communautés et Régions',
      summary: 'Qui sont les entités fédérées et où siègent-elles ?',
      lessons: [
        {
          id: 'm5l1', title: 'Les trois Communautés',
          cards: [
            { t: 'text', h: 'Les Communautés, c’est la langue', b: '<p>Il y a trois Communautés :</p><ul><li>la <b>Communauté flamande</b> ;</li><li>la <b>Communauté française</b>, qui se fait appeler <b>Fédération Wallonie-Bruxelles</b> ;</li><li>la <b>Communauté germanophone</b>.</li></ul><p>Elles s’occupent de ce qui touche aux <b>personnes</b> : enseignement, culture, médias publics, jeunesse, sport, une partie de la santé et de l’aide sociale.</p>' },
            { t: 'check', q: 'Quel autre nom utilise la Communauté française ?', a: 'Fédération Wallonie-Bruxelles', w: ['Région wallonne', 'Communauté de Bruxelles', 'Francophonie belge'] },
            { t: 'fact', b: '<p>À Bruxelles, une école francophone dépend de la Communauté française, et une école néerlandophone de la Communauté flamande, parfois dans la même rue !</p>' },
          ],
        },
        {
          id: 'm5l2', title: 'Les trois Régions',
          cards: [
            { t: 'text', h: 'Les Régions, c’est le territoire', b: '<p>Il y a trois Régions : la <b>Région flamande</b>, la <b>Région wallonne</b> et la <b>Région de Bruxelles-Capitale</b>.</p><p>Elles s’occupent de ce qui touche au <b>sol</b> et à l’<b>économie</b> : économie, emploi, logement, environnement, aménagement du territoire, routes, transports publics régionaux, agriculture, énergie…</p>' },
            { t: 'check', q: 'Qui gère les permis de bâtir ?', a: 'Les Régions', w: ['Les Communautés', 'L’État fédéral', 'Le Roi'], x: 'L’urbanisme, c’est le territoire, donc les Régions.' },
            { t: 'key', b: '<p><b>Communauté = personnes</b> (langue, école, culture).<br><b>Région = territoire</b> (économie, routes, logement, environnement).</p>' },
          ],
        },
        {
          id: 'm5l3', title: 'Le schéma complet',
          cards: [
            {
              t: 'html', h: 'Qui est où ?', b: `
              <div class="schema">
                <div class="schema-row"><span class="tag">Flandre</span><p>La Région et la Communauté flamandes ont <b>fusionné</b> leurs institutions : un seul Parlement flamand et un seul gouvernement, installés à <b>Bruxelles</b>.</p></div>
                <div class="schema-row"><span class="tag">Wallonie</span><p>La <b>Région wallonne</b> siège à <b>Namur</b>. Pour l’école et la culture, les francophones dépendent de la Fédération Wallonie-Bruxelles.</p></div>
                <div class="schema-row"><span class="tag">Bruxelles</span><p>La <b>Région de Bruxelles-Capitale</b> a son Parlement et son gouvernement. Les deux grandes Communautés y sont compétentes.</p></div>
                <div class="schema-row"><span class="tag">Est</span><p>La <b>Communauté germanophone</b> siège à <b>Eupen</b>. Son territoire fait partie de la Région wallonne, qui lui a transféré certaines compétences.</p></div>
              </div>` },
            { t: 'check', q: 'Où siège le Parlement wallon ?', a: 'À Namur', w: ['À Liège', 'À Bruxelles', 'À Charleroi'] },
            { t: 'text', h: 'Le résultat', b: '<p>La Belgique compte <b>6 gouvernements</b> principaux : fédéral, flamand, wallon, bruxellois, Fédération Wallonie-Bruxelles et germanophone. Chacun a son parlement et ses ministres.</p>' },
            { t: 'fr', b: '<p>La France compte 18 régions, 101 départements et près de <b>35 000 communes</b>. Les régions françaises n’ont pas de parlement qui vote des lois : elles ont un <b>conseil régional</b>, qui gère des services et des budgets.</p>' },
          ],
        },
      ],
      quiz: [
        { id: 'm5q1', q: 'Combien y a-t-il de Communautés en Belgique ?', a: '3', w: ['2', '4', '5'] },
        { id: 'm5q2', q: 'Qui est compétent pour l’enseignement ?', a: 'Les Communautés', w: ['Les Régions', 'L’État fédéral', 'Les provinces'] },
        { id: 'm5q3', q: 'Qui est compétent pour le logement et l’environnement ?', a: 'Les Régions', w: ['Les Communautés', 'L’État fédéral', 'L’Union européenne'] },
        { id: 'm5q4', q: 'Quelle particularité ont les institutions flamandes ?', a: 'La Région et la Communauté ont fusionné leurs institutions', w: ['Elles n’ont pas de parlement', 'Elles dépendent de la Wallonie', 'Elles siègent à Anvers'] },
        { id: 'm5q5', q: 'Où siège la Communauté germanophone ?', a: 'À Eupen', w: ['À Liège', 'À Arlon', 'À Malmedy'] },
        { id: 'm5q6', q: 'Combien la Belgique compte-t-elle de gouvernements principaux ?', a: '6', w: ['1', '3', '10'] },
        { id: 'm5q7', q: 'Où siègent le Parlement et le gouvernement flamands ?', a: 'À Bruxelles', w: ['À Anvers', 'À Gand', 'À Louvain'] },
        { id: 'm5q8', ...TF('Le territoire de la Communauté germanophone fait partie de la Région wallonne.', true) },
      ],
    },

    // ------------------------------------------------------------------ M6
    {
      id: 'm6', emoji: '📋', title: 'Qui fait quoi ?',
      summary: 'Fédéral, Communautés, Régions : à qui s’adresser pour quoi.',
      lessons: [
        {
          id: 'm6l1', title: 'Ce que garde le fédéral',
          cards: [
            { t: 'text', h: 'Les grandes fonctions de l’État', b: '<p>L’<b>État fédéral</b> reste compétent pour ce qui concerne tout le pays :</p><ul><li>justice et prisons ;</li><li>défense (l’armée) ;</li><li>police fédérale et sécurité ;</li><li>affaires étrangères ;</li><li><b>sécurité sociale</b> : pensions, chômage, assurance maladie ;</li><li>finances publiques et grands impôts ;</li><li>nationalité ;</li><li>chemins de fer (SNCB).</li></ul>' },
            { t: 'check', q: 'Qui paie ta pension ?', a: 'L’État fédéral', w: ['Ta Région', 'Ta Communauté', 'Ta commune'], x: 'Les pensions font partie de la sécurité sociale, restée fédérale.' },
          ],
        },
        {
          id: 'm6l2', title: 'Le grand jeu des compétences',
          cards: [
            { t: 'check', q: 'Les autoroutes et les routes régionales ?', a: 'Les Régions', w: ['L’État fédéral', 'Les Communautés'] },
            { t: 'check', q: 'La télévision publique (RTBF, VRT) ?', a: 'Les Communautés', w: ['L’État fédéral', 'Les Régions'] },
            { t: 'check', q: 'Les trains de la SNCB ?', a: 'L’État fédéral', w: ['Les Régions', 'Les Communautés'], x: 'Attention : les bus et trams (TEC, De Lijn, STIB) sont régionaux, mais les trains restent fédéraux.' },
            { t: 'text', h: 'Le cas du chômage', b: '<p>Exemple typiquement belge : les <b>allocations de chômage</b> sont payées par le fédéral, mais l’<b>aide pour trouver un emploi</b> dépend des Régions : le <b>Forem</b> en Wallonie, le <b>VDAB</b> en Flandre, <b>Actiris</b> à Bruxelles.</p>' },
          ],
        },
        {
          id: 'm6l3', title: 'Quand ils ne sont pas d’accord',
          cards: [
            { t: 'text', h: 'Les arbitres', b: '<ul><li>La <b>Cour constitutionnelle</b> (anciennement Cour d’arbitrage) vérifie que chacun reste dans ses compétences et respecte les droits fondamentaux.</li><li>Le <b>Comité de concertation</b> réunit les gouvernements pour éviter les conflits. On l’a beaucoup vu pendant le Covid.</li></ul>' },
            { t: 'text', h: 'Une diplomatie partagée', b: '<p>Particularité belge : chaque entité peut <b>signer des traités internationaux</b> dans ses propres compétences. Pour un traité qui touche aussi aux compétences des Régions, il faut l’accord de tout le monde.</p>' },
            { t: 'fact', b: '<p>En 2016, le <b>Parlement wallon</b> a bloqué pendant plusieurs jours la signature du <b>CETA</b>, l’accord commercial entre l’Union européenne et le Canada. Toute l’Europe a dû attendre la Wallonie !</p>' },
            { t: 'fr', b: '<p>En France, l’<b>Éducation nationale</b> est gérée par l’État : les programmes scolaires sont les mêmes de Lille à Marseille. Les régions ne signent pas de traités : c’est le Président et le gouvernement qui conduisent la diplomatie.</p>' },
          ],
        },
      ],
      quiz: [
        { id: 'm6q1', q: 'Qui est compétent pour la défense (l’armée) ?', a: 'L’État fédéral', w: ['Les Régions', 'Les Communautés', 'Les provinces'] },
        { id: 'm6q2', q: 'Qui est compétent pour la culture et les musées ?', a: 'Les Communautés', w: ['L’État fédéral', 'Les Régions', 'Les communes uniquement'] },
        { id: 'm6q3', q: 'Qui gère les bus TEC, De Lijn et STIB ?', a: 'Les Régions', w: ['L’État fédéral', 'Les Communautés', 'La SNCB'] },
        { id: 'm6q4', q: 'Le Forem, le VDAB et Actiris s’occupent…', a: 'd’aider à trouver un emploi, chacun dans sa Région', w: ['de payer les pensions', 'de gérer les écoles', 'de la police'] },
        { id: 'm6q5', q: 'Qui vérifie que chaque niveau de pouvoir reste dans ses compétences ?', a: 'La Cour constitutionnelle', w: ['Le Roi', 'Le Sénat', 'La Commission européenne'] },
        { id: 'm6q6', q: 'Quel accord commercial le Parlement wallon a-t-il bloqué en 2016 ?', a: 'Le CETA (UE-Canada)', w: ['Le traité de Maastricht', 'L’accord de Paris sur le climat', 'Le Brexit'] },
        { id: 'm6q7', q: 'Qui est compétent pour la justice et les prisons ?', a: 'L’État fédéral', w: ['Les Régions', 'Les Communautés', 'Les communes'] },
        { id: 'm6q8', ...TF('Une Région belge peut signer des traités internationaux dans ses compétences.', true) },
      ],
    },

    // ------------------------------------------------------------------ M7
    {
      id: 'm7', emoji: '👑', title: 'Le Roi',
      summary: 'Un chef d’État qui règne mais ne gouverne pas.',
      lessons: [
        {
          id: 'm7l1', title: 'À quoi sert le Roi ?',
          cards: [
            { t: 'text', h: 'Il règne mais ne gouverne pas', b: '<p>Le Roi est le <b>chef de l’État</b>. Sur le papier, il a de grands pouvoirs : il nomme les ministres, sanctionne les lois, commande l’armée…</p><p>En réalité, la Constitution dit que <b>la personne du Roi est inviolable, ses ministres sont responsables</b>.</p>' },
            { t: 'text', h: 'Le contreseing', b: '<p>Aucun acte du Roi n’est valable sans la <b>signature d’un ministre</b> (le contreseing). C’est le ministre qui en assume la responsabilité devant le Parlement.</p><p>Le Roi ne peut donc jamais agir seul.</p>' },
            { t: 'check', q: 'Que signifie le « contreseing » ?', a: 'Un ministre doit signer chaque acte du Roi et en est responsable', w: ['Le Roi peut refuser toute loi', 'Le Parlement élit le Roi', 'Le Roi signe à la place des ministres'] },
            { t: 'text', h: 'Son vrai rôle', b: '<ul><li>Il joue un rôle clé après les élections : il <b>consulte</b> les responsables politiques et désigne ceux qui vont tenter de former un gouvernement.</li><li>Il rencontre chaque semaine le Premier ministre, en secret (le « colloque singulier »).</li><li>Il représente le pays et symbolise son unité.</li></ul>' },
          ],
        },
        {
          id: 'm7l2', title: 'Les sept rois',
          cards: [
            { t: 'text', h: 'De Léopold Ier à Philippe', b: '<ol><li><b>Léopold Ier</b> (1831-1865)</li><li><b>Léopold II</b> (1865-1909)</li><li><b>Albert Ier</b> (1909-1934), le « Roi-Chevalier » de 14-18</li><li><b>Léopold III</b> (1934-1951)</li><li><b>Baudouin</b> (1951-1993)</li><li><b>Albert II</b> (1993-2013)</li><li><b>Philippe</b> (depuis le 21 juillet 2013)</li></ol>' },
            { t: 'text', h: 'Des moments marquants', b: '<ul><li><b>Léopold II</b> a possédé le Congo à titre personnel (1885-1908). Le régime y a été d’une grande brutalité, avant que le Congo devienne une colonie belge.</li><li><b>La Question royale</b> : critiqué pour son attitude pendant la Seconde Guerre mondiale, Léopold III gagne un référendum en 1950, mais la Wallonie vote majoritairement contre. Face aux troubles, il cède sa place à Baudouin en 1951.</li><li>En 1990, <b>Baudouin</b> refuse de signer la loi dépénalisant l’avortement. Le gouvernement le déclare « dans l’impossibilité de régner » pendant 36 heures, le temps d’adopter la loi.</li></ul>' },
            { t: 'check', q: 'Qui est le roi des Belges depuis 2013 ?', a: 'Philippe', w: ['Albert II', 'Baudouin', 'Laurent'] },
          ],
        },
        {
          id: 'm7l3', title: 'L’avenir de la monarchie',
          cards: [
            { t: 'text', h: 'Bientôt une reine', b: '<p>Depuis 1991, les femmes peuvent monter sur le trône. L’héritière est la <b>princesse Élisabeth</b>, duchesse de Brabant, née en 2001. Elle devrait devenir la <b>première reine des Belges</b> en titre.</p>' },
            { t: 'fact', b: '<p>Il y a deux fêtes à ne pas confondre : le <b>21 juillet</b> (fête nationale) et le <b>15 novembre</b> (Fête du Roi).</p>' },
            { t: 'fr', b: '<p>Le Président de la République française est <b>élu par les citoyens pour 5 ans</b>, et il a de vrais pouvoirs : il nomme le Premier ministre, peut <b>dissoudre l’Assemblée nationale</b>, préside le Conseil des ministres et décide en matière de défense. C’est l’opposé d’un roi qui « règne sans gouverner ».</p>' },
          ],
        },
      ],
      quiz: [
        { id: 'm7q1', q: 'Que veut dire « le Roi règne mais ne gouverne pas » ?', a: 'Il est chef de l’État, mais ce sont les ministres qui décident et sont responsables', w: ['Il dirige seul le gouvernement', 'Il n’a aucune fonction', 'Il gouverne seulement en temps de guerre'] },
        { id: 'm7q2', q: 'Combien de rois la Belgique a-t-elle connus jusqu’ici ?', a: '7', w: ['5', '6', '9'] },
        { id: 'm7q3', q: 'Quel roi a possédé le Congo à titre personnel ?', a: 'Léopold II', w: ['Léopold Ier', 'Albert Ier', 'Baudouin'] },
        { id: 'm7q4', q: 'Qu’appelle-t-on la « Question royale » ?', a: 'La crise autour du retour de Léopold III après la guerre', w: ['Le choix du premier roi en 1831', 'L’abdication d’Albert II', 'Le débat sur la dotation royale'] },
        { id: 'm7q5', q: 'Quel roi a refusé de signer la loi sur l’avortement en 1990 ?', a: 'Baudouin', w: ['Albert II', 'Philippe', 'Léopold III'] },
        { id: 'm7q6', q: 'Qui est l’héritière du trône ?', a: 'La princesse Élisabeth', w: ['La princesse Astrid', 'La reine Mathilde', 'La princesse Éléonore'] },
        { id: 'm7q7', q: 'Après les élections, quel est le rôle du Roi ?', a: 'Consulter et désigner ceux qui vont tenter de former un gouvernement', w: ['Choisir lui-même les ministres selon ses goûts', 'Compter les votes', 'Aucun rôle'] },
        { id: 'm7q8', ...TF('Le 15 novembre est la fête nationale belge.', false, 'Le 15 novembre est la Fête du Roi ; la fête nationale est le 21 juillet.') },
      ],
    },

    // ------------------------------------------------------------------ M8
    {
      id: 'm8', emoji: '⚖️', title: 'Le Parlement fédéral',
      summary: 'La Chambre, le Sénat et les règles qui protègent chaque communauté.',
      lessons: [
        {
          id: 'm8l1', title: 'La Chambre des représentants',
          cards: [
            { t: 'text', h: 'Le cœur de la démocratie', b: '<p>La <b>Chambre des représentants</b> compte <b>150 députés</b>, élus pour <b>5 ans</b> à la proportionnelle, dans 11 circonscriptions (les 10 provinces et Bruxelles).</p><p>Elle :</p><ul><li>vote les lois et le budget ;</li><li>contrôle le gouvernement (questions, interpellations) ;</li><li>accorde ou retire sa <b>confiance</b> au gouvernement.</li></ul>' },
            { t: 'check', q: 'Combien de députés siègent à la Chambre ?', a: '150', w: ['60', '89', '577'] },
            { t: 'fact', b: '<p>Les députés sont répartis en deux <b>groupes linguistiques</b>, néerlandophone et français. Cette répartition compte pour certains votes importants.</p>' },
          ],
        },
        {
          id: 'm8l2', title: 'Le Sénat',
          cards: [
            { t: 'text', h: 'Une chambre des entités', b: '<p>Depuis 2014, le <b>Sénat</b> compte <b>60 sénateurs</b> qui ne sont plus élus directement :</p><ul><li><b>50</b> sont désignés par les parlements des Communautés et des Régions ;</li><li><b>10</b> sont cooptés, c’est-à-dire choisis par les autres sénateurs.</li></ul><p>Il intervient surtout pour la Constitution et les grandes lois institutionnelles. L’accord de gouvernement de 2025 prévoit de le supprimer à terme, ce qui demande une révision de la Constitution.</p>' },
            { t: 'check', q: 'Comment les sénateurs sont-ils choisis depuis 2014 ?', a: 'Surtout par les parlements des entités fédérées', w: ['Par les citoyens, directement', 'Par le Roi', 'Par tirage au sort'] },
          ],
        },
        {
          id: 'm8l3', title: 'Protéger les minorités',
          cards: [
            { t: 'text', h: 'Les lois spéciales', b: '<p>Pour les sujets institutionnels, il faut une <b>loi à majorité spéciale</b> :</p><ul><li>la majorité dans <b>chaque</b> groupe linguistique ;</li><li>et <b>2/3</b> des votes au total.</li></ul><p>Ainsi, les néerlandophones, majoritaires, ne peuvent pas imposer seuls une réforme aux francophones.</p>' },
            { t: 'text', h: 'La sonnette d’alarme', b: '<p>Si les <b>3/4</b> des membres d’un groupe linguistique estiment qu’un projet de loi menace gravement les relations entre communautés, ils peuvent tirer la <b>sonnette d’alarme</b>. Le projet est suspendu et renvoyé au gouvernement.</p>' },
            { t: 'check', q: 'Que faut-il pour voter une loi à majorité spéciale ?', a: 'Une majorité dans chaque groupe linguistique et 2/3 des votes', w: ['La moitié des votes plus un', 'L’accord du Roi uniquement', 'Un référendum'] },
            { t: 'fr', b: '<p>Le Parlement français compte l’<b>Assemblée nationale</b> (577 députés élus au scrutin majoritaire à deux tours) et le <b>Sénat</b> (348 sénateurs élus indirectement). En cas de désaccord, l’Assemblée a le dernier mot. Il n’existe pas de groupes linguistiques.</p>' },
          ],
        },
      ],
      quiz: [
        { id: 'm8q1', q: 'Pour combien de temps les députés fédéraux sont-ils élus ?', a: '5 ans', w: ['4 ans', '6 ans', '7 ans'] },
        { id: 'm8q2', q: 'Combien de sénateurs compte le Sénat ?', a: '60', w: ['150', '71', '348'] },
        { id: 'm8q3', q: 'Combien de circonscriptions y a-t-il pour élire la Chambre ?', a: '11', w: ['3', '10', '150'] },
        { id: 'm8q4', q: 'Quelle assemblée accorde sa confiance au gouvernement fédéral ?', a: 'La Chambre des représentants', w: ['Le Sénat', 'Le Parlement flamand', 'Le Parlement européen'] },
        { id: 'm8q5', q: 'À quoi sert la « sonnette d’alarme » ?', a: 'À suspendre un projet jugé dangereux pour une communauté', w: ['À appeler les pompiers', 'À commencer une séance', 'À dissoudre le Parlement'] },
        { id: 'm8q6', q: 'Combien de sénateurs sont cooptés ?', a: '10', w: ['50', '20', '0'] },
        { id: 'm8q7', q: 'Pourquoi des lois à majorité spéciale ?', a: 'Pour qu’aucune communauté ne puisse imposer seule une réforme à l’autre', w: ['Pour aller plus vite', 'Pour donner plus de pouvoir au Roi', 'Pour éviter les élections'] },
        { id: 'm8q8', ...TF('Les députés de la Chambre sont répartis en deux groupes linguistiques.', true) },
      ],
    },

    // ------------------------------------------------------------------ M9
    {
      id: 'm9', emoji: '🤝', title: 'Le gouvernement et sa formation',
      summary: 'Pourquoi former un gouvernement prend autant de temps.',
      lessons: [
        {
          id: 'm9l1', title: 'Comment est composé le gouvernement',
          cards: [
            { t: 'text', h: 'Les règles', b: '<ul><li><b>15 ministres maximum</b>, <b>Premier ministre</b> compris.</li><li>Autant de ministres <b>néerlandophones</b> que <b>francophones</b> (le Premier ministre éventuellement excepté).</li><li>Des <b>secrétaires d’État</b> peuvent s’ajouter.</li><li>Le Conseil des ministres décide par <b>consensus</b>, pas par vote.</li></ul>' },
            { t: 'text', h: 'Toujours une coalition', b: '<p>Avec la proportionnelle et des partis séparés par langue, <b>aucun parti n’a la majorité seul</b>. Il faut donc toujours une <b>coalition</b> de plusieurs partis.</p>' },
            { t: 'check', q: 'Pourquoi le gouvernement est-il toujours une coalition ?', a: 'Aucun parti n’obtient seul la majorité', w: ['La Constitution interdit un gouvernement d’un seul parti', 'Le Roi l’exige', 'C’est une règle européenne'] },
            { t: 'fact', b: '<p>Le dernier gouvernement avec un seul parti majoritaire remonte à 1950-1954 (les chrétiens-démocrates du CVP-PSC).</p>' },
          ],
        },
        {
          id: 'm9l2', title: 'La formation, étape par étape',
          cards: [
            { t: 'text', h: 'Le parcours', b: '<ol><li><b>Élections</b>.</li><li>Le Roi <b>consulte</b> les présidents de parti et d’autres personnalités.</li><li>Il nomme un ou plusieurs <b>informateurs</b>, qui explorent les coalitions possibles. D’autres missions peuvent suivre (médiateur, préformateur…).</li><li>Un <b>formateur</b> négocie l’<b>accord de gouvernement</b> et devient en général Premier ministre.</li><li>Les ministres prêtent <b>serment devant le Roi</b>.</li><li>La Chambre vote la <b>confiance</b>.</li></ol>' },
            { t: 'text', h: 'Des records mondiaux', b: '<ul><li><b>541 jours</b> en 2010-2011 avant le gouvernement Di Rupo.</li><li><b>494 jours</b> entre les élections de 2019 et le gouvernement De Croo (2020).</li><li><b>239 jours</b> entre les élections de 2024 et le gouvernement De Wever (février 2025).</li></ul><p>Pendant ce temps, le gouvernement sortant gère les <b>affaires courantes</b>.</p>' },
            { t: 'check', q: 'Qui négocie l’accord de gouvernement et devient souvent Premier ministre ?', a: 'Le formateur', w: ['L’informateur', 'Le Roi', 'Le président de la Chambre'] },
            { t: 'text', h: 'La méfiance constructive', b: '<p>La Chambre ne peut renverser le gouvernement qu’en proposant <b>en même temps</b> un nouveau Premier ministre. C’est la <b>motion de méfiance constructive</b>, qui évite de laisser le pays sans chef de gouvernement.</p>' },
          ],
        },
        {
          id: 'm9l3', title: 'Arizona, Vivaldi, Suédoise…',
          cards: [
            { t: 'text', h: 'Des coalitions avec des surnoms', b: '<p>On surnomme les coalitions d’après les couleurs des partis :</p><ul><li><b>Suédoise</b> (2014-2018, Charles Michel) : les couleurs du drapeau suédois.</li><li><b>Vivaldi</b> (2020-2025, Alexander De Croo) : 7 partis, comme les « quatre saisons ».</li><li><b>Arizona</b> (depuis 2025, Bart De Wever) : N-VA, MR, Les Engagés, Vooruit et CD&amp;V. Leurs couleurs rappellent le drapeau de cet État américain.</li></ul>' },
            { t: 'text', h: 'Les derniers Premiers ministres', b: '<ul><li>Guy Verhofstadt (1999-2008)</li><li>Yves Leterme, Herman Van Rompuy, Yves Leterme (2008-2011)</li><li>Elio Di Rupo (2011-2014)</li><li>Charles Michel (2014-2019)</li><li>Sophie Wilmès (2019-2020), <b>première femme</b> Première ministre</li><li>Alexander De Croo (2020-2025)</li><li><b>Bart De Wever</b> (depuis février 2025), premier Premier ministre issu de la N-VA</li></ul>' },
            { t: 'check', q: 'Qui est devenu Premier ministre en février 2025 ?', a: 'Bart De Wever', w: ['Alexander De Croo', 'Paul Magnette', 'Georges-Louis Bouchez'] },
            { t: 'fr', b: '<p>En France, le <b>Président nomme le Premier ministre</b>, et un gouvernement peut être formé en quelques jours. Mais l’Assemblée peut le renverser par une <b>motion de censure</b>, sans proposer de remplaçant : c’est arrivé au gouvernement Barnier en décembre 2024, une première depuis 1962.</p>' },
          ],
        },
      ],
      quiz: [
        { id: 'm9q1', q: 'Combien de ministres peut compter, au maximum, le gouvernement fédéral (Premier ministre compris) ?', a: '15', w: ['10', '20', '30'] },
        { id: 'm9q2', q: 'Quelle règle s’applique à la composition linguistique du gouvernement ?', a: 'Autant de ministres néerlandophones que francophones', w: ['Deux tiers de néerlandophones', 'Libre choix total', 'Un ministre par province'] },
        { id: 'm9q3', q: 'Quel est le rôle d’un informateur ?', a: 'Explorer les coalitions possibles après les élections', w: ['Annoncer les résultats', 'Diriger le gouvernement', 'Écrire la Constitution'] },
        { id: 'm9q4', q: 'Quel est le record de durée sans nouveau gouvernement (2010-2011) ?', a: '541 jours', w: ['100 jours', '239 jours', '1 000 jours'] },
        { id: 'm9q5', q: 'Quels partis forment la coalition « Arizona » ?', a: 'N-VA, MR, Les Engagés, Vooruit, CD&V', w: ['PS, Ecolo, Groen, PTB', 'MR, Open VLD, N-VA', 'Vlaams Belang et N-VA'] },
        { id: 'm9q6', q: 'Qui a été la première femme Première ministre de Belgique ?', a: 'Sophie Wilmès', w: ['Laurette Onkelinx', 'Hadja Lahbib', 'Joëlle Milquet'] },
        { id: 'm9q7', q: 'Qu’est-ce qu’une motion de méfiance constructive ?', a: 'Renverser le gouvernement en proposant en même temps un nouveau Premier ministre', w: ['Une critique polie au Parlement', 'Une demande de nouvelles élections', 'Un vote du Sénat sur le budget'] },
        { id: 'm9q8', ...TF('Pendant une formation, le gouvernement sortant gère les « affaires courantes ».', true) },
      ],
    },

    // ------------------------------------------------------------------ M10
    {
      id: 'm10', emoji: '🎨', title: 'Les partis politiques',
      summary: 'Des partis séparés par langue, et des présidents très puissants.',
      lessons: [
        {
          id: 'm10l1', title: 'Pas de partis nationaux',
          cards: [
            { t: 'text', h: 'Chacun son camp linguistique', b: '<p>Entre 1968 et 1978, les grands partis se sont scindés en un parti <b>flamand</b> et un parti <b>francophone</b>. Résultat : un Wallon ne peut pas voter pour un parti flamand, et inversement. Seuls les électeurs bruxellois peuvent choisir dans les deux camps.</p><p>Exception : le <b>PTB-PVDA</b> est resté un parti unitaire, présent dans tout le pays.</p>' },
            { t: 'html', h: 'Les familles politiques', b: `
              <table class="tbl">
                <thead><tr><th>Famille</th><th>Francophone</th><th>Flamand</th></tr></thead>
                <tbody>
                  <tr><td>Socialiste</td><td>PS</td><td>Vooruit</td></tr>
                  <tr><td>Libérale</td><td>MR</td><td>Open VLD</td></tr>
                  <tr><td>Centre / chrétienne</td><td>Les Engagés</td><td>CD&amp;V</td></tr>
                  <tr><td>Écologiste</td><td>Ecolo</td><td>Groen</td></tr>
                  <tr><td>Gauche radicale</td><td colspan="2">PTB-PVDA (parti unitaire)</td></tr>
                  <tr><td>Nationaliste flamand</td><td>–</td><td>N-VA, Vlaams Belang</td></tr>
                </tbody>
              </table>` },
            { t: 'check', q: 'Quel parti est resté présent dans tout le pays ?', a: 'Le PTB-PVDA', w: ['Le MR', 'La N-VA', 'Ecolo'] },
          ],
        },
        {
          id: 'm10l2', title: 'Qui est qui ?',
          cards: [
            { t: 'text', h: 'Côté flamand', b: '<ul><li><b>N-VA</b> : nationaliste flamande, de droite, favorable au confédéralisme. C’est le parti de Bart De Wever.</li><li><b>Vlaams Belang</b> : extrême droite, veut l’indépendance de la Flandre. Figure connue : Tom Van Grieken.</li><li><b>Vooruit</b> (anciennement sp.a) : social-démocrate. Figure connue : Conner Rousseau.</li><li><b>CD&amp;V</b> : chrétien-démocrate. Figure connue : Sammy Mahdi.</li><li><b>Open VLD</b> : libéral. <b>Groen</b> : écologiste.</li></ul>' },
            { t: 'text', h: 'Côté francophone', b: '<ul><li><b>MR</b> : libéral, centre-droit. Figure connue : Georges-Louis Bouchez.</li><li><b>PS</b> : socialiste. Figure connue : Paul Magnette.</li><li><b>Les Engagés</b> (anciennement cdH, rebaptisé en 2022) : centre. Figure connue : Maxime Prévot.</li><li><b>Ecolo</b> : écologiste. <b>DéFI</b> : parti francophone surtout bruxellois.</li><li><b>PTB</b> : gauche radicale. Figure connue : Raoul Hedebouw.</li></ul><p><small>Les présidents de parti changent souvent : situation 2025.</small></p>' },
            { t: 'check', q: 'Quel est l’ancien nom des Engagés ?', a: 'cdH', w: ['PSC', 'FDF', 'sp.a'] },
          ],
        },
        {
          id: 'm10l3', title: 'Particratie et cordon sanitaire',
          cards: [
            { t: 'text', h: 'La particratie', b: '<p>En Belgique, les <b>présidents de parti</b> sont souvent plus puissants que les ministres : ce sont eux qui négocient les coalitions et choisissent qui devient ministre. On parle de <b>particratie</b>.</p>' },
            { t: 'text', h: 'Le cordon sanitaire', b: '<p>Depuis 1989, les autres partis s’engagent à ne jamais gouverner avec l’extrême droite flamande (Vlaams Blok, devenu <b>Vlaams Belang</b> en 2004). C’est le <b>cordon sanitaire</b>.</p><p>Côté francophone, les médias appliquent aussi un <b>cordon médiatique</b> : pas d’interview en direct pour l’extrême droite.</p>' },
            {
              t: 'html', h: 'Sièges à la Chambre (élections 2024)', b: `
              <div class="bars">
                ${[['N-VA', 24], ['Vlaams Belang', 20], ['MR', 20], ['PS', 16], ['PTB-PVDA', 15], ['Les Engagés', 14], ['Vooruit', 13], ['CD&V', 11], ['Open VLD', 7], ['Groen', 6], ['Ecolo', 3], ['DéFI', 1]]
                  .map(([n, v]) => `<div class="bar-row"><span>${n.replace('&', '&amp;')}</span><div class="bar"><i style="width:${(v / 24) * 100}%"></i></div><b>${v}</b></div>`).join('')}
              </div><p class="small muted">Total : 150 sièges. La coalition Arizona en réunit 82.</p>` },
            { t: 'fr', b: '<p>En France, les partis sont <b>nationaux</b> (Renaissance, Rassemblement national, LFI, Les Républicains, PS, Les Écologistes…). Il n’y a pas de cordon sanitaire officiel, mais un « <b>front républicain</b> » : des candidats se retirent au second tour pour faire barrage à l’extrême droite.</p>' },
          ],
        },
      ],
      quiz: [
        { id: 'm10q1', q: 'Quel parti a obtenu le plus de sièges à la Chambre en 2024 ?', a: 'La N-VA', w: ['Le Vlaams Belang', 'Le MR', 'Le PS'] },
        { id: 'm10q2', q: 'Qu’est-ce que le cordon sanitaire ?', a: 'L’engagement de ne pas gouverner avec l’extrême droite', w: ['Une règle d’hygiène au Parlement', 'Une frontière entre Régions', 'Une loi sur la santé'] },
        { id: 'm10q3', q: 'Quel est le parti socialiste flamand ?', a: 'Vooruit', w: ['CD&V', 'Groen', 'Open VLD'] },
        { id: 'm10q4', q: 'Quel est le parti libéral francophone ?', a: 'Le MR', w: ['Le PS', 'Ecolo', 'Les Engagés'] },
        { id: 'm10q5', q: 'Que désigne la « particratie » ?', a: 'Le grand pouvoir des présidents de parti', w: ['Un parti unique', 'Le vote obligatoire', 'Les partis interdits'] },
        { id: 'm10q6', q: 'Quel parti flamand veut l’indépendance de la Flandre et est visé par le cordon sanitaire ?', a: 'Le Vlaams Belang', w: ['La N-VA', 'Le CD&V', 'Groen'] },
        { id: 'm10q7', q: 'Un électeur de Liège peut-il voter pour la N-VA aux élections fédérales ?', a: 'Non, les partis flamands ne se présentent pas en Wallonie', w: ['Oui, partout', 'Oui, seulement s’il parle néerlandais', 'Oui, une fois sur deux'] },
        { id: 'm10q8', q: 'Combien de sièges la coalition Arizona réunit-elle à la Chambre ?', a: '82', w: ['76', '100', '150'] },
      ],
    },

    // ------------------------------------------------------------------ M11
    {
      id: 'm11', emoji: '🗳️', title: 'Les élections',
      summary: 'Vote obligatoire, proportionnelle et méthode D’Hondt.',
      lessons: [
        {
          id: 'm11l1', title: 'Le vote obligatoire',
          cards: [
            { t: 'text', h: 'Aller voter, c’est obligatoire', b: '<p>En Belgique, chaque citoyen de <b>18 ans</b> ou plus doit se présenter au bureau de vote (aux élections européennes, dès <b>16 ans</b> depuis 2024). On peut voter blanc, mais il faut y aller. Les amendes sont prévues par la loi, mais rarement appliquées.</p>' },
            { t: 'fact', b: '<p>Depuis 2024, la <b>Flandre</b> a supprimé l’obligation de vote pour les élections <b>communales et provinciales</b>. Elle reste obligatoire pour les élections fédérales, régionales et européennes.</p>' },
            { t: 'check', q: 'À partir de quel âge peut-on voter aux élections européennes en Belgique (depuis 2024) ?', a: '16 ans', w: ['18 ans', '21 ans', '14 ans'] },
          ],
        },
        {
          id: 'm11l2', title: 'La proportionnelle et D’Hondt',
          cards: [
            { t: 'text', h: 'Des sièges selon les voix', b: '<p>Les sièges sont répartis <b>à la proportionnelle</b> dans chaque circonscription : un parti qui obtient 20 % des voix obtient à peu près 20 % des sièges. Il faut au moins <b>5 %</b> des voix dans la circonscription pour avoir un siège.</p><p>Le calcul se fait avec la <b>méthode D’Hondt</b>.</p>' },
            {
              t: 'html', h: 'D’Hondt en exemple : 5 sièges', b: `
              <p class="small">On divise les voix de chaque liste par 1, 2, 3… et on attribue les sièges aux 5 plus grands résultats.</p>
              <table class="tbl">
                <thead><tr><th></th><th>÷1</th><th>÷2</th><th>÷3</th></tr></thead>
                <tbody>
                  <tr><td>Liste A</td><td><b>10 000</b></td><td><b>5 000</b></td><td><b>3 333</b></td></tr>
                  <tr><td>Liste B</td><td><b>6 000</b></td><td><b>3 000</b></td><td>2 000</td></tr>
                  <tr><td>Liste C</td><td>2 500</td><td>1 250</td><td>833</td></tr>
                </tbody>
              </table>
              <p class="small">Les 5 plus grands nombres (en gras) donnent 3 sièges à A, 2 à B et 0 à C.</p>` },
            { t: 'check', q: 'Dans cet exemple, combien de sièges obtient la liste A ?', a: '3', w: ['2', '4', '5'] },
            { t: 'text', h: 'Le vote de préférence', b: '<p>On peut voter pour une liste entière (case de tête) ou pour un ou plusieurs <b>candidats de la même liste</b>. Les voix de préférence aident les candidats à être élus. Les grands noms en tête de liste servent de <b>locomotives</b>.</p>' },
          ],
        },
        {
          id: 'm11l3', title: 'Le calendrier électoral',
          cards: [
            { t: 'text', h: 'Quand vote-t-on ?', b: '<ul><li><b>Fédéral, régional et européen</b> : le même jour, tous les <b>5 ans</b> (2014, 2019, 2024 ; prochaine fois en 2029).</li><li><b>Communal et provincial</b> : tous les <b>6 ans</b>, en octobre (2018, 2024 ; prochaine fois en 2030).</li></ul><p>Les citoyens européens peuvent voter aux élections communales et européennes. Les autres étrangers peuvent voter aux communales après 5 ans de résidence.</p>' },
            { t: 'check', q: 'Tous les combien d’années vote-t-on pour les communes ?', a: '6 ans', w: ['4 ans', '5 ans', '7 ans'] },
            { t: 'fr', b: '<p>En France, le vote <b>n’est pas obligatoire</b> et l’abstention est souvent élevée. Les députés sont élus au <b>scrutin majoritaire à deux tours</b> : un seul élu par circonscription. Un parti peut ainsi obtenir beaucoup de sièges avec environ un tiers des voix, ce qui est impossible avec la proportionnelle belge.</p>' },
          ],
        },
      ],
      quiz: [
        { id: 'm11q1', q: 'Quel est le seuil électoral pour obtenir un siège dans une circonscription ?', a: '5 %', w: ['1 %', '10 %', '50 %'] },
        { id: 'm11q2', q: 'Quelle méthode sert à répartir les sièges en Belgique ?', a: 'La méthode D’Hondt', w: ['Le scrutin majoritaire à deux tours', 'Le tirage au sort', 'La méthode Borda'] },
        { id: 'm11q3', q: 'Peut-on voter pour des candidats de listes différentes ?', a: 'Non, uniquement des candidats d’une même liste', w: ['Oui, sans limite', 'Oui, deux listes maximum', 'Oui, à Bruxelles seulement'] },
        { id: 'm11q4', q: 'Quand ont eu lieu les dernières élections fédérales ?', a: 'En juin 2024', w: ['En mai 2019', 'En octobre 2022', 'En juin 2025'] },
        { id: 'm11q5', q: 'Où le vote n’est-il plus obligatoire pour les communales ?', a: 'En Flandre', w: ['En Wallonie', 'À Bruxelles', 'Partout'] },
        { id: 'm11q6', q: 'Qu’est-ce que la « proportionnelle » ?', a: 'Les sièges sont répartis selon le pourcentage de voix', w: ['Le gagnant prend tous les sièges', 'Chaque parti a le même nombre de sièges', 'Les sièges dépendent de l’âge des candidats'] },
        { id: 'm11q7', q: 'Un citoyen européen vivant en Belgique peut voter…', a: 'aux élections communales et européennes', w: ['à toutes les élections', 'à aucune élection', 'uniquement aux élections fédérales'] },
        { id: 'm11q8', ...TF('En Belgique, voter blanc est autorisé.', true, 'L’obligation est de se présenter, pas de choisir un parti.') },
      ],
    },

    // ------------------------------------------------------------------ M12
    {
      id: 'm12', emoji: '🏙️', title: 'Bruxelles, provinces et communes',
      summary: 'La capitale bilingue et les pouvoirs les plus proches des citoyens.',
      lessons: [
        {
          id: 'm12l1', title: 'Bruxelles, une région à part',
          cards: [
            { t: 'text', h: 'La capitale de tout le monde', b: '<p>La Région de Bruxelles-Capitale compte <b>19 communes</b> et environ <b>1,2 million d’habitants</b>. Elle est officiellement <b>bilingue</b>, majoritairement francophone, et très internationale.</p><p>La « Ville de Bruxelles » n’est que l’une des 19 communes.</p>' },
            { t: 'text', h: 'Protéger la minorité flamande', b: '<p>Le <b>Parlement bruxellois</b> compte 89 membres : <b>72 francophones</b> et <b>17 néerlandophones</b>. Le gouvernement bruxellois compte autant de ministres de chaque langue (hors ministre-président).</p><p>C’est le miroir du système fédéral : au fédéral, ce sont les francophones, minoritaires, qui sont protégés ; à Bruxelles, ce sont les néerlandophones.</p>' },
            { t: 'check', q: 'Combien de communes compte la Région bruxelloise ?', a: '19', w: ['1', '10', '35'] },
          ],
        },
        {
          id: 'm12l2', title: 'Les dix provinces',
          cards: [
            { t: 'text', h: '5 + 5', b: '<p><b>Flandre</b> : Anvers, Limbourg, Flandre-Orientale, Flandre-Occidentale, Brabant flamand.</p><p><b>Wallonie</b> : Hainaut, Liège, Luxembourg, Namur, Brabant wallon.</p><p>Bruxelles ne fait partie d’aucune province.</p>' },
            { t: 'text', h: 'Un rôle qui diminue', b: '<p>Chaque province a un <b>gouverneur</b> (nommé), un <b>conseil provincial</b> (élu) et un collège. Elles gèrent par exemple des écoles provinciales ou des routes secondaires. Leur rôle se réduit et leur suppression est régulièrement discutée.</p>' },
            { t: 'check', q: 'Quelle province n’est pas wallonne ?', a: 'Le Limbourg', w: ['Le Luxembourg', 'Namur', 'Le Hainaut'] },
            { t: 'fact', b: '<p>Il existe une province belge de <b>Luxembourg</b> (chef-lieu : Arlon) et un pays voisin, le Grand-Duché de Luxembourg. À ne pas confondre !</p>' },
          ],
        },
        {
          id: 'm12l3', title: 'La commune',
          cards: [
            { t: 'text', h: 'Le pouvoir le plus proche', b: '<p>La Belgique compte environ <b>565 communes</b> depuis les fusions de 2025 (il y en avait 2 359 avant la grande fusion de 1977).</p><p>Une commune, c’est :</p><ul><li>un <b>conseil communal</b>, élu pour 6 ans ;</li><li>un <b>bourgmestre</b> (le maire) et des <b>échevins</b> (ses adjoints), qui forment le collège ;</li><li>un <b>CPAS</b>, le centre public d’action sociale.</li></ul>' },
            { t: 'text', h: 'Ce qu’elle fait', b: '<p>L’état civil (naissances, mariages, cartes d’identité), la propreté, les écoles communales, les voiries locales, la <b>police locale</b> (organisée en zones de police) et l’aide sociale avec le CPAS.</p>' },
            { t: 'check', q: 'Comment appelle-t-on le maire en Belgique ?', a: 'Le bourgmestre', w: ['Le gouverneur', 'L’échevin', 'Le préfet'] },
            { t: 'fr', b: '<p>En France, le <b>maire</b> est élu par le conseil municipal. Le pays compte près de <b>35 000 communes</b>, beaucoup plus qu’en Belgique. Dans chaque département, un <b>préfet</b>, nommé par l’État, représente le gouvernement.</p>' },
          ],
        },
      ],
      quiz: [
        { id: 'm12q1', q: 'Combien de membres compte le Parlement bruxellois ?', a: '89', w: ['150', '60', '124'] },
        { id: 'm12q2', q: 'Combien de sièges sont réservés aux néerlandophones au Parlement bruxellois ?', a: '17', w: ['44', '72', '5'] },
        { id: 'm12q3', q: 'Combien de provinces compte la Belgique ?', a: '10', w: ['9', '11', '19'] },
        { id: 'm12q4', q: 'Que fait un échevin ?', a: 'Il est membre du collège communal, adjoint du bourgmestre', w: ['Il dirige une province', 'Il juge les affaires civiles', 'Il représente le Roi'] },
        { id: 'm12q5', q: 'Que signifie CPAS ?', a: 'Centre public d’action sociale', w: ['Conseil provincial d’administration sociale', 'Comité permanent des affaires de sécurité', 'Caisse publique d’assurance santé'] },
        { id: 'm12q6', q: 'Combien de communes y avait-il avant la grande fusion de 1977 ?', a: 'Environ 2 359', w: ['Environ 600', 'Environ 10 000', 'Environ 35 000'] },
        { id: 'm12q7', q: 'Quel est le chef-lieu de la province de Luxembourg ?', a: 'Arlon', w: ['Bastogne', 'Luxembourg-Ville', 'Namur'] },
        { id: 'm12q8', ...TF('Bruxelles fait partie de la province de Brabant flamand.', false, 'Depuis 1995, Bruxelles ne fait partie d’aucune province.') },
      ],
    },

    // ------------------------------------------------------------------ M13
    {
      id: 'm13', emoji: '<span class="flag flag-eu" role="img" aria-label="Europe"></span>', title: 'La Belgique dans l’Europe et le monde',
      summary: 'Membre fondateur de l’Europe, siège des institutions, et un passé colonial.',
      lessons: [
        {
          id: 'm13l1', title: 'Au cœur de l’Europe',
          cards: [
            { t: 'text', h: 'Membre fondateur', b: '<ul><li><b>Benelux</b> (1944) avec les Pays-Bas et le Luxembourg.</li><li><b>OTAN</b> (1949) : membre fondateur.</li><li><b>CECA</b> (1951) puis <b>CEE</b> (traité de Rome, 1957) : l’ancêtre de l’Union européenne.</li><li>L’<b>euro</b> depuis 1999 (pièces et billets en 2002).</li></ul>' },
            { t: 'text', h: 'Bruxelles, capitale de l’Europe', b: '<p>Bruxelles accueille la <b>Commission européenne</b>, le <b>Conseil de l’UE</b>, le <b>Conseil européen</b>, une partie du <b>Parlement européen</b> (les séances plénières ont lieu surtout à Strasbourg) et le siège de l’<b>OTAN</b>.</p>' },
            { t: 'check', q: 'Quelle organisation militaire a son siège à Bruxelles ?', a: 'L’OTAN', w: ['L’ONU', 'L’OSCE', 'Interpol'] },
            { t: 'fact', b: '<p>Deux Belges ont présidé le <b>Conseil européen</b> : Herman Van Rompuy, le premier président permanent (2009-2014), et Charles Michel (2019-2024).</p>' },
          ],
        },
        {
          id: 'm13l2', title: 'La Belgique en Europe aujourd’hui',
          cards: [
            { t: 'text', h: 'Chiffres clés', b: '<ul><li><b>22 députés européens</b> belges (élus en 2024).</li><li>Présidence du Conseil de l’UE au premier semestre 2024.</li><li>Commissaire européenne belge depuis 2024 : <b>Hadja Lahbib</b>.</li></ul>' },
            { t: 'text', h: 'Une politique étrangère à plusieurs voix', b: '<p>Comme les entités fédérées ont leurs propres relations internationales, la Belgique doit d’abord se mettre d’accord en interne avant de parler d’une seule voix à Bruxelles ou à l’ONU.</p>' },
            { t: 'check', q: 'Combien de députés européens la Belgique élit-elle ?', a: '22', w: ['10', '50', '96'] },
          ],
        },
        {
          id: 'm13l3', title: 'Le passé colonial',
          cards: [
            { t: 'text', h: 'Congo, Rwanda, Burundi', b: '<p>Après la période de <b>Léopold II</b>, le Congo devient une <b>colonie belge</b> (1908-1960). Après la Première Guerre mondiale, la Belgique administre aussi le <b>Rwanda</b> et le <b>Burundi</b>.</p><p>Le Congo devient indépendant le <b>30 juin 1960</b>.</p>' },
            { t: 'text', h: 'Une mémoire qui évolue', b: '<ul><li>En 2002, la Belgique reconnaît une <b>responsabilité morale</b> dans l’assassinat de Patrice Lumumba, Premier ministre du Congo, en 1961.</li><li>En 2020, le roi Philippe exprime ses <b>plus profonds regrets</b> pour les blessures du passé colonial.</li><li>En 2022, la Belgique restitue à sa famille une dent de Lumumba, seul reste de son corps.</li></ul>' },
            { t: 'check', q: 'Quand le Congo est-il devenu indépendant ?', a: 'Le 30 juin 1960', w: ['Le 21 juillet 1831', 'Le 4 octobre 1908', 'Le 1er janvier 1993'] },
            { t: 'fr', b: '<p>La France est aussi un membre fondateur de l’Europe, et le Parlement européen siège à <b>Strasbourg</b>. Contrairement à la Belgique, la France possède l’arme nucléaire et un <b>siège permanent au Conseil de sécurité de l’ONU</b>.</p>' },
          ],
        },
      ],
      quiz: [
        { id: 'm13q1', q: 'Avec quels pays la Belgique forme-t-elle le Benelux ?', a: 'Les Pays-Bas et le Luxembourg', w: ['La France et l’Allemagne', 'Le Danemark et la Norvège', 'La Suisse et l’Autriche'] },
        { id: 'm13q2', q: 'En quelle année a été signé le traité de Rome ?', a: '1957', w: ['1944', '1992', '2002'] },
        { id: 'm13q3', q: 'Qui a été le premier président permanent du Conseil européen ?', a: 'Herman Van Rompuy', w: ['Charles Michel', 'Guy Verhofstadt', 'Jean-Claude Juncker'] },
        { id: 'm13q4', q: 'Où ont lieu la plupart des séances plénières du Parlement européen ?', a: 'À Strasbourg', w: ['À Bruxelles', 'À Luxembourg', 'À Francfort'] },
        { id: 'm13q5', q: 'Quels territoires la Belgique a-t-elle administrés en Afrique ?', a: 'Le Congo, le Rwanda et le Burundi', w: ['Le Sénégal et le Mali', 'L’Angola et le Mozambique', 'Le Kenya et l’Ouganda'] },
        { id: 'm13q6', q: 'Quelle personnalité congolaise est au centre d’une reconnaissance de responsabilité morale belge (2002) ?', a: 'Patrice Lumumba', w: ['Mobutu Sese Seko', 'Joseph Kabila', 'Moïse Tshombe'] },
        { id: 'm13q7', q: 'Depuis quand les pièces et billets en euros circulent-ils en Belgique ?', a: '2002', w: ['1957', '1992', '2010'] },
        { id: 'm13q8', ...TF('La Belgique est un membre fondateur de l’OTAN.', true) },
      ],
    },

    // ------------------------------------------------------------------ BONUS
    {
      id: 'mfr', bonus: true, emoji: '<span class="flag flag-fr" role="img" aria-label="France"></span>', title: 'Bonus · Belgique et France, le grand comparatif',
      summary: 'Deux systèmes voisins, très différents. Tout est rangé en deux colonnes pour ne jamais les confondre.',
      lessons: [
        {
          id: 'mfrl1', title: 'Chef de l’État et gouvernement',
          cards: [
            {
              t: 'html', h: 'Côte à côte', b: `
              <table class="tbl compare">
                <thead><tr><th></th><th><span class="flag flag-be"></span> Belgique</th><th><span class="flag flag-fr"></span> France</th></tr></thead>
                <tbody>
                  <tr><td>Régime</td><td>Monarchie parlementaire</td><td>République semi-présidentielle</td></tr>
                  <tr><td>Chef de l’État</td><td>Roi, héréditaire, sans pouvoir propre</td><td>Président élu pour 5 ans, puissant</td></tr>
                  <tr><td>Chef du gouvernement</td><td>Premier ministre issu d’une longue négociation entre partis</td><td>Premier ministre nommé par le Président</td></tr>
                  <tr><td>Renverser le gouvernement</td><td>Méfiance constructive (il faut un remplaçant)</td><td>Motion de censure (sans remplaçant)</td></tr>
                </tbody>
              </table>` },
            { t: 'check', q: 'Dans quel pays le chef de l’État est-il élu par les citoyens ?', a: 'En France', w: ['En Belgique', 'Dans les deux', 'Dans aucun'] },
            { t: 'key', b: '<p>En Belgique, le pouvoir est <b>partagé et négocié</b>. En France, il est <b>concentré</b> autour du Président.</p>' },
          ],
        },
        {
          id: 'mfrl2', title: 'Parlement et élections',
          cards: [
            {
              t: 'html', h: 'Côte à côte', b: `
              <table class="tbl compare">
                <thead><tr><th></th><th><span class="flag flag-be"></span> Belgique</th><th><span class="flag flag-fr"></span> France</th></tr></thead>
                <tbody>
                  <tr><td>Chambre principale</td><td>Chambre : 150 députés</td><td>Assemblée nationale : 577 députés</td></tr>
                  <tr><td>Mode de scrutin</td><td>Proportionnelle (D’Hondt)</td><td>Majoritaire à deux tours</td></tr>
                  <tr><td>Vote</td><td>Obligatoire</td><td>Libre</td></tr>
                  <tr><td>Partis</td><td>Séparés par langue</td><td>Nationaux</td></tr>
                  <tr><td>Gouvernement</td><td>Toujours une coalition</td><td>Souvent un camp dominant</td></tr>
                </tbody>
              </table>` },
            { t: 'check', q: 'Dans quel pays utilise-t-on la méthode D’Hondt pour élire les députés nationaux ?', a: 'En Belgique', w: ['En France', 'Dans les deux', 'Dans aucun'] },
          ],
        },
        {
          id: 'mfrl3', title: 'Territoire et langues',
          cards: [
            {
              t: 'html', h: 'Côte à côte', b: `
              <table class="tbl compare">
                <thead><tr><th></th><th><span class="flag flag-be"></span> Belgique</th><th><span class="flag flag-fr"></span> France</th></tr></thead>
                <tbody>
                  <tr><td>Type d’État</td><td>Fédéral</td><td>Unitaire décentralisé</td></tr>
                  <tr><td>Langues officielles</td><td>Néerlandais, français, allemand</td><td>Français</td></tr>
                  <tr><td>Entités</td><td>Communautés et Régions avec des parlements qui votent des décrets</td><td>Régions et départements, sans pouvoir de faire la loi</td></tr>
                  <tr><td>Communes</td><td>Environ 565, avec un bourgmestre</td><td>Près de 35 000, avec un maire</td></tr>
                  <tr><td>Fête nationale</td><td>21 juillet</td><td>14 juillet</td></tr>
                </tbody>
              </table>` },
            { t: 'check', q: 'Dans quel pays les régions peuvent-elles voter des textes ayant force de loi ?', a: 'En Belgique', w: ['En France', 'Dans les deux', 'Dans aucun'] },
          ],
        },
      ],
      quiz: [
        { id: 'mfrq1', q: 'En France, qui nomme le Premier ministre ?', a: 'Le Président de la République', w: ['Le Roi', 'Le Sénat', 'Les présidents de parti'] },
        { id: 'mfrq2', q: 'En Belgique, qui est le chef de l’État ?', a: 'Le Roi', w: ['Le Premier ministre', 'Le président de la Chambre', 'Le président de la République'] },
        { id: 'mfrq3', q: 'Combien de députés compte l’Assemblée nationale française ?', a: '577', w: ['150', '348', '89'] },
        { id: 'mfrq4', q: 'Dans quel pays le vote est-il obligatoire ?', a: 'En Belgique', w: ['En France', 'Dans les deux', 'Dans aucun'] },
        { id: 'mfrq5', q: 'Quel pays est un État fédéral ?', a: 'La Belgique', w: ['La France', 'Les deux', 'Aucun'] },
        { id: 'mfrq6', q: 'Quel mode de scrutin utilise la France pour élire ses députés ?', a: 'Majoritaire à deux tours', w: ['Proportionnelle D’Hondt', 'Tirage au sort', 'Vote par les régions'] },
        { id: 'mfrq7', q: 'Quel pays a le plus de communes ?', a: 'La France (près de 35 000)', w: ['La Belgique (environ 565)', 'Ils en ont autant', 'Aucun des deux n’a de communes'] },
        { id: 'mfrq8', q: 'Comment l’Assemblée française peut-elle renverser le gouvernement ?', a: 'Par une motion de censure, sans devoir proposer de remplaçant', w: ['Par une méfiance constructive', 'Elle ne peut pas', 'Par un vote du Roi'] },
      ],
    },
  ],
};
