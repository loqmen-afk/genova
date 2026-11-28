// Parcours « L'art du débat et du bon comportement » (adab), à partir du Coran et de la Sunna.
// - Les versets sont donnés en traduction approchée du sens, avec leur référence (sourate:verset).
// - Les hadiths sont cités avec leur source principale.
// - Les explications des savants sont des RÉSUMÉS (pas des citations mot à mot), avec leur auteur.
// - Les vidéos sont des liens de recherche YouTube : ils mènent toujours à des résultats à jour.

const TF = (q, vrai, x) => ({ q, a: vrai ? 'Vrai' : 'Faux', w: [vrai ? 'Faux' : 'Vrai'], x });
const yt = (q) => `https://www.youtube.com/results?search_query=${encodeURIComponent(q)}`;
const videos = (titre, liens) => ({
  t: 'html', h: '🎥 Pour aller plus loin',
  b: `<p class="small muted">${titre}</p><ul class="video-links">${liens.map(([label, q]) =>
    `<li><a href="${yt(q)}" target="_blank" rel="noopener">▶ ${label}</a></li>`).join('')}</ul>
    <p class="small muted">Liens de recherche YouTube : choisis une vidéo d’un enseignant que tu connais et en qui tu as confiance.</p>`,
});
const ayah = (ref, txt) => `<blockquote class="ayah"><p>${txt}</p><cite>Coran, ${ref} (traduction approchée du sens)</cite></blockquote>`;
const hadith = (src, txt) => `<blockquote class="hadith"><p>${txt}</p><cite>${src}</cite></blockquote>`;

