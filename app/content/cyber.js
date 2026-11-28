// Parcours « Cybersécurité » : long parcours pour grand débutant, orienté protection.
// Conseils pratiques adaptés à la Belgique (Safeonweb, Card Stop, CCB, APD).
const TF = (q, vrai, x) => ({ q, a: vrai ? 'Vrai' : 'Faux', w: [vrai ? 'Faux' : 'Vrai'], x });

export default {
  id: 'cyber',
  title: 'Cybersécurité',
  emoji: '🛡️',
  theme: 'cyber',
  tagline: 'Le grand parcours pour se protéger : arnaques, mots de passe, appareils, données, réseau, et que faire en cas de piratage.',
  updated: 'Conseils à jour : 2025 · Conseil : fais d’abord « Informatique : les bases » et « Réseaux et Internet »',
  finalExam: { count: 25 },
  parts: [
    { id: 'p1', title: 'Partie 1 · Comprendre la menace', modules: ['c1', 'c2', 'c3', 'c4'], bilan: { id: 'bilan1', title: 'Bilan 1 · La menace', count: 12 } },
    { id: 'p2', title: 'Partie 2 · Se protéger au quotidien', modules: ['c5', 'c6', 'c7', 'c8', 'c9'], bilan: { id: 'bilan2', title: 'Bilan 2 · La protection', count: 12 } },
    { id: 'p3', title: 'Partie 3 · Tes données', modules: ['c10', 'c11', 'c12'], bilan: { id: 'bilan3', title: 'Bilan 3 · Les données', count: 10 } },
    { id: 'p4', title: 'Partie 4 · Réseau et web', modules: ['c13', 'c14', 'c15'], bilan: { id: 'bilan4', title: 'Bilan 4 · Réseau et web', count: 10 } },
    { id: 'p5', title: 'Partie 5 · Réagir et aller plus loin', modules: ['c16', 'c17'], bilan: { id: 'bilan5', title: 'Bilan 5 · Réagir', count: 8 } },
  ],
  modules: [
    // ================================================================ PARTIE 1
    {
      id: 'c1', emoji: '🎯', title: 'C’est quoi, la cybersécurité ?',
      summary: 'Ce qu’on protège, contre qui, et pourquoi tout le monde est une cible.',
      lessons: [
        {
          id: 'c1l1', title: 'Protéger trois choses',
          cards: [
            { t: 'text', h: 'Le triangle de la sécurité', b: '<p>La cybersécurité protège les informations et les systèmes. On retient trois objectifs :</p><ul><li><b>Confidentialité</b> : seules les bonnes personnes peuvent lire tes données (tes messages, tes photos, ton compte bancaire).</li><li><b>Intégrité</b> : personne ne peut les modifier en cachette (le montant d’un virement, par exemple).</li><li><b>Disponibilité</b> : elles restent accessibles quand tu en as besoin (pas bloquées par un virus).</li></ul>' },
            { t: 'check', q: 'Un pirate modifie le numéro de compte d’une facture. Quel objectif est attaqué ?', a: 'L’intégrité', w: ['La confidentialité', 'La disponibilité', 'La vitesse'] },
          ],
        },
        {
          id: 'c1l2', title: 'Qui attaque ?',
          cards: [
            { t: 'text', h: 'Les profils d’attaquants', b: '<ul><li>Les <b>cybercriminels</b> : la grande majorité. Ils veulent de l’<b>argent</b> (arnaques, vol de comptes, rançongiciels).</li><li>Les <b>États</b> : espionnage, sabotage.</li><li>Les <b>hacktivistes</b> : attaques pour une cause politique.</li><li>Les personnes <b>proches</b> : un ex, un collègue malveillant qui connaît tes habitudes.</li></ul>' },
            { t: 'check', q: 'Que cherche la grande majorité des cybercriminels ?', a: 'De l’argent', w: ['La célébrité', 'À s’amuser', 'À réparer ton PC'] },
          ],
        },
        {
          id: 'c1l3', title: '« Je n’ai rien d’intéressant »',
          cards: [
            { t: 'text', h: 'Pourquoi tout le monde est une cible', b: '<p>Les attaques sont le plus souvent <b>automatisées et massives</b> : des millions de messages sont envoyés au hasard. Ton compte e-mail, ton WhatsApp, ton compte bancaire, ton identité, ou même la puissance de ton ordinateur ont de la valeur pour un escroc.</p>' },
            { t: 'key', b: '<p>Bonne nouvelle : la grande majorité des attaques réussies exploitent des erreurs simples. Avec <b>quelques bons réflexes</b>, tu te protèges déjà de l’essentiel. C’est le but de ce parcours.</p>' },
            { t: 'fact', b: '<p>En Belgique, le <b>Centre pour la Cybersécurité Belgique</b> (CCB) informe le public via le site <b>safeonweb.be</b>, qui publie les arnaques du moment.</p>' },
            { t: 'check', q: 'Pourquoi une personne ordinaire est-elle ciblée ?', a: 'Les attaques sont massives et ses comptes ont de la valeur', w: ['Elle ne l’est jamais', 'Seulement si elle est célèbre', 'Seulement si elle a un vieux PC'] },
          ],
        },
      ],
      quiz: [
        { id: 'c1q1', q: 'Quels sont les trois objectifs de la sécurité ?', a: 'Confidentialité, intégrité, disponibilité', w: ['Vitesse, prix, design', 'Wi-Fi, 4G, fibre', 'Clavier, souris, écran'] },
        { id: 'c1q2', q: 'Un virus bloque l’accès à tes fichiers. Quel objectif est attaqué ?', a: 'La disponibilité', w: ['L’intégrité', 'La confidentialité', 'L’orthographe'] },
        { id: 'c1q3', q: 'Quelqu’un lit tes messages privés. Quel objectif est attaqué ?', a: 'La confidentialité', w: ['La disponibilité', 'L’intégrité', 'La rapidité'] },
        { id: 'c1q4', q: 'Que signifie CCB ?', a: 'Centre pour la Cybersécurité Belgique', w: ['Club des codeurs belges', 'Contrôle central des banques', 'Compte courant bancaire'] },
        { id: 'c1q5', q: 'Quel site belge informe sur les arnaques du moment ?', a: 'safeonweb.be', w: ['belgium-hack.be', 'virus.com', 'police-gratuit.be'] },
        { id: 'c1q6', q: 'Qu’est-ce qu’un hacktiviste ?', a: 'Un pirate qui agit pour une cause politique', w: ['Un policier', 'Un antivirus', 'Un vendeur d’ordinateurs'] },
        { id: 'c1q7', ...TF('La plupart des attaques réussies exploitent des erreurs simples.', true) },
        { id: 'c1q8', ...TF('Si tu n’es pas célèbre, personne ne cherchera à te pirater.', false, 'Les attaques sont massives et automatisées : tout le monde est visé.') },
      ],
    },
    {
      id: 'c2', emoji: '🦠', title: 'Le vocabulaire des menaces',
      summary: 'Virus, ver, cheval de Troie, rançongiciel, faille, mise à jour…',
      lessons: [
        {
          id: 'c2l1', title: 'Les logiciels malveillants',
          cards: [
            { t: 'text', h: 'La famille des « malwares »', b: '<ul><li><b>Virus</b> : s’accroche à un fichier et se propage quand on l’ouvre.</li><li><b>Ver</b> : se propage <b>tout seul</b> d’une machine à l’autre via le réseau.</li><li><b>Cheval de Troie</b> : se fait passer pour un programme utile (un jeu, une facture…) pour entrer.</li><li><b>Logiciel espion</b> (spyware) : observe ce que tu fais, vole tes mots de passe.</li><li><b>Rançongiciel</b> (ransomware) : chiffre tes fichiers et réclame une rançon.</li></ul>' },
            { t: 'check', q: 'Quel malware se fait passer pour un programme utile ?', a: 'Le cheval de Troie', w: ['Le ver', 'Le rançongiciel', 'Le pare-feu'] },
          ],
        },
        {
          id: 'c2l2', title: 'Failles et correctifs',
          cards: [
            { t: 'text', h: 'Le jeu du chat et de la souris', b: '<ul><li>Une <b>vulnérabilité</b> (faille) : une erreur dans un logiciel qu’un pirate peut exploiter.</li><li>Un <b>exploit</b> : la technique ou le programme qui utilise cette faille.</li><li>Un <b>correctif</b> (patch) : la mise à jour qui bouche la faille.</li><li>Une faille <b>zero-day</b> : une faille exploitée avant même que l’éditeur la connaisse.</li></ul>' },
            { t: 'key', b: '<p>Dès qu’un correctif sort, les pirates étudient ce qu’il répare et attaquent ceux qui n’ont <b>pas encore mis à jour</b>. D’où l’importance de mettre à jour vite.</p>' },
            { t: 'check', q: 'Comment appelle-t-on la mise à jour qui bouche une faille ?', a: 'Un correctif (patch)', w: ['Un exploit', 'Un ver', 'Un spam'] },
          ],
        },
        {
          id: 'c2l3', title: 'Les hackers',
          cards: [
            { t: 'text', h: 'Pas tous méchants', b: '<ul><li><b>Black hat</b> (chapeau noir) : pirate malveillant.</li><li><b>White hat</b> (chapeau blanc) : hacker éthique, payé pour trouver les failles et les signaler (tests d’intrusion, programmes de « bug bounty »).</li><li><b>Grey hat</b> : entre les deux.</li></ul>' },
            { t: 'fact', b: '<p>En 2017, le rançongiciel <b>WannaCry</b> a infecté des centaines de milliers d’ordinateurs dans le monde en exploitant une faille de Windows… pour laquelle un correctif existait déjà depuis deux mois.</p>' },
            { t: 'check', q: 'Comment appelle-t-on un hacker éthique ?', a: 'Un white hat', w: ['Un black hat', 'Un cheval de Troie', 'Un spammeur'] },
          ],
        },
      ],
      quiz: [
        { id: 'c2q1', q: 'Quel malware se propage tout seul par le réseau ?', a: 'Le ver', w: ['Le cheval de Troie', 'Le spyware', 'Le cookie'] },
        { id: 'c2q2', q: 'Que fait un rançongiciel ?', a: 'Il chiffre tes fichiers et réclame une rançon', w: ['Il nettoie ton PC', 'Il accélère Internet', 'Il affiche de la publicité seulement'] },
        { id: 'c2q3', q: 'Que fait un logiciel espion ?', a: 'Il observe tes activités et vole tes informations', w: ['Il protège ta vie privée', 'Il sauvegarde tes fichiers', 'Il bloque les pubs'] },
        { id: 'c2q4', q: 'Qu’est-ce qu’une faille « zero-day » ?', a: 'Une faille exploitée avant que l’éditeur la connaisse', w: ['Une faille corrigée depuis longtemps', 'Un virus qui dure un jour', 'Un antivirus gratuit'] },
        { id: 'c2q5', q: 'Qu’est-ce qu’un exploit ?', a: 'Une technique qui utilise une faille', w: ['Un exploit sportif', 'Un correctif', 'Une sauvegarde'] },
        { id: 'c2q6', q: 'Pourquoi WannaCry a-t-il fait autant de dégâts en 2017 ?', a: 'Beaucoup de PC n’avaient pas installé le correctif existant', w: ['Aucun correctif n’existait', 'Il visait uniquement les Mac', 'Il passait par la radio'] },
        { id: 'c2q7', ...TF('Un « bug bounty » récompense les hackers éthiques qui signalent des failles.', true) },
        { id: 'c2q8', q: 'Quel mot désigne l’ensemble des logiciels malveillants ?', a: 'Malware', w: ['Firmware', 'Hardware', 'Freeware'] },
      ],
    },
    {
      id: 'c3', emoji: '🎭', title: 'L’ingénierie sociale',
      summary: 'Le pirate ne vise pas ta machine : il vise ton cerveau.',
      lessons: [
        {
          id: 'c3l1', title: 'Pirater les humains',
          cards: [
            { t: 'text', h: 'La manipulation', b: '<p>L’<b>ingénierie sociale</b>, c’est manipuler une personne pour qu’elle fasse elle-même l’erreur : donner un code, cliquer, payer. C’est souvent plus facile que de pirater un système.</p><p>Les leviers classiques :</p><ul><li><b>L’urgence</b> : « Votre compte sera bloqué dans 24 h ! »</li><li><b>L’autorité</b> : « Ici la police, votre banque, Microsoft… »</li><li><b>La peur</b> : « Une amende impayée… »</li><li><b>L’appât</b> : « Vous avez gagné un iPhone ! »</li><li><b>L’émotion</b> : « Maman, j’ai cassé mon téléphone, aide-moi. »</li></ul>' },
            { t: 'check', q: 'Quel levier utilise « Votre compte sera bloqué dans 24 h » ?', a: 'L’urgence', w: ['L’humour', 'La patience', 'La transparence'] },
          ],
        },
        {
          id: 'c3l2', title: 'Les arnaques courantes en Belgique',
          cards: [
            { t: 'text', h: 'À connaître absolument', b: '<ul><li><b>« Coucou papa/maman »</b> sur WhatsApp : un « enfant » avec un nouveau numéro demande de l’argent en urgence.</li><li><b>Faux conseiller bancaire</b> au téléphone : il dit qu’une fraude est en cours et te fait « sécuriser » ton compte avec itsme ou ton lecteur de carte. En réalité, tu valides son virement.</li><li><b>Faux colis</b> : un SMS « bpost / DHL : frais de livraison de 1,99 € » mène à un faux site qui vole ta carte.</li><li><b>Faux support technique</b> : une fenêtre affiche « Votre PC est infecté, appelez Microsoft ».</li><li><b>Arnaques sur Marketplace et 2ememain</b> : faux acheteurs avec des liens de « paiement ».</li></ul>' },
            { t: 'check', q: 'Un « enfant » t’écrit d’un nouveau numéro pour un virement urgent. Que faire ?', a: 'L’appeler sur son ancien numéro pour vérifier', w: ['Payer vite pour l’aider', 'Envoyer ton code bancaire', 'Donner ton mot de passe'] },
          ],
        },
        {
          id: 'c3l3', title: 'Le réflexe qui sauve',
          cards: [
            { t: 'key', b: '<p><b>STOP – RÉFLÉCHIS – VÉRIFIE.</b> Dès qu’un message ou un appel te met sous <b>pression</b>, arrête-toi. Raccroche et rappelle toi-même l’organisme, avec le numéro officiel (au dos de ta carte, sur le site officiel).</p>' },
            { t: 'text', h: 'Les règles d’or', b: '<ul><li>Une <b>banque</b>, la <b>police</b> ou un <b>service public</b> ne te demandera <b>jamais</b> ton code PIN, ton mot de passe, tes codes de lecteur de carte, ni de confirmer une opération itsme que tu n’as pas lancée toi-même.</li><li>Personne de légitime ne te demande de payer en <b>cartes cadeaux</b> ou en <b>cryptomonnaies</b>.</li></ul>' },
            { t: 'check', q: 'Ta « banque » te demande au téléphone de confirmer une opération itsme. Que fais-tu ?', a: 'Je raccroche et j’appelle ma banque au numéro officiel', w: ['Je confirme rapidement', 'Je donne mon code PIN', 'Je lui envoie une photo de ma carte'] },
          ],
        },
      ],
      quiz: [
        { id: 'c3q1', q: 'Qu’est-ce que l’ingénierie sociale ?', a: 'Manipuler une personne pour qu’elle fasse une erreur', w: ['Construire des routes', 'Un type d’antivirus', 'Un réseau social'] },
        { id: 'c3q2', q: 'Quel est le point commun de la plupart des arnaques ?', a: 'Elles mettent la victime sous pression', w: ['Elles sont toujours en anglais', 'Elles arrivent par courrier postal', 'Elles sont gratuites'] },
        { id: 'c3q3', q: 'Ta banque peut-elle te demander ton code PIN par téléphone ?', a: 'Jamais', w: ['Oui, en cas d’urgence', 'Oui, le week-end', 'Oui, si elle se présente poliment'] },
        { id: 'c3q4', q: 'Un SMS « bpost : payez 1,99 € de frais de livraison » est très probablement…', a: 'Une arnaque', w: ['Un vrai message', 'Une erreur sans danger', 'Un cadeau'] },
        { id: 'c3q5', q: 'Une fenêtre dit « Votre PC est infecté, appelez Microsoft au… ». C’est…', a: 'Une arnaque au faux support technique', w: ['Un vrai message de Windows', 'Un conseil utile', 'Une mise à jour'] },
        { id: 'c3q6', q: 'Quel moyen de paiement doit alerter immédiatement ?', a: 'Les cartes cadeaux ou les cryptomonnaies demandées par un inconnu', w: ['Le virement à ton propriétaire habituel', 'Le paiement au supermarché', 'La domiciliation de ta facture d’électricité'] },
        { id: 'c3q7', q: 'Quel est le réflexe face à un message qui presse ?', a: 'Stop, réfléchir, vérifier par un autre canal', w: ['Répondre tout de suite', 'Transférer à tous ses contacts', 'Cliquer pour voir'] },
        { id: 'c3q8', ...TF('Un vrai conseiller bancaire peut te demander de valider dans itsme une opération que tu n’as pas faite.', false, 'Jamais : c’est l’arnaque au faux conseiller.') },
      ],
    },
    {
      id: 'c4', emoji: '🎣', title: 'Le phishing (hameçonnage)',
      summary: 'Repérer les faux e-mails, SMS, appels et QR codes.',
      lessons: [
        {
          id: 'c4l1', title: 'Repérer un faux e-mail',
          cards: [
            { t: 'text', h: 'Les indices', b: '<ul><li><b>L’adresse de l’expéditeur</b> : regarde l’adresse complète, pas le nom affiché (« Belfius » &lt;service@belfius-verif.xyz&gt;).</li><li><b>Le lien</b> : sur ordinateur, survole-le sans cliquer pour voir où il mène réellement. Vérifie le vrai domaine.</li><li><b>Le ton</b> : urgence, menace, gain trop beau.</li><li><b>Les salutations vagues</b> (« Cher client »), les fautes, même si les escrocs écrivent de mieux en mieux grâce à l’IA.</li><li><b>La demande</b> : se connecter, payer, donner des codes, ouvrir une pièce jointe.</li></ul>' },
            { t: 'check', q: 'Que faut-il regarder en priorité pour un expéditeur ?', a: 'L’adresse e-mail complète', w: ['Le nom affiché', 'La couleur du logo', 'L’heure d’envoi'] },
          ],
        },
        {
          id: 'c4l2', title: 'SMS, appels et QR codes',
          cards: [
            { t: 'text', h: 'Le phishing a plusieurs visages', b: '<ul><li><b>Smishing</b> : par SMS ou WhatsApp (faux colis, fausse amende, faux remboursement).</li><li><b>Vishing</b> : par téléphone (faux banquier, faux policier). Le numéro affiché peut être <b>falsifié</b> pour ressembler au vrai.</li><li><b>Quishing</b> : par QR code (faux QR collés sur des parcmètres ou dans des courriers).</li></ul>' },
            { t: 'check', q: 'Le numéro affiché lors d’un appel prouve-t-il l’identité de l’appelant ?', a: 'Non, il peut être falsifié', w: ['Oui, toujours', 'Oui, si c’est un numéro belge', 'Oui, si l’appel est long'] },
          ],
        },
        {
          id: 'c4l3', title: 'Que faire d’un message suspect ?',
          cards: [
            { t: 'key', b: '<p>En Belgique : <b>transfère les e-mails suspects à suspect@safeonweb.be</b>, puis supprime-les. Les liens dangereux sont ensuite bloqués pour tout le monde. Pour un SMS, fais une capture d’écran et envoie-la à la même adresse.</p>' },
            { t: 'text', h: 'Et si j’ai cliqué ?', b: '<ul><li>Cliqué sans rien remplir : ferme la page, en général pas de drame.</li><li>Saisi un <b>mot de passe</b> : change-le immédiatement, partout où tu l’utilisais.</li><li>Donné des <b>données bancaires</b> ou validé quelque chose : appelle <b>Card Stop au 078 170 170</b> et ta banque tout de suite.</li></ul>' },
            { t: 'check', q: 'À quelle adresse transférer un e-mail suspect en Belgique ?', a: 'suspect@safeonweb.be', w: ['police@belgique.be', 'virus@google.com', 'Je réponds à l’expéditeur'] },
          ],
        },
      ],
      quiz: [
        { id: 'c4q1', q: 'Qu’est-ce que le phishing ?', a: 'Un faux message qui cherche à te voler des infos ou de l’argent', w: ['Un sport nautique', 'Un antivirus', 'Une mise à jour'] },
        { id: 'c4q2', q: 'Qu’est-ce que le smishing ?', a: 'Le phishing par SMS', w: ['Le phishing par courrier postal', 'Un virus de clé USB', 'Un réseau Wi-Fi'] },
        { id: 'c4q3', q: 'Qu’est-ce que le vishing ?', a: 'Le phishing par appel téléphonique', w: ['Le phishing par vidéo YouTube', 'Une technique de pêche', 'Un logiciel'] },
        { id: 'c4q4', q: 'Comment vérifier où mène un lien sur ordinateur ?', a: 'Le survoler sans cliquer', w: ['Cliquer pour voir', 'Le copier dans un SMS', 'Impossible à vérifier'] },
        { id: 'c4q5', q: 'Quel est le numéro de Card Stop en Belgique ?', a: '078 170 170', w: ['112', '101', '0800 00 000'] },
        { id: 'c4q6', q: 'Tu as saisi ton mot de passe sur un faux site. Que faire ?', a: 'Le changer immédiatement partout où il est utilisé', w: ['Attendre', 'Supprimer l’e-mail et oublier', 'Éteindre la box'] },
        { id: 'c4q7', ...TF('Grâce à l’IA, les e-mails d’arnaque contiennent de moins en moins de fautes.', true) },
        { id: 'c4q8', q: 'Qu’est-ce que le quishing ?', a: 'Une arnaque par faux QR code', w: ['Un quiz en ligne', 'Un virus de clavier', 'Un jeu vidéo'] },
      ],
    },

    // ================================================================ PARTIE 2
    {
      id: 'c5', emoji: '🔑', title: 'Les mots de passe',
      summary: 'Longs, uniques, et gardés dans un gestionnaire.',
      lessons: [
        {
          id: 'c5l1', title: 'La longueur avant tout',
          cards: [
            { t: 'text', h: 'Comment les pirates devinent', b: '<p>Les pirates testent automatiquement des milliards de combinaisons, en commençant par les mots de passe courants (123456, motdepasse, azerty, prénom + année…). Plus un mot de passe est <b>long</b>, plus il faut de temps pour le trouver.</p>' },
            { t: 'text', h: 'La phrase de passe', b: '<p>Une <b>phrase de passe</b> de plusieurs mots au hasard est longue <b>et</b> facile à retenir : <code>Girafe-Bleue-Mange-17-Croissants</code>. Elle est bien plus solide que <code>P@ssw0rd!</code>.</p>' },
            { t: 'check', q: 'Lequel est le plus solide ?', a: 'Girafe-Bleue-Mange-17-Croissants', w: ['P@ssw0rd!', 'azerty123', 'Loqmen2001'] },
          ],
        },
        {
          id: 'c5l2', title: 'Un mot de passe par compte',
          cards: [
            { t: 'text', h: 'Le danger de la réutilisation', b: '<p>Des sites se font régulièrement voler leurs bases de mots de passe. Les pirates essaient ensuite ces identifiants <b>sur tous les autres sites</b> (Gmail, Instagram, banque…). Si tu utilises le même mot de passe partout, <b>une seule fuite ouvre tous tes comptes</b>.</p>' },
            { t: 'fact', b: '<p>Le site <b>haveibeenpwned.com</b> permet de vérifier si ton adresse e-mail apparaît dans une fuite de données connue.</p>' },
            { t: 'check', q: 'Pourquoi ne jamais réutiliser un mot de passe ?', a: 'Une seule fuite donnerait accès à tous tes comptes', w: ['C’est interdit par la loi', 'Ça ralentit le PC', 'Ça use le clavier'] },
          ],
        },
        {
          id: 'c5l3', title: 'Le gestionnaire de mots de passe',
          cards: [
            { t: 'text', h: 'Un coffre-fort pour tout retenir', b: '<p>Un <b>gestionnaire de mots de passe</b> crée et retient des mots de passe longs et différents pour chaque site. Tu n’as plus qu’<b>un seul mot de passe maître</b> à retenir (une bonne phrase de passe).</p><p>Exemples : <b>Bitwarden</b> (libre, version gratuite), le gestionnaire intégré d’Apple (« Mots de passe ») ou de Google, 1Password, KeePass…</p>' },
            { t: 'key', b: '<p>Priorité absolue : un mot de passe <b>unique et très solide</b> pour ta <b>boîte e-mail</b>. Avec elle, un pirate peut réinitialiser tous tes autres comptes via « mot de passe oublié ».</p>' },
            { t: 'check', q: 'Quel compte protéger en priorité ?', a: 'La boîte e-mail principale', w: ['Un vieux forum', 'Un site de recettes', 'Un jeu gratuit'] },
          ],
        },
      ],
      quiz: [
        { id: 'c5q1', q: 'Quel est le critère le plus important d’un mot de passe ?', a: 'Sa longueur', w: ['Sa couleur', 'Qu’il contienne ton prénom', 'Qu’il soit facile à deviner'] },
        { id: 'c5q2', q: 'Qu’est-ce qu’une phrase de passe ?', a: 'Plusieurs mots au hasard formant un long mot de passe', w: ['Une phrase écrite sur un post-it', 'Ta date de naissance', 'Le nom de ton animal'] },
        { id: 'c5q3', q: 'Que permet haveibeenpwned.com ?', a: 'Vérifier si ton e-mail figure dans une fuite connue', w: ['Pirater un compte', 'Créer un site web', 'Télécharger des films'] },
        { id: 'c5q4', q: 'Que fait un gestionnaire de mots de passe ?', a: 'Il crée et retient des mots de passe uniques pour chaque site', w: ['Il pirate les sites', 'Il supprime les virus', 'Il accélère Internet'] },
        { id: 'c5q5', q: 'Lequel est un gestionnaire de mots de passe libre ?', a: 'Bitwarden', w: ['WhatsApp', 'Chrome Dino', 'Excel'] },
        { id: 'c5q6', q: 'Pourquoi la boîte e-mail est-elle le compte le plus important ?', a: 'Elle permet de réinitialiser tous les autres comptes', w: ['Elle contient des jeux', 'Elle est payante', 'Elle est publique'] },
        { id: 'c5q7', ...TF('Utiliser le même mot de passe partout est sans risque s’il est long.', false, 'Une seule fuite suffirait à tout ouvrir.') },
        { id: 'c5q8', q: 'Lequel est un mot de passe très faible ?', a: '123456', w: ['Tortue-Violon-Neige-42', 'Un mot de passe généré par Bitwarden', 'Rivière-Orange-Calme-Piano'] },
      ],
    },
    {
      id: 'c6', emoji: '📲', title: 'La double authentification',
      summary: '2FA, applications d’authentification, clés et passkeys.',
      lessons: [
        {
          id: 'c6l1', title: 'Deux preuves valent mieux qu’une',
          cards: [
            { t: 'text', h: 'Le principe', b: '<p>La <b>double authentification</b> (2FA ou MFA) demande deux preuves de natures différentes :</p><ul><li>quelque chose que tu <b>sais</b> (le mot de passe) ;</li><li>quelque chose que tu <b>possèdes</b> (ton téléphone, une clé) ;</li><li>ou quelque chose que tu <b>es</b> (empreinte, visage).</li></ul><p>Même si ton mot de passe est volé, le pirate est bloqué sans la deuxième preuve.</p>' },
            { t: 'check', q: 'Ton mot de passe a fuité mais la 2FA est active. Le pirate…', a: 'reste bloqué sans la deuxième preuve', w: ['entre quand même facilement', 'efface ton téléphone', 'devient propriétaire du compte'] },
          ],
        },
        {
          id: 'c6l2', title: 'Les différentes méthodes',
          cards: [
            { t: 'text', h: 'De la plus faible à la plus forte', b: '<ol><li><b>Code par SMS</b> : mieux que rien, mais interceptable (vol de carte SIM).</li><li><b>Application d’authentification</b> (Google Authenticator, Microsoft Authenticator, Authy…) : un code qui change toutes les 30 secondes. Bien plus sûr.</li><li><b>Clé de sécurité physique</b> et <b>passkeys</b> : la méthode la plus solide, résistante au phishing.</li></ol>' },
            { t: 'text', h: 'Les passkeys', b: '<p>Une <b>passkey</b> (clé d’accès) remplace le mot de passe : tu te connectes avec ton empreinte ou ton visage sur ton téléphone. Elle est liée au vrai site : impossible de la donner à un faux site. Google, Apple, Microsoft, WhatsApp et de plus en plus de services la proposent.</p>' },
            { t: 'check', q: 'Quelle méthode résiste le mieux au phishing ?', a: 'Les passkeys et clés physiques', w: ['Le code par SMS', 'Le mot de passe seul', 'La question secrète'] },
          ],
        },
        {
          id: 'c6l3', title: 'Le piège du code reçu',
          cards: [
            { t: 'key', b: '<p>Un code reçu par SMS ou dans une app est <b>uniquement pour toi</b>. Si quelqu’un te le demande (même « WhatsApp », même ta « banque », même un « ami »), c’est une arnaque : il est en train de se connecter à ton compte.</p>' },
            { t: 'fact', b: '<p>En Belgique, <b>itsme</b> sert à la fois d’identité numérique et de confirmation des paiements. Lis toujours ce que tu confirmes : ne valide <b>jamais</b> une demande que tu n’as pas lancée toi-même.</p>' },
            { t: 'check', q: 'Un « ami » te demande le code à 6 chiffres que tu viens de recevoir. C’est…', a: 'Une tentative de piratage de ton compte', w: ['Normal entre amis', 'Un jeu', 'Une mise à jour'] },
          ],
        },
      ],
      quiz: [
        { id: 'c6q1', q: 'Que signifie 2FA ?', a: 'Authentification à deux facteurs', w: ['Deux fichiers ajoutés', 'Double Wi-Fi activé', 'Deuxième fenêtre ouverte'] },
        { id: 'c6q2', q: 'Une empreinte digitale est un facteur…', a: 'que tu es', w: ['que tu sais', 'que tu possèdes', 'que tu achètes'] },
        { id: 'c6q3', q: 'Pourquoi le code par SMS est-il la méthode la plus faible ?', a: 'Il peut être intercepté (vol de carte SIM)', w: ['Il est trop long', 'Il est payant', 'Il n’existe pas en Belgique'] },
        { id: 'c6q4', q: 'Qu’est-ce qu’une application d’authentification ?', a: 'Une app qui génère des codes temporaires', w: ['Un antivirus', 'Un réseau social', 'Un navigateur'] },
        { id: 'c6q5', q: 'Pourquoi une passkey résiste-t-elle au phishing ?', a: 'Elle est liée au vrai site et ne fonctionne pas sur un faux', w: ['Elle est très longue', 'Elle change de couleur', 'Elle est écrite sur papier'] },
        { id: 'c6q6', q: 'Que faire si quelqu’un te demande ton code de connexion ?', a: 'Refuser : c’est une arnaque', w: ['Le donner s’il est poli', 'Le donner à moitié', 'Le publier'] },
        { id: 'c6q7', ...TF('Il ne faut jamais valider dans itsme une demande qu’on n’a pas lancée soi-même.', true) },
        { id: 'c6q8', ...TF('Avec la 2FA, un mot de passe volé suffit quand même au pirate.', false) },
      ],
    },
    {
      id: 'c7', emoji: '🔄', title: 'Mises à jour et antivirus',
      summary: 'La protection la plus simple et la plus efficace.',
      lessons: [
        {
          id: 'c7l1', title: 'Mettre à jour, toujours',
          cards: [
            { t: 'text', h: 'La règle numéro 1', b: '<p>Active les <b>mises à jour automatiques</b> partout : système (Windows, macOS, iOS, Android), navigateur, applications, et même la box et les objets connectés.</p><p>Un appareil qui ne reçoit plus de mises à jour de sécurité (vieux téléphone, Windows 10 depuis octobre 2025) devrait être remplacé ou ne plus servir pour la banque et les comptes importants.</p>' },
            { t: 'check', q: 'Quelle est la protection la plus simple et la plus efficace ?', a: 'Installer les mises à jour', w: ['Éteindre l’écran', 'Changer de fond d’écran', 'Acheter une souris'] },
          ],
        },
        {
          id: 'c7l2', title: 'L’antivirus',
          cards: [
            { t: 'text', h: 'Ce qu’il faut vraiment', b: '<ul><li>Sur Windows, <b>Microsoft Defender</b> est intégré, gratuit et suffisant pour la plupart des gens, s’il est à jour.</li><li>Sur Mac, iPhone et Android, le système intègre déjà des protections. La meilleure protection est d’installer les apps <b>uniquement depuis les magasins officiels</b>.</li><li>Méfie-toi des « antivirus » qui apparaissent dans une publicité en criant que tu es infecté : ce sont souvent eux, les virus.</li></ul>' },
            { t: 'check', q: 'Quel antivirus est intégré gratuitement à Windows ?', a: 'Microsoft Defender', w: ['Aucun', 'WannaCry', 'Google Drive'] },
          ],
        },
        {
          id: 'c7l3', title: 'Le pare-feu',
          cards: [
            { t: 'text', h: 'Le portier', b: '<p>Le <b>pare-feu</b> (firewall) filtre les connexions qui entrent et sortent. Ta box en a un, et Windows et macOS aussi. Laisse-les <b>activés</b>.</p>' },
            { t: 'key', b: '<p>Antivirus + pare-feu + mises à jour = la base. Mais aucun outil ne protège si tu donnes toi-même ton code à un escroc : <b>le meilleur antivirus, c’est ta vigilance</b>.</p>' },
            { t: 'check', q: 'Que fait un pare-feu ?', a: 'Il filtre les connexions entrantes et sortantes', w: ['Il éteint le PC s’il fait chaud', 'Il sauvegarde les photos', 'Il écrit les mots de passe'] },
          ],
        },
      ],
      quiz: [
        { id: 'c7q1', q: 'Que faut-il activer sur tous ses appareils ?', a: 'Les mises à jour automatiques', w: ['Le mode avion permanent', 'Le Bluetooth en permanence', 'Le partage de fichiers public'] },
        { id: 'c7q2', q: 'Microsoft Defender est-il suffisant pour la plupart des gens ?', a: 'Oui, s’il est à jour', w: ['Non, jamais', 'Seulement sur Mac', 'Il n’existe plus'] },
        { id: 'c7q3', q: 'Une pub crie « Votre PC est infecté, téléchargez cet antivirus ». C’est…', a: 'Probablement un piège', w: ['Une alerte fiable', 'Une obligation', 'Un message de la police'] },
        { id: 'c7q4', q: 'Quelle est la meilleure protection sur smartphone ?', a: 'Installer les apps depuis les magasins officiels', w: ['Installer des apps depuis des liens SMS', 'Désactiver les mises à jour', 'Débrider le téléphone'] },
        { id: 'c7q5', q: 'Où trouve-t-on des pare-feu ?', a: 'Dans la box et dans le système de l’ordinateur', w: ['Dans la souris', 'Dans l’écran', 'Dans le câble d’alimentation'] },
        { id: 'c7q6', q: 'Que faire d’un vieux téléphone sans mises à jour de sécurité ?', a: 'Ne plus l’utiliser pour la banque et les comptes importants', w: ['L’utiliser pour tout', 'Le prêter à quelqu’un pour sa banque', 'Rien, ce n’est pas grave'] },
        { id: 'c7q7', ...TF('Le meilleur antivirus ne protège pas si tu donnes ton code à un escroc.', true) },
        { id: 'c7q8', ...TF('Il est conseillé de désactiver le pare-feu pour aller plus vite.', false) },
      ],
    },
    {
      id: 'c8', emoji: '📱', title: 'Sécuriser son smartphone',
      summary: 'Verrouillage, applications, permissions, perte et vol.',
      lessons: [
        {
          id: 'c8l1', title: 'Le verrouillage',
          cards: [
            { t: 'text', h: 'La première porte', b: '<ul><li>Un <b>code à 6 chiffres</b> minimum (pas 123456, ni ta date de naissance), plus l’empreinte ou le visage.</li><li>Un <b>verrouillage automatique</b> après 30 secondes ou 1 minute.</li><li>Masque le contenu des notifications sur l’écran verrouillé : sinon, un voleur peut lire tes codes SMS.</li></ul>' },
            { t: 'fact', b: '<p>Sur iPhone, active la <b>protection en cas de vol de l’appareil</b> (Réglages › Face ID et code) : hors des lieux familiers, les réglages sensibles exigent Face ID, même si le voleur connaît ton code.</p>' },
            { t: 'check', q: 'Pourquoi masquer le contenu des notifications sur l’écran verrouillé ?', a: 'Pour qu’un voleur ne lise pas tes codes reçus par SMS', w: ['Pour économiser la batterie', 'Pour la beauté', 'Ce n’est pas utile'] },
          ],
        },
        {
          id: 'c8l2', title: 'Les applications et leurs permissions',
          cards: [
            { t: 'text', h: 'Qui accède à quoi ?', b: '<ul><li>Installe les apps <b>uniquement</b> depuis l’App Store ou Google Play.</li><li>Vérifie les <b>permissions</b> : une lampe de poche n’a pas besoin de tes contacts ni de ton micro.</li><li>Supprime les apps que tu n’utilises plus.</li><li>Ne « jailbreake » et ne « roote » pas ton téléphone : cela retire ses protections.</li></ul>' },
            { t: 'check', q: 'Une app de lampe de poche demande l’accès à tes contacts. Que faire ?', a: 'Refuser et se méfier de l’app', w: ['Accepter, c’est normal', 'Lui donner aussi le micro', 'Désactiver le code de verrouillage'] },
          ],
        },
        {
          id: 'c8l3', title: 'Perte ou vol',
          cards: [
            { t: 'text', h: 'Se préparer avant', b: '<ul><li>Active <b>Localiser</b> (iPhone) ou <b>Localiser mon appareil</b> (Android) : tu pourras localiser, verrouiller ou effacer le téléphone à distance.</li><li>Active la <b>sauvegarde</b> automatique (iCloud, Google).</li><li>Mets un <b>code PIN sur ta carte SIM</b>.</li></ul>' },
            { t: 'text', h: 'Si on te le vole', b: '<ol><li>Verrouille-le ou efface-le à distance.</li><li>Appelle ton <b>opérateur</b> pour bloquer la SIM.</li><li>Si ton app bancaire était dessus, préviens ta <b>banque</b> ou Card Stop (078 170 170).</li><li>Change le mot de passe de ton compte Apple ou Google.</li><li>Porte plainte à la police.</li></ol>' },
            { t: 'check', q: 'Quelle fonction permet d’effacer un téléphone volé à distance ?', a: 'Localiser / Localiser mon appareil', w: ['Le mode avion', 'Le Bluetooth', 'La lampe de poche'] },
          ],
        },
      ],
      quiz: [
        { id: 'c8q1', q: 'Quel code de verrouillage est conseillé au minimum ?', a: '6 chiffres non évidents', w: ['4 fois le même chiffre', 'Pas de code', 'Ta date de naissance'] },
        { id: 'c8q2', q: 'Que signifie « jailbreaker » un iPhone ?', a: 'Retirer ses protections pour installer n’importe quoi', w: ['Le mettre à jour', 'Le recharger plus vite', 'Le nettoyer'] },
        { id: 'c8q3', q: 'D’où installer ses applications ?', a: 'Uniquement de l’App Store ou de Google Play', w: ['D’un lien reçu par SMS', 'D’un site de téléchargement inconnu', 'D’un message WhatsApp'] },
        { id: 'c8q4', q: 'Qui appeler pour bloquer la carte SIM d’un téléphone volé ?', a: 'L’opérateur mobile', w: ['Le fabricant de la coque', 'Un ami', 'Personne'] },
        { id: 'c8q5', q: 'Que fait la protection en cas de vol de l’appareil sur iPhone ?', a: 'Elle exige Face ID pour les réglages sensibles hors des lieux familiers', w: ['Elle accélère l’iPhone', 'Elle bloque les appels', 'Elle désactive la caméra'] },
        { id: 'c8q6', q: 'Pourquoi supprimer les apps inutilisées ?', a: 'Pour réduire les accès à tes données et les risques', w: ['Pour changer de fond d’écran', 'C’est obligatoire', 'Pour recevoir plus de pubs'] },
        { id: 'c8q7', ...TF('Il faut activer « Localiser » avant de perdre son téléphone.', true) },
        { id: 'c8q8', ...TF('Une app de jeu a forcément besoin d’accéder à tes SMS.', false) },
      ],
    },
    {
      id: 'c9', emoji: '🖥️', title: 'Sécuriser son ordinateur',
      summary: 'Comptes, chiffrement, téléchargements, clés USB et macros.',
      lessons: [
        {
          id: 'c9l1', title: 'Les bons réglages',
          cards: [
            { t: 'text', h: 'À faire une fois', b: '<ul><li>Un <b>mot de passe</b> ou un code PIN de session (Windows Hello).</li><li>Le <b>verrouillage</b> dès que tu t’éloignes : <b>Windows + L</b> sur PC, Ctrl + Cmd + Q sur Mac.</li><li>Le <b>chiffrement du disque</b> : BitLocker ou « chiffrement de l’appareil » sur Windows, FileVault sur Mac. Un voleur ne pourra pas lire tes fichiers.</li><li>Pour l’usage quotidien, idéalement un compte <b>utilisateur standard</b> plutôt qu’administrateur.</li></ul>' },
            { t: 'check', q: 'Quel raccourci verrouille un PC Windows ?', a: 'Windows + L', w: ['Ctrl + C', 'Alt + F4', 'Ctrl + Z'] },
          ],
        },
        {
          id: 'c9l2', title: 'Les pièges classiques',
          cards: [
            { t: 'text', h: 'À éviter', b: '<ul><li><b>Pièces jointes</b> inattendues, surtout .zip, .exe, .js, .iso, .html.</li><li>Documents Office qui demandent d’« <b>activer les macros</b> » ou « activer le contenu » : c’est une technique très utilisée pour installer des virus.</li><li><b>Clés USB trouvées</b> : ne les branche jamais. Elles peuvent contenir un virus ou même se faire passer pour un clavier.</li><li><b>Logiciels piratés</b> et « cracks » : un cadeau empoisonné.</li></ul>' },
            { t: 'check', q: 'Un document Word te demande d’« activer les macros ». Que faire ?', a: 'Refuser, sauf si tu es sûr de sa provenance', w: ['Accepter pour lire le document', 'Activer et transférer à tous', 'Désactiver l’antivirus'] },
          ],
        },
      ],
      quiz: [
        { id: 'c9q1', q: 'À quoi sert le chiffrement du disque (BitLocker, FileVault) ?', a: 'À rendre tes fichiers illisibles pour un voleur', w: ['À accélérer le PC', 'À compresser les fichiers', 'À imprimer plus vite'] },
        { id: 'c9q2', q: 'Comment s’appelle le chiffrement de disque sur Mac ?', a: 'FileVault', w: ['BitLocker', 'Defender', 'iCloud'] },
        { id: 'c9q3', q: 'Que faire d’une clé USB trouvée dans la rue ?', a: 'Ne pas la brancher', w: ['La brancher pour trouver le propriétaire', 'La brancher sur le PC du travail', 'L’ouvrir en mode administrateur'] },
        { id: 'c9q4', q: 'Pourquoi utiliser un compte standard plutôt qu’administrateur au quotidien ?', a: 'Un virus aura moins de droits pour agir', w: ['Le PC sera plus beau', 'Pour avoir plus de jeux', 'C’est plus rapide'] },
        { id: 'c9q5', q: 'Quelle pièce jointe est la plus suspecte ?', a: 'facture.zip reçue d’un inconnu', w: ['Une photo de ta famille envoyée par ta sœur', 'Un PDF que tu attendais de ton école', 'Ton relevé téléchargé toi-même sur le site de ta banque'] },
        { id: 'c9q6', q: 'Quel est le nom de la connexion par visage ou code PIN sur Windows ?', a: 'Windows Hello', w: ['Windows Bye', 'Face Time', 'Windows Defender'] },
        { id: 'c9q7', ...TF('Activer les macros d’un document inconnu est une technique classique d’infection.', true) },
        { id: 'c9q8', ...TF('Les logiciels « crackés » sont sans danger.', false) },
      ],
    },

    // ================================================================ PARTIE 3
    {
      id: 'c10', emoji: '💾', title: 'Sauvegardes et rançongiciels',
      summary: 'La règle 3-2-1, ta meilleure assurance.',
      lessons: [
        {
          id: 'c10l1', title: 'Le rançongiciel',
          cards: [
            { t: 'text', h: 'Le kidnapping de tes fichiers', b: '<p>Un <b>rançongiciel</b> chiffre tous tes fichiers (photos, documents) et affiche une demande de rançon, souvent en cryptomonnaie. Il touche les particuliers, mais aussi les hôpitaux, les communes et les entreprises.</p><p>Les autorités, dont le CCB, conseillent de <b>ne pas payer</b> : rien ne garantit qu’on récupère les fichiers, et cela finance les criminels.</p>' },
            { t: 'check', q: 'Que recommandent les autorités face à une demande de rançon ?', a: 'Ne pas payer', w: ['Payer vite', 'Payer la moitié', 'Négocier seul'] },
          ],
        },
        {
          id: 'c10l2', title: 'La règle 3-2-1',
          cards: [
            { t: 'text', h: 'Ta meilleure assurance', b: '<ul><li><b>3</b> copies de tes données importantes ;</li><li>sur <b>2</b> supports différents (ordinateur + disque externe, par exemple) ;</li><li>dont <b>1</b> hors de chez toi ou hors ligne (cloud, ou disque externe débranché et rangé ailleurs).</li></ul><p>Le disque externe doit être <b>débranché</b> après la sauvegarde : sinon, un rançongiciel le chiffrera aussi.</p>' },
            { t: 'check', q: 'Que signifie le « 1 » de la règle 3-2-1 ?', a: 'Une copie hors de chez soi ou hors ligne', w: ['Un seul mot de passe', 'Une seule photo', 'Un seul ordinateur'] },
          ],
        },
        {
          id: 'c10l3', title: 'Tester sa sauvegarde',
          cards: [
            { t: 'key', b: '<p>Une sauvegarde qu’on n’a jamais essayé de <b>restaurer</b> n’est qu’un espoir. Une fois de temps en temps, essaie de récupérer un fichier depuis ta sauvegarde.</p>' },
            { t: 'text', h: 'Les outils simples', b: '<ul><li>Windows : « Sauvegarde Windows » ou OneDrive (avec la corbeille et l’historique des versions).</li><li>Mac : <b>Time Machine</b> sur un disque externe.</li><li>Téléphone : sauvegarde iCloud ou Google activée.</li></ul>' },
            { t: 'check', q: 'Comment vérifier qu’une sauvegarde fonctionne ?', a: 'Essayer de restaurer un fichier', w: ['Regarder la couleur du disque', 'Attendre une panne', 'Impossible de vérifier'] },
          ],
        },
      ],
      quiz: [
        { id: 'c10q1', q: 'Que fait un rançongiciel ?', a: 'Il chiffre tes fichiers et réclame une rançon', w: ['Il fait des sauvegardes', 'Il accélère le PC', 'Il nettoie les virus'] },
        { id: 'c10q2', q: 'Combien de copies demande la règle 3-2-1 ?', a: '3', w: ['1', '2', '10'] },
        { id: 'c10q3', q: 'Sur combien de supports différents ?', a: '2', w: ['1', '3', '5'] },
        { id: 'c10q4', q: 'Pourquoi débrancher le disque de sauvegarde ?', a: 'Pour qu’un rançongiciel ne puisse pas le chiffrer', w: ['Pour économiser l’électricité seulement', 'Pour qu’il refroidisse', 'C’est inutile'] },
        { id: 'c10q5', q: 'Quel outil de sauvegarde est intégré aux Mac ?', a: 'Time Machine', w: ['BitLocker', 'Defender', 'Paint'] },
        { id: 'c10q6', q: 'Pourquoi ne pas payer une rançon ?', a: 'Rien ne garantit le retour des fichiers et cela finance les criminels', w: ['C’est trop cher', 'La banque refuse toujours', 'Les rançons sont toujours fausses'] },
        { id: 'c10q7', ...TF('Une sauvegarde jamais testée peut se révéler inutilisable.', true) },
        { id: 'c10q8', ...TF('Un disque de sauvegarde branché en permanence protège contre les rançongiciels.', false) },
      ],
    },
    {
      id: 'c11', emoji: '🕵️', title: 'Vie privée et données personnelles',
      summary: 'Ce que tu partages, tes droits (RGPD) et les bons réglages.',
      lessons: [
        {
          id: 'c11l1', title: 'Ce que tu laisses derrière toi',
          cards: [
            { t: 'text', h: 'Ton empreinte numérique', b: '<p>Chaque publication, chaque photo, chaque « j’aime » laisse des traces. Les escrocs s’en servent pour te connaître : date de naissance, prénom des enfants, nom de l’animal, lieu de vacances (« je suis à l’étranger »), et donc les réponses aux questions de sécurité.</p><ul><li>Mets tes réseaux sociaux en <b>privé</b>.</li><li>Évite de publier en direct que tu es en vacances.</li><li>Ne publie jamais ta <b>carte d’identité</b>, ton billet d’avion ni ta carte bancaire.</li></ul>' },
            { t: 'check', q: 'Pourquoi éviter de publier en direct « je suis en vacances » ?', a: 'Cela indique que ta maison est vide et aide les escrocs', w: ['Ça use la batterie', 'C’est interdit', 'Ça n’a aucun effet'] },
          ],
        },
        {
          id: 'c11l2', title: 'Tes droits : le RGPD',
          cards: [
            { t: 'text', h: 'La loi européenne', b: '<p>Le <b>RGPD</b> (Règlement général sur la protection des données), en vigueur depuis le <b>25 mai 2018</b>, te donne des droits sur tes données :</p><ul><li><b>accès</b> : savoir ce qu’une entreprise sait sur toi ;</li><li><b>rectification</b> : corriger ;</li><li><b>effacement</b> (« droit à l’oubli ») ;</li><li><b>opposition</b>, notamment au marketing.</li></ul><p>En Belgique, tu peux porter plainte auprès de l’<b>Autorité de protection des données</b> (APD).</p>' },
            { t: 'check', q: 'Depuis quand le RGPD s’applique-t-il ?', a: 'Le 25 mai 2018', w: ['1995', '2010', '2025'] },
          ],
        },
        {
          id: 'c11l3', title: 'Cookies et pistage',
          cards: [
            { t: 'text', h: 'Les bons réflexes', b: '<ul><li>Sur les bandeaux de cookies, choisis <b>« Refuser »</b> ou « Uniquement nécessaires ».</li><li>Les photos contiennent parfois des <b>métadonnées</b>, dont la position GPS : beaucoup de réseaux sociaux les retirent, mais pas forcément l’e-mail ni certaines messageries.</li><li>Vérifie régulièrement les <b>autorisations de localisation</b> de tes apps.</li></ul>' },
            { t: 'check', q: 'Que peuvent contenir les métadonnées d’une photo ?', a: 'Le lieu où elle a été prise', w: ['Ton mot de passe', 'Ton code PIN', 'Rien du tout'] },
          ],
        },
      ],
      quiz: [
        { id: 'c11q1', q: 'Que signifie RGPD ?', a: 'Règlement général sur la protection des données', w: ['Réseau global pour les données', 'Règle de gestion des PC', 'Registre général des pirates'] },
        { id: 'c11q2', q: 'Quelle autorité belge reçoit les plaintes sur les données personnelles ?', a: 'L’Autorité de protection des données (APD)', w: ['La SNCB', 'Le Sénat', 'Proximus'] },
        { id: 'c11q3', q: 'Que permet le droit d’accès ?', a: 'Savoir quelles données une entreprise a sur toi', w: ['Entrer dans ses bureaux', 'Voir les données des autres', 'Avoir Internet gratuit'] },
        { id: 'c11q4', q: 'Quel choix faire sur un bandeau de cookies pour protéger sa vie privée ?', a: 'Refuser ou « uniquement nécessaires »', w: ['Tout accepter', 'Fermer le navigateur pour toujours', 'Désactiver l’antivirus'] },
        { id: 'c11q5', q: 'Pourquoi les escrocs fouillent-ils tes réseaux sociaux ?', a: 'Pour deviner tes réponses de sécurité et personnaliser leurs arnaques', w: ['Pour te féliciter', 'Pour apprendre à cuisiner', 'Par hasard'] },
        { id: 'c11q6', q: 'Que ne faut-il jamais publier ?', a: 'Une photo de sa carte d’identité ou de sa carte bancaire', w: ['Une photo de paysage', 'Un plat cuisiné', 'Un coucher de soleil'] },
        { id: 'c11q7', ...TF('Le RGPD donne un droit à l’effacement de ses données.', true) },
        { id: 'c11q8', ...TF('Un compte de réseau social public ne présente aucun risque.', false) },
      ],
    },
    {
      id: 'c12', emoji: '🔐', title: 'Le chiffrement',
      summary: 'Le cadenas mathématique qui protège tes données.',
      lessons: [
        {
          id: 'c12l1', title: 'Le principe',
          cards: [
            { t: 'text', h: 'Rendre illisible', b: '<p>Le <b>chiffrement</b> transforme un message lisible en charabia, que seul celui qui possède la bonne <b>clé</b> peut retransformer. Sans la clé, même avec les ordinateurs les plus puissants, c’est pratiquement impossible à lire.</p>' },
            { t: 'text', h: 'Deux familles', b: '<ul><li><b>Symétrique</b> : la même clé ferme et ouvre, comme une clé de maison.</li><li><b>Asymétrique</b> : une clé <b>publique</b> pour fermer, que tout le monde peut avoir (comme une boîte aux lettres où chacun peut déposer), et une clé <b>privée</b> pour ouvrir, que toi seul possèdes.</li></ul>' },
            { t: 'check', q: 'Dans le chiffrement asymétrique, qui possède la clé privée ?', a: 'Seulement son propriétaire', w: ['Tout le monde', 'Le fournisseur d’accès', 'La police'] },
          ],
        },
        {
          id: 'c12l2', title: 'Le chiffrement au quotidien',
          cards: [
            { t: 'text', h: 'Où tu l’utilises sans le savoir', b: '<ul><li><b>HTTPS</b> : le cadenas des sites web.</li><li><b>Chiffrement de bout en bout</b> (WhatsApp, Signal, iMessage) : seuls toi et ton correspondant peuvent lire les messages, même pas l’entreprise.</li><li><b>Disque chiffré</b> : BitLocker, FileVault, et les smartphones verrouillés par code.</li><li><b>Wi-Fi WPA2/WPA3</b> : les échanges sans fil sont chiffrés.</li></ul>' },
            { t: 'check', q: 'Que signifie « chiffré de bout en bout » ?', a: 'Seuls l’expéditeur et le destinataire peuvent lire', w: ['Le message est public', 'L’entreprise lit tout', 'Le message est en morse'] },
          ],
        },
      ],
      quiz: [
        { id: 'c12q1', q: 'Que fait le chiffrement ?', a: 'Il rend un message illisible sans la bonne clé', w: ['Il compte les mots', 'Il traduit en anglais', 'Il supprime le message'] },
        { id: 'c12q2', q: 'Dans le chiffrement symétrique…', a: 'la même clé ferme et ouvre', w: ['il n’y a pas de clé', 'il faut deux ordinateurs', 'tout le monde peut lire'] },
        { id: 'c12q3', q: 'Quelle messagerie est connue pour son chiffrement de bout en bout ?', a: 'Signal', w: ['Les SMS classiques', 'Un e-mail sans chiffrement', 'Un forum public'] },
        { id: 'c12q4', q: 'Où le chiffrement protège-t-il tes échanges web ?', a: 'Avec le HTTPS', w: ['Avec le HTTP simple', 'Avec la souris', 'Avec le DNS seul'] },
        { id: 'c12q5', q: 'Quelle norme chiffre un Wi-Fi moderne ?', a: 'WPA3 (ou WPA2)', w: ['WEP', 'Aucune', 'USB'] },
        { id: 'c12q6', q: 'À quoi ressemble la clé publique ?', a: 'À une boîte aux lettres où chacun peut déposer', w: ['À un mot de passe partagé', 'À une porte ouverte', 'À un virus'] },
        { id: 'c12q7', ...TF('Avec le chiffrement de bout en bout, l’entreprise de messagerie ne peut pas lire les messages.', true) },
        { id: 'c12q8', ...TF('Un message chiffré peut être lu facilement sans la clé.', false) },
      ],
    },

    // ================================================================ PARTIE 4
    {
      id: 'c13', emoji: '📡', title: 'Wi-Fi et réseau domestique',
      summary: 'Sécuriser sa box, les Wi-Fi publics et ce que fait vraiment un VPN.',
      lessons: [
        {
          id: 'c13l1', title: 'Sécuriser sa box',
          cards: [
            { t: 'text', h: 'La check-list', b: '<ul><li>Un <b>mot de passe Wi-Fi</b> long, qui n’est pas celui par défaut si celui-ci a été partagé.</li><li>Le chiffrement <b>WPA2</b> ou <b>WPA3</b> (jamais WEP ni réseau ouvert).</li><li>Le mot de passe d’<b>administration</b> de la box changé s’il est resté d’origine.</li><li>Les <b>mises à jour</b> de la box (souvent automatiques chez Proximus, Telenet, VOO, Orange).</li><li>Un <b>réseau invité</b> pour les visiteurs et les objets connectés (caméras, ampoules, TV).</li><li>Désactive le <b>WPS</b> (le bouton d’appairage) s’il ne te sert pas.</li></ul>' },
            { t: 'check', q: 'Quel chiffrement Wi-Fi faut-il utiliser ?', a: 'WPA2 ou WPA3', w: ['WEP', 'Aucun', 'Réseau ouvert'] },
          ],
        },
        {
          id: 'c13l2', title: 'Les Wi-Fi publics',
          cards: [
            { t: 'text', h: 'Gare, café, hôtel', b: '<ul><li>Un faux point d’accès peut porter le même nom que celui du café (« Gare_Bruxelles_Free »).</li><li>Grâce au HTTPS, le risque a beaucoup baissé, mais évite d’y faire tes opérations <b>bancaires</b> : préfère la <b>4G/5G</b> de ton téléphone.</li><li>Désactive la connexion automatique aux réseaux ouverts.</li></ul>' },
            { t: 'check', q: 'Pour un paiement en déplacement, que vaut-il mieux utiliser ?', a: 'La 4G/5G de son téléphone', w: ['Le Wi-Fi ouvert de la gare', 'Le Wi-Fi d’un inconnu', 'Un ordinateur public'] },
          ],
        },
        {
          id: 'c13l3', title: 'Le VPN : mythes et réalité',
          cards: [
            { t: 'text', h: 'Ce qu’il fait', b: '<p>Un VPN chiffre ta connexion jusqu’à son serveur et masque ton adresse IP aux sites visités. Utile sur un Wi-Fi public ou en télétravail.</p>' },
            { t: 'text', h: 'Ce qu’il ne fait pas', b: '<ul><li>Il ne te rend <b>pas anonyme</b> : le fournisseur VPN voit ton trafic.</li><li>Il ne protège <b>pas</b> du phishing, des virus ni des arnaques.</li><li>Les VPN <b>gratuits</b> inconnus revendent parfois tes données.</li></ul>' },
            { t: 'check', q: 'Un VPN protège-t-il contre un e-mail de phishing ?', a: 'Non', w: ['Oui, totalement', 'Oui, s’il est gratuit', 'Oui, s’il est rapide'] },
          ],
        },
      ],
      quiz: [
        { id: 'c13q1', q: 'Pourquoi créer un réseau invité ?', a: 'Pour isoler visiteurs et objets connectés du réseau principal', w: ['Pour accélérer Internet', 'Pour supprimer les virus', 'Pour regarder la télé'] },
        { id: 'c13q2', q: 'Quel chiffrement Wi-Fi est obsolète et dangereux ?', a: 'WEP', w: ['WPA3', 'WPA2', 'HTTPS'] },
        { id: 'c13q3', q: 'Quel est le risque d’un Wi-Fi public ?', a: 'Un faux point d’accès peut espionner ou piéger', w: ['Il vide la batterie instantanément', 'Il casse l’écran', 'Aucun risque'] },
        { id: 'c13q4', q: 'Un VPN rend-il totalement anonyme ?', a: 'Non, le fournisseur VPN voit ton trafic', w: ['Oui, toujours', 'Oui, la nuit', 'Oui, avec un bon antivirus'] },
        { id: 'c13q5', q: 'Pourquoi se méfier des VPN gratuits inconnus ?', a: 'Ils peuvent revendre tes données', w: ['Ils sont trop rapides', 'Ils sont illégaux en Belgique', 'Ils ne fonctionnent jamais'] },
        { id: 'c13q6', q: 'Que conseille-t-on pour le bouton WPS de la box ?', a: 'Le désactiver s’il ne sert pas', w: ['L’utiliser en permanence', 'Le casser', 'Le laisser appuyé'] },
        { id: 'c13q7', ...TF('Les opérations bancaires sur Wi-Fi public sont à éviter.', true) },
        { id: 'c13q8', ...TF('Un VPN protège contre les virus.', false) },
      ],
    },
    {
      id: 'c14', emoji: '🧭', title: 'Naviguer en sécurité',
      summary: 'Faux sites, téléchargements, extensions et publicités piégées.',
      lessons: [
        {
          id: 'c14l1', title: 'Reconnaître un faux site',
          cards: [
            { t: 'text', h: 'Les techniques des escrocs', b: '<ul><li><b>Typosquatting</b> : une adresse presque identique (<code>belfuis.be</code>, <code>amaz0n.com</code>, <code>itsme-app.info</code>).</li><li><b>Sous-domaine piégé</b> : <code>kbc.be.connexion-securisee.com</code> (le vrai domaine est connexion-securisee.com).</li><li><b>Publicités sponsorisées</b> en tête de Google qui imitent la vraie banque ou le vrai site.</li></ul>' },
            { t: 'key', b: '<p>Pour la banque et les sites importants : tape l’adresse toi-même ou utilise un <b>favori</b>, ou mieux, l’<b>application officielle</b>. Ne passe ni par une pub ni par un lien reçu.</p>' },
            { t: 'check', q: 'Comment accéder à sa banque en ligne en sécurité ?', a: 'Via l’app officielle ou un favori enregistré', w: ['Via une pub Google', 'Via un lien dans un SMS', 'Via un lien dans un e-mail'] },
          ],
        },
        {
          id: 'c14l2', title: 'Le navigateur',
          cards: [
            { t: 'text', h: 'Garder un navigateur propre', b: '<ul><li>Garde-le à jour (Chrome, Edge, Firefox, Safari se mettent à jour seuls si on les redémarre).</li><li>Installe <b>peu d’extensions</b>, et seulement des extensions connues : une extension peut lire tout ce que tu fais.</li><li>Refuse les <b>notifications</b> des sites inconnus : c’est une porte d’entrée pour de fausses alertes.</li><li>Ne télécharge les logiciels que depuis leur <b>site officiel</b>.</li></ul>' },
            { t: 'check', q: 'Pourquoi limiter les extensions du navigateur ?', a: 'Une extension peut lire tout ce que tu fais en ligne', w: ['Elles changent la couleur', 'Elles sont payantes', 'Elles cassent l’écran'] },
          ],
        },
        {
          id: 'c14l3', title: 'Les fausses alertes',
          cards: [
            { t: 'text', h: 'Garder son calme', b: '<p>Une page qui clignote, sonne et dit « Virus détecté ! Appelez le support ! » n’est qu’une <b>page web</b>. Elle ne peut pas analyser ton PC. Ferme l’onglet, ou le navigateur entier (Ctrl + Maj + Échap ou le gestionnaire des tâches si besoin). <b>N’appelle jamais</b> le numéro affiché.</p>' },
            { t: 'check', q: 'Une page web affiche « Votre PC est infecté, appelez ce numéro ». Que faire ?', a: 'Fermer le navigateur, sans appeler', w: ['Appeler vite', 'Donner l’accès à distance au technicien', 'Payer la réparation'] },
          ],
        },
      ],
      quiz: [
        { id: 'c14q1', q: 'Qu’est-ce que le typosquatting ?', a: 'Une adresse de site imitant une vraie avec une petite faute', w: ['Un jeu de dactylographie', 'Un antivirus', 'Un type de câble'] },
        { id: 'c14q2', q: 'Lequel est un faux site probable ?', a: 'belfuis.be', w: ['belfius.be', 'belgium.be', 'safeonweb.be'] },
        { id: 'c14q3', q: 'Pourquoi se méfier des liens sponsorisés en tête de Google ?', a: 'Des escrocs achètent des pubs imitant de vrais sites', w: ['Ils sont trop lents', 'Ils sont toujours en anglais', 'Ils ne s’ouvrent pas'] },
        { id: 'c14q4', q: 'Que faire des demandes de notifications de sites inconnus ?', a: 'Les refuser', w: ['Toutes les accepter', 'Les partager', 'Les imprimer'] },
        { id: 'c14q5', q: 'Une fausse alerte de virus dans le navigateur peut-elle analyser ton PC ?', a: 'Non, ce n’est qu’une page web', w: ['Oui, toujours', 'Oui, si elle sonne', 'Oui, si elle est rouge'] },
        { id: 'c14q6', q: 'Où télécharger un logiciel ?', a: 'Sur son site officiel', w: ['Sur le premier site trouvé', 'Via une pub', 'Via un lien WhatsApp'] },
        { id: 'c14q7', ...TF('Le vrai domaine de « kbc.be.connexion-securisee.com » est kbc.be.', false, 'C’est connexion-securisee.com.') },
        { id: 'c14q8', ...TF('Il faut garder son navigateur à jour.', true) },
      ],
    },
    {
      id: 'c15', emoji: '💳', title: 'Achats et banque en ligne',
      summary: 'Payer sans se faire avoir, et réagir vite en cas de fraude.',
      lessons: [
        {
          id: 'c15l1', title: 'Acheter en ligne',
          cards: [
            { t: 'text', h: 'Les signes d’une boutique douteuse', b: '<ul><li>Des prix <b>trop beaux</b> (−70 % sur des marques).</li><li>Pas de mentions légales, d’adresse ni de numéro d’entreprise.</li><li>Un site créé récemment, des avis tous parfaits ou inexistants.</li><li>Un paiement uniquement par virement, carte cadeau ou crypto.</li></ul><p>Préfère la <b>carte de crédit</b> ou les solutions avec protection de l’acheteur. Le paiement en ligne est confirmé par <b>3D Secure</b> (itsme, l’app de la banque) : lis le montant et le commerçant avant de valider.</p>' },
            { t: 'check', q: 'Lequel est un signal d’alerte pour une boutique en ligne ?', a: 'Paiement uniquement en carte cadeau', w: ['Des mentions légales complètes', 'Un numéro d’entreprise', 'Le paiement par carte de crédit'] },
          ],
        },
        {
          id: 'c15l2', title: 'Marketplace et seconde main',
          cards: [
            { t: 'text', h: 'Les arnaques entre particuliers', b: '<ul><li>Un « acheteur » envoie un lien pour « recevoir ton paiement » : c’est un faux site qui vole ta carte. Pour <b>recevoir</b> de l’argent, on ne donne <b>jamais</b> ses codes de carte.</li><li>Un « vendeur » refuse la remise en main propre et exige un acompte : méfiance.</li><li>Pour les gros montants, préfère la remise en main propre, avec paiement sur place.</li></ul>' },
            { t: 'check', q: 'Un acheteur t’envoie un lien pour « recevoir son paiement » où il faut entrer ta carte. C’est…', a: 'Une arnaque', w: ['Normal', 'Une obligation de la plateforme', 'Plus rapide'] },
          ],
        },
        {
          id: 'c15l3', title: 'En cas de fraude',
          cards: [
            { t: 'key', b: '<p><b>Réagis dans les minutes qui suivent</b> :</p><ol><li><b>Card Stop : 078 170 170</b> (24 h/24) pour bloquer la carte.</li><li>Appelle ta <b>banque</b> pour tenter de bloquer ou rappeler le virement.</li><li>Porte <b>plainte à la police</b>.</li><li>Signale l’arnaque sur safeonweb.be.</li></ol>' },
            { t: 'check', q: 'Quelle est la première action après une fraude à la carte ?', a: 'Appeler Card Stop au 078 170 170', w: ['Attendre le relevé mensuel', 'Publier sur Facebook', 'Changer de téléphone'] },
          ],
        },
      ],
      quiz: [
        { id: 'c15q1', q: 'Qu’est-ce que 3D Secure ?', a: 'La confirmation des paiements en ligne via la banque ou itsme', w: ['Un film en 3D', 'Un antivirus', 'Un type de Wi-Fi'] },
        { id: 'c15q2', q: 'Que vérifier avant de valider un paiement 3D Secure ?', a: 'Le montant et le nom du commerçant', w: ['La météo', 'La couleur du bouton', 'Rien'] },
        { id: 'c15q3', q: 'Pour recevoir un paiement, faut-il donner ses codes de carte ?', a: 'Jamais', w: ['Toujours', 'Seulement sur Marketplace', 'Seulement le week-end'] },
        { id: 'c15q4', q: 'Quel moyen de paiement offre le plus de protection à l’acheteur ?', a: 'La carte de crédit', w: ['La carte cadeau', 'Le virement à un inconnu', 'La cryptomonnaie'] },
        { id: 'c15q5', q: 'Des −70 % sur des marques de luxe sur un site inconnu, c’est…', a: 'Un signal d’alerte', w: ['Une bonne affaire sûre', 'Normal', 'Une promotion officielle'] },
        { id: 'c15q6', q: 'Card Stop est joignable…', a: '24 h sur 24', w: ['Seulement en semaine', 'Seulement le matin', 'Par courrier'] },
        { id: 'c15q7', ...TF('Après une fraude, il faut aussi porter plainte à la police.', true) },
        { id: 'c15q8', ...TF('Un vendeur qui refuse toute remise en main propre et exige un acompte est toujours honnête.', false) },
      ],
    },

    // ================================================================ PARTIE 5
    {
      id: 'c16', emoji: '🚨', title: 'Que faire si je suis piraté ?',
      summary: 'Les bons gestes, dans le bon ordre.',
      lessons: [
        {
          id: 'c16l1', title: 'Compte piraté',
          cards: [
            { t: 'text', h: 'Les étapes', b: '<ol><li><b>Change le mot de passe</b> depuis un appareil sain. S’il est bloqué, utilise la procédure de récupération officielle.</li><li><b>Déconnecte toutes les sessions</b> (option « se déconnecter de tous les appareils »).</li><li><b>Active la double authentification</b>.</li><li>Vérifie les <b>règles de transfert</b> d’e-mails, l’e-mail et le téléphone de récupération : le pirate a pu les modifier.</li><li><b>Préviens tes contacts</b> : le pirate peut leur écrire en ton nom.</li><li>Change le même mot de passe partout où tu l’utilisais.</li></ol>' },
            { t: 'check', q: 'Après avoir changé ton mot de passe, que faire ?', a: 'Déconnecter toutes les sessions et activer la 2FA', w: ['Rien de plus', 'Supprimer tous tes contacts', 'Éteindre la box'] },
          ],
        },
        {
          id: 'c16l2', title: 'Appareil infecté',
          cards: [
            { t: 'text', h: 'Si ton PC ou ton téléphone est infecté', b: '<ul><li><b>Déconnecte-le d’Internet</b> (Wi-Fi coupé, câble débranché) pour limiter les dégâts.</li><li>Lance une <b>analyse complète</b> avec l’antivirus.</li><li>En cas de doute sérieux : <b>sauvegarde</b> tes documents (pas les programmes), puis <b>réinitialise</b> l’appareil aux paramètres d’usine.</li><li>Depuis un <b>autre appareil sain</b>, change tes mots de passe importants.</li></ul>' },
            { t: 'check', q: 'Première action face à un PC infecté par un rançongiciel ?', a: 'Le déconnecter d’Internet', w: ['Payer la rançon', 'Brancher le disque de sauvegarde', 'Ignorer le problème'] },
          ],
        },
        {
          id: 'c16l3', title: 'Où signaler en Belgique',
          cards: [
            { t: 'text', h: 'Les bons contacts', b: '<ul><li><b>Card Stop</b> : 078 170 170 (cartes bancaires).</li><li>Ta <b>banque</b> (numéro au dos de ta carte).</li><li><b>Police</b> : plainte, au commissariat ou via la police en ligne pour certains faits.</li><li><b>suspect@safeonweb.be</b> : messages suspects.</li><li><b>Point de contact</b> du SPF Économie : arnaques à la consommation.</li><li>Pour l’<b>usurpation de ta carte d’identité</b> : signale-la à ta commune, et à DOC STOP (00800 2123 2123) en cas de perte ou de vol.</li></ul>' },
            { t: 'check', q: 'Où transférer un e-mail de phishing en Belgique ?', a: 'suspect@safeonweb.be', w: ['À l’expéditeur', 'À tous ses contacts', 'Nulle part'] },
          ],
        },
      ],
      quiz: [
        { id: 'c16q1', q: 'Depuis quel appareil changer ses mots de passe après une infection ?', a: 'Un appareil sain', w: ['L’appareil infecté', 'Un ordinateur public', 'Celui d’un inconnu'] },
        { id: 'c16q2', q: 'Pourquoi vérifier les règles de transfert d’e-mails après un piratage ?', a: 'Le pirate a pu y ajouter une copie automatique de tes e-mails', w: ['Pour faire le ménage', 'Pour la décoration', 'Ce n’est pas utile'] },
        { id: 'c16q3', q: 'Pourquoi prévenir ses contacts ?', a: 'Le pirate peut leur écrire en ton nom', w: ['Pour qu’ils changent de téléphone', 'Pour qu’ils paient', 'Ce n’est pas utile'] },
        { id: 'c16q4', q: 'Que faire en cas de doute sérieux sur un appareil infecté ?', a: 'Sauvegarder ses documents puis le réinitialiser', w: ['Continuer comme avant', 'Le prêter', 'Désactiver l’antivirus'] },
        { id: 'c16q5', q: 'Quel numéro appeler pour bloquer une carte d’identité perdue ou volée ?', a: 'DOC STOP', w: ['Card Stop', '112', 'Le service client d’Amazon'] },
        { id: 'c16q6', q: 'Qui contacter pour une arnaque à la consommation ?', a: 'Le Point de contact du SPF Économie', w: ['Le Sénat', 'Un influenceur', 'Personne'] },
        { id: 'c16q7', ...TF('Il faut déconnecter de tous les appareils après le piratage d’un compte.', true) },
        { id: 'c16q8', ...TF('Après un piratage, il suffit de changer le mot de passe du compte piraté uniquement.', false, 'Il faut aussi le changer partout où il était réutilisé, et activer la 2FA.') },
      ],
    },
    {
      id: 'c17', emoji: '🚀', title: 'Aller plus loin : métiers et avenir',
      summary: 'Les métiers de la cyber, l’IA, les règles européennes.',
      lessons: [
        {
          id: 'c17l1', title: 'Les métiers',
          cards: [
            { t: 'text', h: 'Un secteur qui recrute', b: '<ul><li><b>Analyste SOC</b> : surveille les alertes de sécurité d’une organisation.</li><li><b>Pentesteur</b> (hacker éthique) : attaque légalement pour trouver les failles.</li><li><b>Analyste forensique</b> : enquête après une attaque.</li><li><b>RSSI</b> (responsable de la sécurité) : pilote la stratégie de sécurité.</li><li><b>Consultant en conformité</b> : RGPD, NIS2…</li></ul><p>Pour commencer : des certifications comme <b>CompTIA Security+</b>, et des défis « <b>Capture The Flag</b> » (CTF) pour s’entraîner légalement.</p>' },
            { t: 'check', q: 'Quel métier consiste à attaquer légalement pour trouver les failles ?', a: 'Pentesteur', w: ['Analyste comptable', 'Graphiste', 'Community manager'] },
          ],
        },
        {
          id: 'c17l2', title: 'L’IA, nouvelle arme',
          cards: [
            { t: 'text', h: 'Dans les deux camps', b: '<ul><li>Les escrocs utilisent l’IA pour écrire des phishings parfaits, <b>cloner une voix</b> à partir de quelques secondes d’enregistrement, et créer des <b>deepfakes</b> vidéo.</li><li>Les défenseurs l’utilisent pour détecter les attaques plus vite.</li></ul>' },
            { t: 'key', b: '<p>Avec tes proches, convenez d’un <b>mot de code familial</b> secret : si quelqu’un appelle avec une voix connue pour réclamer de l’argent en urgence, demande le mot de code.</p>' },
            { t: 'check', q: 'Comment se protéger d’un appel avec une voix clonée d’un proche ?', a: 'Un mot de code familial convenu à l’avance', w: ['Envoyer l’argent vite', 'Donner son code PIN', 'Rien n’est possible'] },
          ],
        },
        {
          id: 'c17l3', title: 'Les règles européennes',
          cards: [
            { t: 'text', h: 'NIS2 et les autres', b: '<p>La directive européenne <b>NIS2</b> impose des obligations de cybersécurité à des milliers d’entreprises et d’organisations (énergie, santé, transport, numérique…). La Belgique l’a transposée parmi les premiers pays, avec une loi entrée en vigueur le <b>18 octobre 2024</b> ; le <b>CCB</b> en assure la supervision.</p>' },
            { t: 'fact', b: '<p>Pour continuer à apprendre : le site <b>safeonweb.be</b> publie les arnaques du moment, et propose aussi des quiz et des conseils pour les entreprises.</p>' },
            { t: 'check', q: 'Quel organisme supervise NIS2 en Belgique ?', a: 'Le CCB', w: ['La SNCB', 'Le CPAS', 'La RTBF'] },
          ],
        },
      ],
      quiz: [
        { id: 'c17q1', q: 'Que fait un analyste SOC ?', a: 'Il surveille les alertes de sécurité', w: ['Il vend des ordinateurs', 'Il répare les imprimantes', 'Il écrit des chansons'] },
        { id: 'c17q2', q: 'Que signifie CTF dans le monde de la cyber ?', a: 'Capture The Flag, des défis d’entraînement légaux', w: ['Clé de transfert de fichiers', 'Centre de transport ferroviaire', 'Contrôle technique fiscal'] },
        { id: 'c17q3', q: 'Qu’est-ce qu’une voix clonée ?', a: 'Une imitation d’une vraie voix créée par IA', w: ['Un répondeur', 'Une sonnerie', 'Un micro cassé'] },
        { id: 'c17q4', q: 'Qu’est-ce que NIS2 ?', a: 'Une directive européenne de cybersécurité', w: ['Un virus', 'Un téléphone', 'Une console'] },
        { id: 'c17q5', q: 'Quand la loi belge NIS2 est-elle entrée en vigueur ?', a: 'Le 18 octobre 2024', w: ['En 2018', 'En 2030', 'Jamais'] },
        { id: 'c17q6', q: 'Que fait un RSSI ?', a: 'Il pilote la sécurité d’une organisation', w: ['Il gère la cantine', 'Il conduit les camions', 'Il vend des abonnements'] },
        { id: 'c17q7', ...TF('Les défenseurs utilisent aussi l’IA pour détecter les attaques.', true) },
        { id: 'c17q8', q: 'Quelle certification est un bon point de départ en cybersécurité ?', a: 'CompTIA Security+', w: ['Permis de conduire B', 'Brevet de natation', 'Certificat de cuisine'] },
      ],
    },
  ],
};