export default {
  id: 'adab',
  title: 'L’art du débat et du bon comportement',
  emoji: '🕊️',
  theme: 'adab',
  tagline: 'Débattre avec sagesse, garder son calme et bien parler aux autres, à la lumière du Coran et de la Sunna.',
  updated: 'Sources : Coran, hadiths authentiques, tafsir d’Ibn Kathir et d’Ibn Abbas (résumés)',
  finalExam: { count: 20 },
  parts: [
    { id: 'p1', title: 'Partie 1 · Le bon caractère', modules: ['d1', 'd2', 'd3'], bilan: { id: 'bilan1', title: 'Bilan 1 · Le bon caractère', count: 10 } },
    { id: 'p2', title: 'Partie 2 · L’art du débat', modules: ['d4', 'd5', 'd6'], bilan: { id: 'bilan2', title: 'Bilan 2 · L’art du débat', count: 10 } },
    { id: 'p3', title: 'Partie 3 · Au quotidien', modules: ['d7', 'd8'], bilan: { id: 'bilan3', title: 'Bilan 3 · Au quotidien', count: 10 } },
  ],
  modules: [
    // ------------------------------------------------------------------ D1
    {
      id: 'd1', emoji: '🌱', title: 'Le bon caractère, le cœur de la religion',
      summary: 'Pourquoi le comportement avec les autres pèse si lourd.',
      lessons: [
        {
          id: 'd1l1', title: 'Le Prophète ﷺ, un caractère immense',
          cards: [
            { t: 'html', h: 'Un éloge venu du Ciel', b: ayah('68:4', 'Et tu es certes d’un caractère éminent.') },
            { t: 'text', h: 'Ce que disent les savants', b: '<p>D’après le tafsir d’<b>Ibn Kathir</b> (résumé), ce verset signifie que le Prophète ﷺ appliquait le Coran dans sa conduite : ses paroles et ses actes reflétaient ce que le Coran ordonne. Quand on a interrogé <b>Aïcha</b> sur son caractère, elle a répondu : « Son caractère était le Coran » (rapporté par Muslim).</p>' },
            { t: 'html', h: 'Le but de sa mission', b: hadith('Rapporté par Ahmad et al-Bukhari dans al-Adab al-Mufrad', 'Je n’ai été envoyé que pour parfaire les nobles caractères.') },
            { t: 'check', q: 'Selon Aïcha, quel était le caractère du Prophète ﷺ ?', a: 'Le Coran', w: ['La sévérité', 'Le silence total', 'La colère juste'] },
          ],
        },
        {
          id: 'd1l2', title: 'Le meilleur caractère, la meilleure foi',
          cards: [
            { t: 'html', h: 'La foi se voit dans le comportement', b: hadith('Rapporté par Abu Dawud (4682) et at-Tirmidhi (1162)', 'Les croyants dont la foi est la plus complète sont ceux qui ont le meilleur caractère.') },
            { t: 'html', h: 'Le poids dans la balance', b: hadith('Rapporté par at-Tirmidhi (2002) et Abu Dawud', 'Rien n’est plus lourd dans la balance du croyant, le Jour de la Résurrection, qu’un bon caractère.') },
            { t: 'key', b: '<p>Prier, jeûner et connaître beaucoup de choses ne suffit pas : <b>la manière de traiter les gens</b> fait partie de la foi elle-même.</p>' },
            { t: 'check', q: 'Qu’est-ce qui pèse le plus lourd dans la balance du croyant selon le hadith ?', a: 'Le bon caractère', w: ['La richesse', 'Le nombre de débats gagnés', 'La force physique'] },
          ],
        },
        {
          id: 'd1l3', title: 'Le sourire et la parole bonne',
          cards: [
            { t: 'html', h: 'Des gestes simples', b: hadith('Rapporté par at-Tirmidhi (1956)', 'Ton sourire à ton frère est une aumône.') + hadith('Rapporté par al-Bukhari et Muslim', 'La bonne parole est une aumône.') },
            { t: 'fact', b: '<p>Dans l’islam, même un sourire ou une parole aimable est récompensé comme un don. Le bon comportement n’est pas une politesse en plus : c’est une <b>adoration</b>.</p>' },
            { t: 'check', q: 'Selon le hadith, que vaut un sourire à son frère ?', a: 'Une aumône', w: ['Rien', 'Une faiblesse', 'Une obligation légale'] },
            videos('Des rappels sur le bon caractère en islam :', [
              ['Le bon comportement en islam', 'le bon comportement en islam rappel'],
              ['Le caractère du Prophète ﷺ', 'le caractère du prophète muhammad akhlaq'],
            ]),
          ],
        },
      ],
      quiz: [
        { id: 'd1q1', q: 'Quel verset décrit le caractère éminent du Prophète ﷺ ?', a: 'Sourate al-Qalam (68:4)', w: ['Sourate al-Fatiha (1:1)', 'Sourate al-Baqara (2:255)', 'Sourate an-Nas (114:1)'] },
        { id: 'd1q2', q: 'Pour quelle raison le Prophète ﷺ dit-il avoir été envoyé ?', a: 'Pour parfaire les nobles caractères', w: ['Pour gagner tous les débats', 'Pour devenir roi', 'Pour punir les gens'] },
        { id: 'd1q3', q: 'Qui sont les croyants à la foi la plus complète ?', a: 'Ceux qui ont le meilleur caractère', w: ['Ceux qui parlent le plus fort', 'Ceux qui ont le plus d’arguments', 'Ceux qui ne parlent à personne'] },
        { id: 'd1q4', q: 'Qui a dit « Son caractère était le Coran » ?', a: 'Aïcha', w: ['Abu Bakr', 'Ibn Kathir', 'Omar'] },
        { id: 'd1q5', q: 'Selon le hadith, la bonne parole est…', a: 'une aumône', w: ['inutile', 'réservée aux savants', 'une faiblesse'] },
        { id: 'd1q6', q: 'Qui a écrit un célèbre tafsir (explication du Coran) au XIVe siècle ?', a: 'Ibn Kathir', w: ['Ibn Battuta', 'Ibn Khaldoun', 'Ibn Sina'] },
        { id: 'd1q7', ...TF('Dans l’islam, le bon comportement envers les gens fait partie de la foi.', true) },
        { id: 'd1q8', ...TF('Un sourire n’a aucune valeur religieuse.', false, 'Le Prophète ﷺ a dit que le sourire à son frère est une aumône.') },
      ],
    },

    // ------------------------------------------------------------------ D2
    {
      id: 'd2', emoji: '🗣️', title: 'Maîtriser sa langue',
      summary: 'Bien parler ou se taire, éviter la moquerie, la médisance et les insultes.',
      lessons: [
        {
          id: 'd2l1', title: 'Dire du bien ou se taire',
          cards: [
            { t: 'html', h: 'La règle d’or de la parole', b: hadith('Rapporté par al-Bukhari (6018) et Muslim (47)', 'Que celui qui croit en Allah et au Jour dernier dise du bien ou qu’il se taise.') },
            { t: 'html', h: 'Choisir les meilleurs mots', b: ayah('17:53', 'Et dis à Mes serviteurs de prononcer les meilleures paroles, car le Diable sème la discorde entre eux.') },
            { t: 'text', h: 'L’explication', b: '<p>D’après <b>Ibn Kathir</b> (résumé), Allah ordonne ici de choisir les paroles les plus belles et les plus douces dans les discussions, car une parole dure ouvre la porte au Diable, qui transforme les mots en disputes, puis en inimitié.</p>' },
            { t: 'check', q: 'Que conseille le hadith si on n’a rien de bien à dire ?', a: 'Se taire', w: ['Parler plus fort', 'Se moquer gentiment', 'Changer de sujet par une insulte'] },
          ],
        },
        {
          id: 'd2l2', title: 'Ni moquerie, ni médisance',
          cards: [
            { t: 'html', h: 'Le verset des bonnes manières', b: ayah('49:11', 'Ô vous qui avez cru ! Qu’un groupe ne se moque pas d’un autre groupe : il se peut que ceux-ci soient meilleurs qu’eux… Ne vous dénigrez pas et ne vous lancez pas de sobriquets.') + ayah('49:12', '… Et ne médisez pas les uns des autres.') },
            { t: 'text', h: 'Qu’est-ce que la médisance ?', b: '<p>Le Prophète ﷺ l’a définie : « C’est que tu évoques ton frère par ce qu’il déteste. » Et si c’est vrai ? « Si c’est vrai, c’est de la médisance ; si c’est faux, c’est de la calomnie » (rapporté par Muslim, 2589).</p>' },
            { t: 'check', q: 'Dire sur quelqu’un, en son absence, une chose vraie qu’il déteste, c’est…', a: 'De la médisance', w: ['Permis puisque c’est vrai', 'De la franchise', 'Un conseil'] },
          ],
        },
        {
          id: 'd2l3', title: 'Pas de grossièreté',
          cards: [
            { t: 'html', h: 'Le portrait du croyant', b: hadith('Rapporté par at-Tirmidhi (1977)', 'Le croyant n’est ni diffamateur, ni maudisseur, ni grossier, ni obscène.') },
            { t: 'key', b: '<p>Même quand on a raison, l’<b>insulte</b> fait perdre la valeur de ce qu’on dit. Le croyant garde des mots propres, même face à quelqu’un de désagréable.</p>' },
            { t: 'check', q: 'Lequel de ces traits n’est PAS celui du croyant selon le hadith ?', a: 'La grossièreté', w: ['La douceur', 'Le pardon', 'La patience'] },
            videos('Sur la parole et ses dangers :', [
              ['Les dangers de la langue', 'les dangers de la langue islam rappel'],
              ['La médisance (ghiba) expliquée', 'la médisance ghiba en islam explication'],
            ]),
          ],
        },
      ],
      quiz: [
        { id: 'd2q1', q: 'Que doit faire celui qui croit en Allah et au Jour dernier ?', a: 'Dire du bien ou se taire', w: ['Toujours donner son avis', 'Parler en dernier', 'Corriger tout le monde'] },
        { id: 'd2q2', q: 'Selon 17:53, pourquoi faut-il choisir les meilleures paroles ?', a: 'Car le Diable sème la discorde entre les gens', w: ['Pour paraître intelligent', 'Pour gagner de l’argent', 'Pour impressionner'] },
        { id: 'd2q3', q: 'Quelle sourate interdit la moquerie et les sobriquets ?', a: 'Al-Hujurat (sourate 49)', w: ['Al-Fatiha', 'Yasin', 'Al-Kahf'] },
        { id: 'd2q4', q: 'Dire sur quelqu’un une chose fausse qu’il déteste, c’est…', a: 'De la calomnie', w: ['De la médisance seulement', 'Un conseil', 'Une plaisanterie permise'] },
        { id: 'd2q5', q: 'Selon le hadith, le croyant n’est pas…', a: 'Grossier ni obscène', w: ['Patient', 'Généreux', 'Souriant'] },
        { id: 'd2q6', q: 'Pourquoi une parole dure est-elle dangereuse selon Ibn Kathir ?', a: 'Elle ouvre la porte à la dispute et à l’inimitié', w: ['Elle fatigue la voix', 'Elle est trop longue', 'Elle n’a aucun effet'] },
        { id: 'd2q7', ...TF('La médisance consiste à évoquer son frère par ce qu’il déteste.', true) },
        { id: 'd2q8', ...TF('Donner des surnoms moqueurs est permis entre amis selon 49:11.', false, 'Le verset interdit de se lancer des sobriquets.') },
      ],
    },

    // ------------------------------------------------------------------ D3
    {
      id: 'd3', emoji: '🧊', title: 'Maîtriser sa colère',
      summary: 'La vraie force, et ce qu’il faut faire quand la colère monte.',
      lessons: [
        {
          id: 'd3l1', title: 'La vraie force',
          cards: [
            { t: 'html', h: 'Qui est fort ?', b: hadith('Rapporté par al-Bukhari (6114) et Muslim (2609)', 'Le fort n’est pas celui qui terrasse les autres à la lutte ; le fort est celui qui se maîtrise au moment de la colère.') },
            { t: 'html', h: 'Un conseil en trois mots', b: hadith('Rapporté par al-Bukhari (6116)', 'Un homme demanda au Prophète ﷺ : « Conseille-moi. » Il répondit : « Ne te mets pas en colère. » L’homme répéta sa demande plusieurs fois, et il répondit à chaque fois : « Ne te mets pas en colère. »') },
            { t: 'check', q: 'Qui est le fort selon le hadith ?', a: 'Celui qui se maîtrise au moment de la colère', w: ['Celui qui gagne à la lutte', 'Celui qui crie le plus fort', 'Celui qui a le dernier mot'] },
          ],
        },
        {
          id: 'd3l2', title: 'Ceux qui dominent leur colère',
          cards: [
            { t: 'html', h: 'Une qualité des pieux', b: ayah('3:134', '… ceux qui dominent leur colère et pardonnent aux gens. Et Allah aime les bienfaisants.') },
            { t: 'text', h: 'L’explication', b: '<p>D’après <b>Ibn Kathir</b> (résumé), ce verset décrit trois degrés : <b>retenir</b> sa colère sans la laisser éclater, puis <b>pardonner</b> à celui qui nous a blessés, puis aller jusqu’à lui <b>faire du bien</b> : c’est le plus haut degré, celui des « bienfaisants ».</p>' },
            { t: 'check', q: 'Quel est le degré le plus élevé décrit en 3:134 ?', a: 'Faire du bien à celui qui nous a blessés', w: ['Se venger poliment', 'Ne plus jamais lui parler', 'Raconter ce qu’il a fait'] },
          ],
        },
        {
          id: 'd3l3', title: 'Les remèdes pratiques',
          cards: [
            { t: 'text', h: 'Que faire quand la colère monte ?', b: '<p>Le Prophète ﷺ a enseigné des gestes simples :</p><ul><li>Dire « <b>A‘ûdhu billâhi mina-sh-shaytâni-r-rajîm</b> » (je cherche refuge auprès d’Allah contre le Diable maudit) : rapporté par al-Bukhari et Muslim.</li><li><b>Changer de position</b> : s’asseoir si l’on est debout, s’allonger si l’on est assis (rapporté par Abu Dawud).</li><li><b>Se taire</b> : « Si l’un de vous se met en colère, qu’il se taise » (rapporté par Ahmad).</li></ul>' },
            { t: 'key', b: '<p>Dans un débat qui s’échauffe : <b>respirer, se taire, s’asseoir</b>. On reprend plus tard, à tête reposée.</p>' },
            { t: 'check', q: 'Quel geste le Prophète ﷺ conseille-t-il à celui qui est en colère debout ?', a: 'S’asseoir', w: ['Courir', 'Lever la voix', 'Partir en claquant la porte'] },
            videos('Sur la maîtrise de la colère :', [
              ['Comment gérer sa colère en islam', 'comment gérer sa colère en islam'],
              ['« Ne te mets pas en colère » expliqué', 'hadith ne te mets pas en colère explication'],
            ]),
          ],
        },
      ],
      quiz: [
        { id: 'd3q1', q: 'Quel conseil le Prophète ﷺ a-t-il répété à l’homme qui demandait conseil ?', a: '« Ne te mets pas en colère »', w: ['« Parle plus fort »', '« Ne pardonne jamais »', '« Gagne tes débats »'] },
        { id: 'd3q2', q: 'Dans quel recueil trouve-t-on le hadith « Le fort n’est pas celui qui terrasse… » ?', a: 'Al-Bukhari et Muslim', w: ['Uniquement chez un auteur inconnu', 'Dans un livre d’histoire grec', 'Dans aucun recueil'] },
        { id: 'd3q3', q: 'Que fait le croyant selon 3:134 ?', a: 'Il domine sa colère et pardonne aux gens', w: ['Il exprime toute sa colère', 'Il se venge', 'Il évite tout le monde'] },
        { id: 'd3q4', q: 'Quelle formule dire quand la colère monte ?', a: 'A‘ûdhu billâhi mina-sh-shaytâni-r-rajîm', w: ['Une insulte', 'Rien du tout', 'Le nom de son adversaire'] },
        { id: 'd3q5', q: 'Quel est le remède le plus simple quand on est en colère ?', a: 'Se taire', w: ['Crier', 'Répondre immédiatement', 'Envoyer un message'] },
        { id: 'd3q6', q: 'Qui Allah aime-t-il selon la fin du verset 3:134 ?', a: 'Les bienfaisants', w: ['Les plus forts', 'Les plus riches', 'Les plus bavards'] },
        { id: 'd3q7', ...TF('Selon Ibn Kathir, faire du bien à celui qui nous a blessés est le plus haut degré.', true) },
        { id: 'd3q8', ...TF('Changer de position (s’asseoir, s’allonger) fait partie des remèdes enseignés contre la colère.', true) },
      ],
    },

    // ------------------------------------------------------------------ D4
    {
      id: 'd4', emoji: '⚖️', title: 'Débattre de la meilleure façon',
      summary: 'Sagesse, bonne exhortation et discussion courtoise.',
      lessons: [
        {
          id: 'd4l1', title: 'La méthode coranique',
          cards: [
            { t: 'html', h: 'Le verset clé du débat', b: ayah('16:125', 'Appelle au sentier de ton Seigneur par la sagesse et la bonne exhortation, et discute avec eux de la meilleure façon.') },
            { t: 'text', h: 'L’explication', b: '<p>D’après <b>Ibn Kathir</b> (résumé), « de la meilleure façon » signifie avec <b>douceur</b>, <b>bienveillance</b> et des <b>paroles agréables</b>. Il rapproche ce verset de 29:46 : même avec ceux qui ne partagent pas notre religion, la discussion doit rester courtoise, sauf face à celui qui agresse injustement.</p>' },
            { t: 'html', h: 'Avec les gens du Livre aussi', b: ayah('29:46', 'Et ne discutez avec les gens du Livre que de la meilleure façon…') },
            { t: 'check', q: 'Quels sont les trois outils du verset 16:125 ?', a: 'La sagesse, la bonne exhortation et la discussion de la meilleure façon', w: ['La force, la ruse et la peur', 'Le silence, la fuite et l’oubli', 'Le cri, la moquerie et l’insulte'] },
          ],
        },
        {
          id: 'd4l2', title: 'La douceur, même avec le pire',
          cards: [
            { t: 'html', h: 'Moïse face à Pharaon', b: ayah('20:43-44', 'Allez vers Pharaon, car il s’est rebellé. Puis parlez-lui avec douceur ; peut-être se rappellera-t-il, ou craindra-t-il.') },
            { t: 'text', h: 'La leçon', b: '<p>Les savants, dont <b>Ibn Kathir</b>, en tirent une leçon immense : si Allah a ordonné à Moïse, l’un des plus grands prophètes, de parler avec <b>douceur</b> à Pharaon, l’un des pires tyrans, alors <b>personne</b> ne mérite d’être traité avec dureté dans une discussion.</p>' },
            { t: 'html', h: 'La douceur embellit tout', b: hadith('Rapporté par Muslim (2594)', 'La douceur n’est présente dans une chose sans l’embellir, et elle n’en est retirée sans l’enlaidir.') },
            { t: 'check', q: 'Comment Moïse devait-il parler à Pharaon ?', a: 'Avec douceur', w: ['Avec mépris', 'Avec des menaces', 'Sans lui parler'] },
          ],
        },
        {
          id: 'd4l3', title: 'Le Prophète ﷺ, doux avec les gens',
          cards: [
            { t: 'html', h: 'Pourquoi les gens l’aimaient', b: ayah('3:159', 'C’est par une miséricorde d’Allah que tu as été doux envers eux. Si tu avais été rude et au cœur dur, ils se seraient dispersés loin de toi. Pardonne-leur donc, demande pardon pour eux et consulte-les…') },
            { t: 'key', b: '<p>La dureté fait fuir les gens, même quand on a raison. La douceur les rapproche. Le but d’un débat n’est pas d’écraser l’autre, mais de <b>rapprocher</b> de la vérité.</p>' },
            { t: 'check', q: 'Que se serait-il passé, selon 3:159, si le Prophète ﷺ avait été rude ?', a: 'Les gens se seraient dispersés loin de lui', w: ['Ils l’auraient mieux écouté', 'Rien du tout', 'Il aurait gagné plus de débats'] },
            videos('Sur l’art de débattre selon le Coran :', [
              ['Débattre de la meilleure façon (16:125)', 'sourate an nahl 125 tafsir débattre de la meilleure façon'],
              ['La douceur de Moïse envers Pharaon', 'parlez lui avec douceur moussa pharaon tafsir'],
            ]),
          ],
        },
      ],
      quiz: [
        { id: 'd4q1', q: 'Dans quel verset Allah ordonne-t-il de discuter « de la meilleure façon » ?', a: '16:125 (sourate an-Nahl)', w: ['2:255', '112:1', '1:5'] },
        { id: 'd4q2', q: 'Comment Ibn Kathir explique-t-il « de la meilleure façon » ?', a: 'Avec douceur, bienveillance et paroles agréables', w: ['En parlant plus fort que l’autre', 'En évitant toute discussion', 'En humiliant l’adversaire'] },
        { id: 'd4q3', q: 'À qui Allah a-t-il ordonné de parler avec douceur en 20:44 ?', a: 'Moïse et Aaron, face à Pharaon', w: ['Noé face à son peuple', 'Abraham face à son père', 'Jonas face aux marins'] },
        { id: 'd4q4', q: 'Quelle leçon tire-t-on de la douceur envers Pharaon ?', a: 'Personne ne mérite la dureté dans une discussion', w: ['Il faut toujours céder', 'Les tyrans ont toujours raison', 'Il ne faut jamais parler aux gens'] },
        { id: 'd4q5', q: 'Selon le hadith de Muslim, que fait la douceur à une chose ?', a: 'Elle l’embellit', w: ['Elle l’affaiblit', 'Elle la rend inutile', 'Elle la détruit'] },
        { id: 'd4q6', q: 'Que demande le verset 3:159 au Prophète ﷺ envers les gens ?', a: 'Leur pardonner et les consulter', w: ['Les éviter', 'Les dominer', 'Les ignorer'] },
        { id: 'd4q7', ...TF('Le but d’un débat, selon l’esprit du Coran, est d’écraser l’autre.', false, 'Le but est de rapprocher de la vérité, avec douceur.') },
        { id: 'd4q8', q: 'Avec qui, selon 29:46, faut-il aussi discuter de la meilleure façon ?', a: 'Les gens du Livre', w: ['Personne', 'Uniquement les savants', 'Uniquement la famille'] },
      ],
    },

    // ------------------------------------------------------------------ D5
    {
      id: 'd5', emoji: '🤝', title: 'Laisser la dispute, même en ayant raison',
      summary: 'Les dangers de l’obstination et la récompense de celui qui lâche prise.',
      lessons: [
        {
          id: 'd5l1', title: 'Une maison au Paradis',
          cards: [
            { t: 'html', h: 'Une promesse étonnante', b: hadith('Rapporté par Abu Dawud (4800), jugé bon (hasan)', 'Je garantis une maison aux abords du Paradis à celui qui délaisse la dispute, même s’il a raison.') },
            { t: 'text', h: 'Pourquoi « même s’il a raison » ?', b: '<p>Parce que c’est justement quand on a raison qu’on a le plus envie d’insister, de gagner, d’avoir le dernier mot. Lâcher prise à ce moment-là demande de vaincre son <b>ego</b>. C’est pour cela que la récompense est si grande.</p>' },
            { t: 'check', q: 'Que garantit le Prophète ﷺ à celui qui délaisse la dispute même s’il a raison ?', a: 'Une maison aux abords du Paradis', w: ['La victoire au débat', 'Une récompense en argent', 'Le respect de tous'] },
          ],
        },
        {
          id: 'd5l2', title: 'Le querelleur acharné',
          cards: [
            { t: 'html', h: 'Un trait détesté', b: hadith('Rapporté par al-Bukhari (2457) et Muslim (2668)', 'Le plus détesté des hommes auprès d’Allah est le querelleur acharné.') },
            { t: 'text', h: 'Qui est-ce ?', b: '<p>Les savants expliquent qu’il s’agit de celui qui <b>se dispute sans cesse</b>, qui veut toujours gagner, qui déforme les propos de l’autre et qui ne cède jamais, même face à la vérité. Le contraire du croyant, qui cherche la vérité et non la victoire.</p>' },
            { t: 'html', h: 'Un signe d’égarement', b: hadith('Rapporté par at-Tirmidhi (3253) et Ibn Majah', 'Aucun peuple ne s’est égaré après avoir été bien guidé sans qu’on lui ait donné le goût de la dispute.') },
            { t: 'check', q: 'Qui est le plus détesté des hommes auprès d’Allah selon le hadith ?', a: 'Le querelleur acharné', w: ['Celui qui se tait', 'Celui qui pose des questions', 'Celui qui pardonne'] },
          ],
        },
        {
          id: 'd5l3', title: 'Chercher la vérité, pas la victoire',
          cards: [
            { t: 'text', h: 'L’exemple de l’imam ash-Shafi‘i', b: '<p>On attribue à l’imam <b>ash-Shafi‘i</b> (mort en 820) ces paroles célèbres :</p><ul><li>« Je n’ai jamais débattu avec quelqu’un sans souhaiter qu’Allah fasse apparaître la vérité par sa bouche à lui. »</li><li>« Mon avis est juste mais peut être faux ; l’avis de l’autre est faux mais peut être juste. »</li></ul>' },
            { t: 'key', b: '<p>Avant de débattre, se demander : <b>est-ce que je cherche la vérité, ou est-ce que je veux juste gagner ?</b> Si c’est pour gagner, mieux vaut s’arrêter.</p>' },
            { t: 'check', q: 'Que souhaitait l’imam ash-Shafi‘i en débattant ?', a: 'Que la vérité apparaisse, même par la bouche de l’autre', w: ['Gagner à tout prix', 'Humilier son adversaire', 'Ne jamais changer d’avis'] },
            videos('Sur la dispute et l’humilité :', [
              ['Délaisser la dispute même en ayant raison', 'délaisser la dispute même si on a raison hadith'],
              ['L’éthique du désaccord en islam', 'éthique du désaccord en islam adab al ikhtilaf'],
            ]),
          ],
        },
      ],
      quiz: [
        { id: 'd5q1', q: 'Dans quel recueil trouve-t-on le hadith de la maison au Paradis pour celui qui délaisse la dispute ?', a: 'Abu Dawud', w: ['Le Coran', 'Un livre de philosophie grecque', 'Aucun'] },
        { id: 'd5q2', q: 'Pourquoi la récompense est-elle si grande « même s’il a raison » ?', a: 'Parce que lâcher prise quand on a raison demande de vaincre son ego', w: ['Parce que l’autre a toujours raison', 'Parce que débattre est interdit', 'Parce que la vérité n’existe pas'] },
        { id: 'd5q3', q: 'Comment appelle-t-on celui qui se dispute sans cesse et ne cède jamais ?', a: 'Le querelleur acharné', w: ['Le savant', 'Le sage', 'Le patient'] },
        { id: 'd5q4', q: 'À quel imam attribue-t-on : « Mon avis est juste mais peut être faux » ?', a: 'Ash-Shafi‘i', w: ['Ibn Kathir', 'Al-Bukhari', 'Ibn Abbas'] },
        { id: 'd5q5', q: 'Qu’est-ce qui est donné à un peuple qui s’égare, selon le hadith de at-Tirmidhi ?', a: 'Le goût de la dispute', w: ['Le goût de la lecture', 'La richesse', 'La patience'] },
        { id: 'd5q6', q: 'Quelle question se poser avant de débattre ?', a: 'Est-ce que je cherche la vérité ou la victoire ?', w: ['Comment parler le plus longtemps ?', 'Comment faire rire les autres de lui ?', 'Comment avoir le dernier mot ?'] },
        { id: 'd5q7', ...TF('Le croyant cherche la vérité plutôt que la victoire.', true) },
        { id: 'd5q8', ...TF('L’imam ash-Shafi‘i souhaitait que la vérité n’apparaisse que par sa propre bouche.', false, 'Il souhaitait qu’elle apparaisse par la bouche de l’autre.') },
      ],
    },

    // ------------------------------------------------------------------ D6
    {
      id: 'd6', emoji: '🛡️', title: 'Répondre au mal par le bien',
      summary: 'Face à quelqu’un de désagréable : repousser le mal par ce qui est meilleur.',
      lessons: [
        {
          id: 'd6l1', title: 'Transformer un ennemi en ami',
          cards: [
            { t: 'html', h: 'Un verset puissant', b: ayah('41:34', 'La bonne action et la mauvaise ne sont pas pareilles. Repousse le mal par ce qui est meilleur : et voilà que celui avec qui tu avais une inimitié devient tel un ami chaleureux.') },
            { t: 'text', h: 'L’explication d’Ibn Abbas', b: '<p>Dans son tafsir, <b>Ibn Kathir</b> rapporte ce qu’en disait <b>Ibn Abbas</b> (résumé) : Allah ordonne aux croyants d’être <b>patients</b> face à la colère, <b>indulgents</b> face à l’ignorance et de <b>pardonner</b> face au mal. S’ils agissent ainsi, Allah les protège du Diable, et leur adversaire s’adoucit jusqu’à devenir comme un proche ami.</p>' },
            { t: 'html', h: 'Une qualité rare', b: ayah('41:35', 'Mais seuls ceux qui endurent avec patience peuvent y parvenir, et seul celui qui possède une grande part de bien peut y parvenir.') },
            { t: 'check', q: 'Selon 41:34, comment faut-il repousser le mal ?', a: 'Par ce qui est meilleur', w: ['Par un mal plus grand', 'Par le silence méprisant', 'Par la vengeance'] },
          ],
        },
        {
          id: 'd6l2', title: 'Face aux ignorants : « Paix »',
          cards: [
            { t: 'html', h: 'Les serviteurs du Miséricordieux', b: ayah('25:63', 'Les serviteurs du Tout Miséricordieux sont ceux qui marchent humblement sur terre, et qui, lorsque les ignorants s’adressent à eux, disent : « Paix ».') },
            { t: 'text', h: 'L’explication', b: '<p>D’après <b>Ibn Kathir</b> (résumé) : quand quelqu’un leur parle avec ignorance ou grossièreté, ils <b>ne répondent pas de la même manière</b>. Ils pardonnent, laissent passer et ne disent que du bien, à l’image du Prophète ﷺ, que la dureté des autres ne rendait que plus doux.</p>' },
            { t: 'check', q: 'Que répondent les serviteurs du Miséricordieux aux ignorants qui les interpellent ?', a: '« Paix »', w: ['Une insulte', 'Une menace', 'Rien, ils partent en colère'] },
          ],
        },
        {
          id: 'd6l3', title: 'Pardonner et laisser passer',
          cards: [
            { t: 'html', h: 'Le pardon', b: ayah('7:199', 'Accepte ce qu’on t’offre de bon cœur, ordonne le bien et détourne-toi des ignorants.') + ayah('24:22', '… Qu’ils pardonnent et passent outre. N’aimez-vous pas qu’Allah vous pardonne ?') },
            { t: 'key', b: '<p>Face à une personne désagréable : <b>ne pas répondre</b> sur le même ton, <b>pardonner</b>, puis lui <b>faire du bien</b>. C’est ce qui change les cœurs, bien plus que les arguments.</p>' },
            { t: 'check', q: 'Quelle question Allah pose-t-il en 24:22 pour encourager le pardon ?', a: '« N’aimez-vous pas qu’Allah vous pardonne ? »', w: ['« Avez-vous gagné ? »', '« Qui a raison ? »', '« Pourquoi parler ? »'] },
            videos('Sur la patience face aux autres :', [
              ['Repousse le mal par ce qui est meilleur (41:34)', 'repousse le mal par ce qui est meilleur sourate fussilat 34 tafsir'],
              ['Les serviteurs du Miséricordieux (25:63)', 'ibad ar rahman sourate al furqan 63 tafsir'],
            ]),
          ],
        },
      ],
      quiz: [
        { id: 'd6q1', q: 'Dans quelle sourate se trouve « Repousse le mal par ce qui est meilleur » ?', a: 'Fussilat (41:34)', w: ['Al-Fatiha', 'Al-Ikhlas', 'Al-Kawthar'] },
        { id: 'd6q2', q: 'Que devient l’ennemi quand on repousse le mal par le bien, selon 41:34 ?', a: 'Tel un ami chaleureux', w: ['Encore plus méchant', 'Un étranger', 'Un serviteur'] },
        { id: 'd6q3', q: 'Selon Ibn Abbas, comment réagir face à l’ignorance des autres ?', a: 'Avec indulgence', w: ['Avec mépris', 'Avec colère', 'Avec moquerie'] },
        { id: 'd6q4', q: 'Qui peut parvenir à repousser le mal par le bien, selon 41:35 ?', a: 'Ceux qui endurent avec patience', w: ['Les plus riches', 'Les plus bavards', 'Tout le monde sans effort'] },
        { id: 'd6q5', q: 'Que disent les serviteurs du Miséricordieux aux ignorants (25:63) ?', a: '« Paix »', w: ['« Tais-toi »', '« Tu as tort »', '« Va-t’en »'] },
        { id: 'd6q6', q: 'Qui a rapporté l’explication d’Ibn Abbas sur 41:34 dans son tafsir ?', a: 'Ibn Kathir', w: ['Ibn Khaldoun', 'Ibn Battuta', 'Ibn Sina'] },
        { id: 'd6q7', ...TF('Selon 7:199, il faut se détourner des ignorants plutôt que se disputer avec eux.', true) },
        { id: 'd6q8', ...TF('Répondre à la grossièreté par la grossièreté est recommandé dans le Coran.', false, 'Le Coran demande de repousser le mal par ce qui est meilleur.') },
      ],
    },

    // ------------------------------------------------------------------ D7
    {
      id: 'd7', emoji: '👂', title: 'Écouter, vérifier, être juste',
      summary: 'Écouter avant de répondre, vérifier les informations, rester juste même en désaccord.',
      lessons: [
        {
          id: 'd7l1', title: 'Vérifier avant de juger',
          cards: [
            { t: 'html', h: 'Le verset de la vérification', b: ayah('49:6', 'Ô vous qui avez cru ! Si un pervers vous apporte une nouvelle, vérifiez-la, de peur de porter atteinte à des gens par ignorance et d’avoir ensuite à regretter ce que vous avez fait.') },
            { t: 'html', h: 'Ne pas répéter tout ce qu’on entend', b: hadith('Rapporté par Muslim (introduction)', 'Il suffit à un homme, comme mensonge, de répéter tout ce qu’il entend.') },
            { t: 'check', q: 'Que demande le verset 49:6 face à une nouvelle douteuse ?', a: 'De la vérifier', w: ['De la partager vite', 'De l’ignorer toujours', 'D’en rire'] },
          ],
        },
        {
          id: 'd7l2', title: 'Être juste, même avec ceux qu’on n’aime pas',
          cards: [
            { t: 'html', h: 'La justice avant tout', b: ayah('5:8', '… Que la haine pour un peuple ne vous incite pas à être injustes. Soyez justes : cela est plus proche de la piété.') },
            { t: 'text', h: 'Dans un débat', b: '<p>Être juste, c’est reconnaître quand l’autre a raison sur un point, ne pas déformer ses paroles, et ne pas l’attaquer sur sa personne au lieu de ses idées.</p>' },
            { t: 'check', q: 'Selon 5:8, la haine doit-elle pousser à l’injustice ?', a: 'Non, il faut rester juste', w: ['Oui, si l’autre a tort', 'Oui, en débat seulement', 'Le verset n’en parle pas'] },
          ],
        },
        {
          id: 'd7l3', title: 'Les bonnes habitudes du débat',
          cards: [
            { t: 'text', h: 'La méthode en 6 points', b: '<ol><li><b>Intention</b> : chercher la vérité, pas la victoire.</li><li><b>Écouter</b> jusqu’au bout, sans couper.</li><li><b>Reformuler</b> ce que l’autre a dit, pour être sûr de bien comprendre.</li><li><b>Parler doucement</b> : « Baisse ta voix » (31:19).</li><li><b>Reconnaître</b> les bons points de l’autre.</li><li><b>S’arrêter</b> quand la discussion devient une dispute.</li></ol>' },
            { t: 'html', h: 'Le conseil de Luqman à son fils', b: ayah('31:18-19', 'Ne détourne pas ton visage des hommes avec dédain, et ne marche pas sur terre avec arrogance… Sois modéré dans ta démarche et baisse ta voix.') },
            { t: 'check', q: 'Quel conseil Luqman donne-t-il à son fils sur la voix ?', a: 'Baisser la voix', w: ['Parler plus fort que les autres', 'Ne jamais parler', 'Toujours parler en dernier'] },
            videos('Sur l’écoute et l’humilité :', [
              ['Les conseils de Luqman à son fils', 'conseils de luqman à son fils sourate luqman tafsir'],
              ['La vérification des informations en islam', 'sourate al hujurat 6 vérifier les informations tafsir'],
            ]),
          ],
        },
      ],
      quiz: [
        { id: 'd7q1', q: 'Quel verset ordonne de vérifier une nouvelle ?', a: '49:6 (al-Hujurat)', w: ['1:1', '112:4', '2:286'] },
        { id: 'd7q2', q: 'Que suffit-il à un homme comme mensonge, selon le hadith ?', a: 'Répéter tout ce qu’il entend', w: ['Se taire', 'Poser des questions', 'Vérifier ses sources'] },
        { id: 'd7q3', q: 'Selon 5:8, qu’est-ce qui est plus proche de la piété ?', a: 'La justice', w: ['La victoire', 'La colère', 'Le silence'] },
        { id: 'd7q4', q: 'Qui a conseillé à son fils de baisser la voix dans le Coran ?', a: 'Luqman', w: ['Pharaon', 'Qarun', 'Abu Lahab'] },
        { id: 'd7q5', q: 'Pourquoi reformuler ce que l’autre a dit ?', a: 'Pour être sûr de bien le comprendre', w: ['Pour se moquer', 'Pour gagner du temps', 'Pour le contredire'] },
        { id: 'd7q6', q: 'Attaquer la personne au lieu de ses idées, c’est…', a: 'Injuste', w: ['Un bon argument', 'Recommandé', 'De la sagesse'] },
        { id: 'd7q7', ...TF('Reconnaître les bons points de l’autre fait partie d’un débat juste.', true) },
        { id: 'd7q8', ...TF('Luqman conseille de détourner le visage des gens avec dédain.', false, 'Il conseille au contraire de ne pas le faire.') },
      ],
    },

    // ------------------------------------------------------------------ D8
    {
      id: 'd8', emoji: '🏡', title: 'Bien se comporter avec autrui',
      summary: 'Voisins, frères, famille : les droits des autres au quotidien.',
      lessons: [
        {
          id: 'd8l1', title: 'Aimer pour l’autre ce qu’on aime pour soi',
          cards: [
            { t: 'html', h: 'Le test de la foi', b: hadith('Rapporté par al-Bukhari (13) et Muslim (45)', 'Aucun de vous ne sera vraiment croyant tant qu’il n’aimera pas pour son frère ce qu’il aime pour lui-même.') },
            { t: 'text', h: 'En pratique', b: '<p>Avant de parler à quelqu’un, se demander : <b>est-ce que j’aimerais qu’on me parle comme ça ?</b> Si la réponse est non, changer ses mots.</p>' },
            { t: 'check', q: 'Selon le hadith, que doit aimer le croyant pour son frère ?', a: 'Ce qu’il aime pour lui-même', w: ['Rien', 'Moins que pour lui-même', 'Seulement s’il est d’accord avec lui'] },
          ],
        },
        {
          id: 'd8l2', title: 'Parler aux gens avec bonté',
          cards: [
            { t: 'html', h: 'Un ordre pour tous', b: ayah('2:83', '… Et ayez de bonnes paroles avec les gens.') },
            { t: 'text', h: 'L’explication', b: '<p>Les commentateurs, dont <b>Ibn Kathir</b> (résumé), soulignent que ce verset concerne <b>tous les gens</b>, et pas seulement les proches ou ceux qui partagent nos idées : la bonne parole est due à chacun.</p>' },
            { t: 'html', h: 'Le meilleur d’entre vous', b: hadith('Rapporté par al-Bukhari (3559) et Muslim (2321)', 'Les meilleurs d’entre vous sont ceux qui ont le meilleur caractère.') },
            { t: 'check', q: 'À qui s’adresse l’ordre « ayez de bonnes paroles avec les gens » (2:83) ?', a: 'À tous les gens', w: ['Seulement à la famille', 'Seulement aux amis', 'Seulement aux savants'] },
          ],
        },
        {
          id: 'd8l3', title: 'Réconcilier plutôt que diviser',
          cards: [
            { t: 'html', h: 'Faire la paix', b: ayah('49:10', 'Les croyants ne sont que des frères. Établissez la concorde entre vos frères…') + hadith('Rapporté par Abu Dawud (4919) et at-Tirmidhi', 'Voulez-vous que je vous informe de ce qui est meilleur que le jeûne, la prière et l’aumône ? Réconcilier les gens.') },
            { t: 'key', b: '<p>Après une dispute, c’est celui qui fait le premier pas qui est le meilleur : « Le meilleur des deux est celui qui commence par saluer » (rapporté par al-Bukhari et Muslim).</p>' },
            { t: 'check', q: 'Qui est le meilleur de deux personnes fâchées, selon le hadith ?', a: 'Celui qui commence par saluer', w: ['Celui qui a raison', 'Celui qui attend', 'Celui qui parle le plus fort'] },
            videos('Sur le bon comportement au quotidien :', [
              ['Aimer pour son frère ce qu’on aime pour soi', 'aimer pour son frère ce qu on aime pour soi hadith explication'],
              ['La réconciliation entre les gens en islam', 'réconcilier les gens islam meilleur que le jeûne et la prière'],
            ]),
          ],
        },
      ],
      quiz: [
        { id: 'd8q1', q: 'Que doit-on aimer pour son frère, selon le hadith ?', a: 'Ce qu’on aime pour soi-même', w: ['Ce qu’il mérite', 'Ce que les autres pensent', 'Rien de particulier'] },
        { id: 'd8q2', q: 'Quel verset ordonne d’avoir de bonnes paroles avec les gens ?', a: '2:83', w: ['114:6', '108:1', '97:1'] },
        { id: 'd8q3', q: 'Qui sont les meilleurs selon le hadith d’al-Bukhari et Muslim ?', a: 'Ceux qui ont le meilleur caractère', w: ['Les plus riches', 'Ceux qui gagnent les débats', 'Les plus âgés'] },
        { id: 'd8q4', q: 'Qu’est-ce qui est meilleur que le jeûne, la prière et l’aumône (surérogatoires), selon le hadith ?', a: 'Réconcilier les gens', w: ['Avoir raison', 'Voyager', 'Dormir'] },
        { id: 'd8q5', q: 'Que dit le verset 49:10 des croyants ?', a: 'Ils ne sont que des frères', w: ['Ils sont des rivaux', 'Ils sont des étrangers', 'Ils ne doivent pas se parler'] },
        { id: 'd8q6', q: 'Quelle question se poser avant de parler à quelqu’un ?', a: 'Aimerais-je qu’on me parle comme ça ?', w: ['Comment le vexer ?', 'Comment gagner ?', 'Qui nous écoute ?'] },
        { id: 'd8q7', ...TF('Après une dispute, le meilleur est celui qui commence par saluer.', true) },
        { id: 'd8q8', ...TF('La bonne parole n’est due qu’à ceux qui partagent nos idées.', false, 'Selon les commentateurs de 2:83, elle est due à tous les gens.') },
      ],
    },
  ],
};
