// Parcours « Informatique : les bases ». Pour quelqu'un qui part de zéro.
const TF = (q, vrai, x) => ({ q, a: vrai ? 'Vrai' : 'Faux', w: [vrai ? 'Faux' : 'Vrai'], x });

export default {
  id: 'info',
  title: 'Informatique : les bases',
  emoji: '💻',
  theme: 'info',
  tagline: 'Comprendre un ordinateur de zéro : composants, fichiers, système, cloud et IA. Le socle avant la cybersécurité.',
  updated: 'Informations à jour : 2025',
  finalExam: { count: 20 },
  parts: [
    { id: 'p1', title: 'Partie 1 · La machine', modules: ['i1', 'i2', 'i3'], bilan: { id: 'bilan1', title: 'Bilan 1 · La machine', count: 10 } },
    { id: 'p2', title: 'Partie 2 · Le logiciel', modules: ['i4', 'i5', 'i6'], bilan: { id: 'bilan2', title: 'Bilan 2 · Le logiciel', count: 10 } },
    { id: 'p3', title: 'Partie 3 · Aujourd’hui', modules: ['i7', 'i8'], bilan: { id: 'bilan3', title: 'Bilan 3 · Cloud et IA', count: 8 } },
  ],
  modules: [
    {
      id: 'i1', emoji: '🖥️', title: 'C’est quoi, un ordinateur ?',
      summary: 'Matériel, logiciel, et le principe entrée → traitement → sortie.',
      lessons: [
        {
          id: 'i1l1', title: 'Matériel et logiciel',
          cards: [
            { t: 'text', h: 'Deux mondes', b: '<ul><li>Le <b>matériel</b> (hardware) : tout ce qu’on peut toucher. L’écran, le clavier, les puces à l’intérieur.</li><li>Le <b>logiciel</b> (software) : les programmes, des listes d’instructions qui disent au matériel quoi faire. Windows, WhatsApp, un jeu…</li></ul><p>Sans logiciel, un ordinateur n’est qu’une boîte inutile. Sans matériel, un logiciel ne peut tourner nulle part.</p>' },
            { t: 'check', q: 'WhatsApp, c’est du…', a: 'Logiciel', w: ['Matériel', 'Câble', 'Composant'] },
          ],
        },
        {
          id: 'i1l2', title: 'Entrée, traitement, sortie',
          cards: [
            { t: 'text', h: 'Ce que fait tout ordinateur', b: '<ol><li><b>Entrée</b> : il reçoit des informations (clavier, souris, écran tactile, micro, caméra).</li><li><b>Traitement</b> : le processeur calcule.</li><li><b>Sortie</b> : il affiche ou produit un résultat (écran, haut-parleur, imprimante).</li></ol><p>Et il peut <b>stocker</b> le résultat pour plus tard.</p>' },
            { t: 'check', q: 'Un micro est un périphérique…', a: 'd’entrée', w: ['de sortie', 'de stockage', 'de traitement'] },
          ],
        },
        {
          id: 'i1l3', title: 'Des ordinateurs partout',
          cards: [
            { t: 'text', h: 'Plus que le PC', b: '<p>Ton <b>smartphone</b> est un ordinateur, tout comme une tablette, une console, une montre connectée, une voiture récente ou une box Internet. Les <b>serveurs</b> sont des ordinateurs puissants, sans écran, rangés dans des centres de données, qui font tourner Internet (sites, messageries, cloud).</p>' },
            { t: 'fact', b: '<p>Un smartphone récent est des milliers de fois plus puissant que les ordinateurs qui ont guidé les astronautes vers la Lune en 1969.</p>' },
            { t: 'check', q: 'Qu’est-ce qu’un serveur ?', a: 'Un ordinateur qui fournit des services à d’autres via un réseau', w: ['Un câble', 'Un logiciel de jeu', 'Une imprimante'] },
          ],
        },
      ],
      quiz: [
        { id: 'i1q1', q: 'Qu’est-ce que le matériel (hardware) ?', a: 'Les éléments physiques qu’on peut toucher', w: ['Les programmes', 'Les mots de passe', 'Internet'] },
        { id: 'i1q2', q: 'Qu’est-ce qu’un logiciel ?', a: 'Un programme, une liste d’instructions', w: ['Un écran', 'Une batterie', 'Un câble réseau'] },
        { id: 'i1q3', q: 'Un écran est un périphérique…', a: 'de sortie', w: ['d’entrée', 'de calcul', 'de réseau'] },
        { id: 'i1q4', q: 'Quel composant fait les calculs ?', a: 'Le processeur', w: ['L’écran', 'Le clavier', 'Le haut-parleur'] },
        { id: 'i1q5', q: 'Où se trouvent la plupart des serveurs ?', a: 'Dans des centres de données (data centers)', w: ['Dans les smartphones', 'Dans les imprimantes', 'Nulle part'] },
        { id: 'i1q6', ...TF('Un smartphone est un ordinateur.', true) },
        { id: 'i1q7', q: 'Un clavier est un périphérique…', a: 'd’entrée', w: ['de sortie', 'de stockage', 'de refroidissement'] },
        { id: 'i1q8', ...TF('Un ordinateur sans logiciel peut quand même ouvrir des sites web.', false) },
      ],
    },
    {
      id: 'i2', emoji: '🔩', title: 'Les composants',
      summary: 'Processeur, mémoire, stockage : la cuisine de l’ordinateur.',
      lessons: [
        {
          id: 'i2l1', title: 'La cuisine de l’ordinateur',
          cards: [
            { t: 'text', h: 'Une image pour tout retenir', b: '<ul><li>Le <b>processeur</b> (CPU), c’est le <b>cuisinier</b> : il exécute les recettes (les calculs). Sa vitesse se mesure en GHz et il a plusieurs « cœurs », comme plusieurs cuisiniers.</li><li>La <b>mémoire vive</b> (RAM), c’est le <b>plan de travail</b> : l’espace où l’on pose ce qu’on utilise en ce moment. Elle s’efface quand on éteint.</li><li>Le <b>stockage</b> (SSD ou disque dur), c’est le <b>frigo</b> et les placards : on y garde tout, même éteint.</li></ul>' },
            { t: 'check', q: 'Quelle mémoire s’efface quand on éteint l’ordinateur ?', a: 'La mémoire vive (RAM)', w: ['Le SSD', 'Le disque dur', 'La clé USB'] },
          ],
        },
        {
          id: 'i2l2', title: 'SSD ou disque dur ?',
          cards: [
            { t: 'text', h: 'Deux technologies de stockage', b: '<ul><li>Le <b>disque dur</b> (HDD) : des plateaux qui tournent et une tête de lecture. Pas cher pour beaucoup d’espace, mais lent et fragile aux chocs.</li><li>Le <b>SSD</b> : des puces électroniques, sans pièce mobile. <b>Beaucoup plus rapide</b> et plus solide. C’est la norme aujourd’hui.</li></ul>' },
            { t: 'key', b: '<p>Un vieux PC lent revit souvent en remplaçant son disque dur par un SSD.</p>' },
            { t: 'check', q: 'Quel stockage est le plus rapide ?', a: 'Le SSD', w: ['Le disque dur', 'Le DVD', 'La disquette'] },
          ],
        },
        {
          id: 'i2l3', title: 'Les autres pièces',
          cards: [
            { t: 'text', h: 'Le reste de l’équipe', b: '<ul><li>La <b>carte mère</b> : le grand circuit qui relie tous les composants.</li><li>La <b>carte graphique</b> (GPU) : calcule les images. Indispensable pour les jeux, et très utilisée pour l’intelligence artificielle.</li><li>L’<b>alimentation</b> ou la <b>batterie</b> : fournit l’énergie.</li></ul>' },
            { t: 'check', q: 'Quel composant relie tous les autres ?', a: 'La carte mère', w: ['La souris', 'La RAM', 'Le GPU'] },
          ],
        },
      ],
      quiz: [
        { id: 'i2q1', q: 'Dans l’image de la cuisine, le processeur est…', a: 'le cuisinier', w: ['le frigo', 'le plan de travail', 'la porte'] },
        { id: 'i2q2', q: 'Dans l’image de la cuisine, la RAM est…', a: 'le plan de travail', w: ['le cuisinier', 'le frigo', 'la recette'] },
        { id: 'i2q3', q: 'Que signifie CPU ?', a: 'Le processeur (unité centrale de traitement)', w: ['La carte graphique', 'Le stockage', 'L’écran'] },
        { id: 'i2q4', q: 'Que signifie GPU ?', a: 'La carte graphique (processeur graphique)', w: ['Le processeur central', 'Le disque dur', 'Le câble réseau'] },
        { id: 'i2q5', q: 'Pourquoi le SSD est-il plus solide qu’un disque dur ?', a: 'Il n’a pas de pièce mobile', w: ['Il est en acier', 'Il est plus gros', 'Il est refroidi à l’eau'] },
        { id: 'i2q6', q: 'Quelle amélioration redonne souvent vie à un vieux PC ?', a: 'Remplacer le disque dur par un SSD', w: ['Changer l’écran', 'Changer la souris', 'Ajouter une imprimante'] },
        { id: 'i2q7', ...TF('Les fichiers enregistrés sur le SSD restent quand on éteint.', true) },
        { id: 'i2q8', q: 'Quel composant est très utilisé pour l’intelligence artificielle ?', a: 'La carte graphique (GPU)', w: ['Le clavier', 'La batterie', 'Le lecteur DVD'] },
      ],
    },
    {
      id: 'i3', emoji: '🔢', title: 'Bits, octets et unités',
      summary: 'Le langage binaire et les unités de taille et de vitesse.',
      lessons: [
        {
          id: 'i3l1', title: 'Le binaire',
          cards: [
            { t: 'text', h: 'Que des 0 et des 1', b: '<p>Un ordinateur ne comprend que deux états : courant ou pas de courant, <b>1</b> ou <b>0</b>. Une telle information s’appelle un <b>bit</b>.</p><p>En combinant les bits, on représente tout : 8 bits forment un <b>octet</b>, qui peut coder une lettre. Une photo, un film ou un jeu, ce sont des milliards de 0 et de 1.</p>' },
            { t: 'check', q: 'Combien de bits dans un octet ?', a: '8', w: ['2', '10', '1 000'] },
          ],
        },
        {
          id: 'i3l2', title: 'Ko, Mo, Go, To',
          cards: [
            { t: 'text', h: 'Les tailles', b: '<ul><li><b>Ko</b> (kilooctet) ≈ 1 000 octets : un petit texte.</li><li><b>Mo</b> (mégaoctet) ≈ 1 000 Ko : une photo, une chanson.</li><li><b>Go</b> (gigaoctet) ≈ 1 000 Mo : un film, la mémoire d’un téléphone (64, 128, 256 Go…).</li><li><b>To</b> (téraoctet) ≈ 1 000 Go : un gros disque.</li></ul><p>En anglais, octet se dit <i>byte</i> : on voit donc aussi KB, MB, GB, TB.</p>' },
            { t: 'check', q: 'Qu’est-ce qui est le plus grand ?', a: '1 To', w: ['1 Go', '1 Mo', '1 Ko'] },
          ],
        },
        {
          id: 'i3l3', title: 'Le piège des débits',
          cards: [
            { t: 'text', h: 'Mbit/s ou Mo/s ?', b: '<p>Les vitesses Internet sont annoncées en <b>bits</b> par seconde (Mbit/s), mais les téléchargements s’affichent en <b>octets</b> par seconde (Mo/s). Comme un octet = 8 bits, il faut <b>diviser par 8</b>.</p><p>Exemple : une connexion de 100 Mbit/s télécharge environ <b>12,5 Mo par seconde</b>.</p>' },
            { t: 'check', q: 'Une connexion de 80 Mbit/s télécharge environ…', a: '10 Mo par seconde', w: ['80 Mo par seconde', '640 Mo par seconde', '1 Mo par seconde'] },
          ],
        },
      ],
      quiz: [
        { id: 'i3q1', q: 'Qu’est-ce qu’un bit ?', a: 'La plus petite information : 0 ou 1', w: ['Un fichier', 'Un programme', 'Un câble'] },
        { id: 'i3q2', q: 'Comment s’appelle le système qui n’utilise que 0 et 1 ?', a: 'Le binaire', w: ['Le décimal', 'Le romain', 'L’hexagone'] },
        { id: 'i3q3', q: '1 Go correspond environ à…', a: '1 000 Mo', w: ['100 Ko', '10 Mo', '1 000 To'] },
        { id: 'i3q4', q: 'Comment dit-on « octet » en anglais ?', a: 'Byte', w: ['Bit', 'Byte-code', 'Octo'] },
        { id: 'i3q5', q: 'Pour passer des Mbit/s aux Mo/s, il faut…', a: 'diviser par 8', w: ['multiplier par 8', 'diviser par 1 000', 'ajouter 8'] },
        { id: 'i3q6', q: 'Quelle unité convient pour la taille d’une photo ?', a: 'Quelques Mo', w: ['Quelques To', 'Quelques bits', 'Quelques Go'] },
        { id: 'i3q7', ...TF('Une connexion de 100 Mbit/s télécharge 100 Mo par seconde.', false, 'Environ 12,5 Mo par seconde (100 ÷ 8).') },
        { id: 'i3q8', q: 'Que peut coder un octet ?', a: 'Une lettre', w: ['Un film entier', 'Un ordinateur', 'Rien'] },
      ],
    },
    {
      id: 'i4', emoji: '🪟', title: 'Le système d’exploitation',
      summary: 'Windows, macOS, Linux, Android, iOS : le chef d’orchestre.',
      lessons: [
        {
          id: 'i4l1', title: 'Le chef d’orchestre',
          cards: [
            { t: 'text', h: 'Le rôle du système', b: '<p>Le <b>système d’exploitation</b> (OS) est le logiciel principal, qui démarre en premier. Il :</p><ul><li>gère le matériel (mémoire, stockage, écran) ;</li><li>lance les applications et partage les ressources entre elles ;</li><li>gère les fichiers, les utilisateurs et la sécurité.</li></ul><p>Les <b>pilotes</b> (drivers) sont de petits logiciels qui lui apprennent à parler à un matériel précis (imprimante, carte graphique…).</p>' },
            { t: 'check', q: 'Quel logiciel démarre en premier et gère le matériel ?', a: 'Le système d’exploitation', w: ['Le navigateur web', 'Un jeu', 'Un antivirus'] },
          ],
        },
        {
          id: 'i4l2', title: 'Les grands systèmes',
          cards: [
            { t: 'text', h: 'Qui fait quoi', b: '<ul><li><b>Windows</b> (Microsoft) : le plus répandu sur PC.</li><li><b>macOS</b> (Apple) : sur les Mac.</li><li><b>Linux</b> : libre et gratuit, créé en 1991 par Linus Torvalds. Il fait tourner la grande majorité des serveurs d’Internet.</li><li><b>Android</b> (Google, basé sur Linux) et <b>iOS</b> (Apple, sur iPhone) : les systèmes des smartphones.</li></ul>' },
            { t: 'check', q: 'Quel système fait tourner la plupart des serveurs d’Internet ?', a: 'Linux', w: ['Windows', 'iOS', 'macOS'] },
          ],
        },
        {
          id: 'i4l3', title: 'Les mises à jour',
          cards: [
            { t: 'text', h: 'Pourquoi c’est vital', b: '<p>Les mises à jour corrigent des bugs, ajoutent des fonctions et surtout <b>bouchent des failles de sécurité</b>. Un système qui ne reçoit plus de mises à jour devient dangereux.</p>' },
            { t: 'fact', b: '<p>Le support de <b>Windows 10</b> s’est terminé le 14 octobre 2025 : sans mises à jour de sécurité, un PC sous Windows 10 devient de plus en plus vulnérable.</p>' },
            { t: 'check', q: 'Pourquoi faut-il installer les mises à jour ?', a: 'Elles corrigent notamment des failles de sécurité', w: ['Pour changer les couleurs', 'Elles ne servent à rien', 'Pour ralentir la machine'] },
          ],
        },
      ],
      quiz: [
        { id: 'i4q1', q: 'Que signifie OS ?', a: 'Operating System : système d’exploitation', w: ['Ordinateur simple', 'Outil sécurisé', 'Online service'] },
        { id: 'i4q2', q: 'Qu’est-ce qu’un pilote (driver) ?', a: 'Un petit logiciel qui permet au système de parler à un matériel', w: ['Un chauffeur de taxi', 'Un antivirus', 'Une souris'] },
        { id: 'i4q3', q: 'Quel système équipe les iPhone ?', a: 'iOS', w: ['Android', 'Windows', 'Linux'] },
        { id: 'i4q4', q: 'Sur quoi est basé Android ?', a: 'Linux', w: ['Windows', 'macOS', 'iOS'] },
        { id: 'i4q5', q: 'Qui a créé Linux, et quand ?', a: 'Linus Torvalds, en 1991', w: ['Bill Gates, en 1975', 'Steve Jobs, en 2007', 'Google, en 2008'] },
        { id: 'i4q6', q: 'Quand le support de Windows 10 s’est-il terminé ?', a: 'Le 14 octobre 2025', w: ['En 2015', 'En 2020', 'Il n’est jamais terminé'] },
        { id: 'i4q7', ...TF('Un système qui ne reçoit plus de mises à jour devient de plus en plus risqué.', true) },
        { id: 'i4q8', q: 'Quel système est libre et gratuit ?', a: 'Linux', w: ['Windows', 'macOS', 'iOS'] },
      ],
    },
    {
      id: 'i5', emoji: '📁', title: 'Fichiers et dossiers',
      summary: 'Ranger, retrouver et reconnaître les types de fichiers.',
      lessons: [
        {
          id: 'i5l1', title: 'L’arborescence',
          cards: [
            { t: 'text', h: 'Des tiroirs dans des tiroirs', b: '<p>Les <b>fichiers</b> (une photo, un document) sont rangés dans des <b>dossiers</b>, eux-mêmes rangés dans d’autres dossiers : c’est l’<b>arborescence</b>. Le <b>chemin</b> indique où se trouve un fichier, par exemple <code>C:\\Utilisateurs\\Moi\\Documents\\cv.pdf</code>.</p>' },
            { t: 'check', q: 'Qu’est-ce qu’un chemin de fichier ?', a: 'L’adresse qui indique où il est rangé', w: ['Son poids', 'Sa couleur', 'Son mot de passe'] },
          ],
        },
        {
          id: 'i5l2', title: 'Les extensions',
          cards: [
            { t: 'text', h: 'La fin du nom dit le type', b: '<ul><li><b>.jpg / .png</b> : images.</li><li><b>.pdf</b> : document à lire ou imprimer.</li><li><b>.docx / .xlsx</b> : Word, Excel.</li><li><b>.mp3 / .mp4</b> : son, vidéo.</li><li><b>.zip</b> : dossier compressé.</li><li><b>.exe / .msi</b> (Windows), <b>.apk</b> (Android) : <b>programmes</b>. Ils peuvent tout faire sur ta machine.</li></ul>' },
            { t: 'key', b: '<p>Un fichier qui se fait passer pour une facture mais se termine par <b>.exe</b> est un piège classique. Sur Windows, active « Afficher les extensions de noms de fichiers ».</p>' },
            { t: 'check', q: 'Quel fichier est un programme qui peut être dangereux ?', a: 'facture.pdf.exe', w: ['photo.jpg', 'musique.mp3', 'texte.pdf'] },
          ],
        },
        {
          id: 'i5l3', title: 'Corbeille et compression',
          cards: [
            { t: 'text', h: 'Supprimer et compresser', b: '<ul><li>Un fichier supprimé va d’abord dans la <b>corbeille</b> : on peut encore le récupérer jusqu’à ce qu’on la vide.</li><li>Un fichier <b>.zip</b> regroupe et compresse plusieurs fichiers pour les envoyer plus facilement.</li></ul>' },
            { t: 'check', q: 'Où va un fichier qu’on vient de supprimer ?', a: 'Dans la corbeille', w: ['Il disparaît pour toujours', 'Sur Internet', 'Dans la RAM'] },
          ],
        },
      ],
      quiz: [
        { id: 'i5q1', q: 'Qu’est-ce qu’une arborescence ?', a: 'L’organisation des dossiers les uns dans les autres', w: ['Un type de virus', 'Une forêt', 'Un câble'] },
        { id: 'i5q2', q: 'Quelle extension correspond à une image ?', a: '.jpg', w: ['.exe', '.mp3', '.zip'] },
        { id: 'i5q3', q: 'Quelle extension correspond à un programme Windows ?', a: '.exe', w: ['.pdf', '.png', '.docx'] },
        { id: 'i5q4', q: 'Quelle extension correspond à une application Android ?', a: '.apk', w: ['.jpg', '.txt', '.mp4'] },
        { id: 'i5q5', q: 'Que fait un fichier .zip ?', a: 'Il regroupe et compresse des fichiers', w: ['Il protège contre les virus', 'Il accélère le PC', 'Il imprime'] },
        { id: 'i5q6', q: 'Pourquoi afficher les extensions sur Windows ?', a: 'Pour repérer les faux documents qui sont des programmes', w: ['Pour la beauté', 'Pour gagner de la place', 'C’est inutile'] },
        { id: 'i5q7', ...TF('Un fichier dans la corbeille peut encore être récupéré.', true) },
        { id: 'i5q8', q: 'Que désigne « .docx » ?', a: 'Un document Word', w: ['Une vidéo', 'Un programme', 'Une image'] },
      ],
    },
    {
      id: 'i6', emoji: '🧩', title: 'Logiciels et applications',
      summary: 'Installer sans risque, gratuit ou payant, open source.',
      lessons: [
        {
          id: 'i6l1', title: 'Installer sans risque',
          cards: [
            { t: 'text', h: 'Les bonnes sources', b: '<p>Installe les applications depuis les <b>magasins officiels</b> (App Store, Google Play, Microsoft Store) ou depuis le <b>site officiel</b> de l’éditeur. Les sites de téléchargement douteux, les versions « crackées » et les liens reçus par message sont une source majeure de virus.</p>' },
            { t: 'check', q: 'Quelle source est la plus sûre pour installer une app ?', a: 'Le magasin officiel ou le site de l’éditeur', w: ['Un lien reçu par SMS', 'Un site de version « crackée »', 'Une clé USB trouvée'] },
          ],
        },
        {
          id: 'i6l2', title: 'Gratuit, payant, libre',
          cards: [
            { t: 'text', h: 'Les modèles', b: '<ul><li><b>Payant</b> : on achète une licence ou un abonnement.</li><li><b>Gratuit avec publicité ou données</b> : « si c’est gratuit, c’est souvent toi le produit ».</li><li><b>Libre (open source)</b> : le code est public et vérifiable par tous (Firefox, VLC, LibreOffice, Linux).</li></ul>' },
            { t: 'check', q: 'Qu’est-ce qu’un logiciel open source ?', a: 'Un logiciel dont le code est public', w: ['Un logiciel piraté', 'Un logiciel toujours payant', 'Un virus'] },
          ],
        },
        {
          id: 'i6l3', title: 'Les applications web',
          cards: [
            { t: 'text', h: 'Sans installation', b: '<p>Beaucoup de logiciels fonctionnent directement dans le navigateur (Gmail, Google Docs, Canva…) : on parle de <b>SaaS</b> (logiciel en tant que service). Certaines, comme Genova, peuvent même s’installer sur l’écran d’accueil : ce sont des <b>PWA</b>.</p>' },
            { t: 'check', q: 'Comment appelle-t-on un site qui s’installe comme une app ?', a: 'Une PWA', w: ['Un .exe', 'Un pilote', 'Un BIOS'] },
          ],
        },
      ],
      quiz: [
        { id: 'i6q1', q: 'Pourquoi éviter les versions « crackées » des logiciels ?', a: 'Elles contiennent souvent des virus', w: ['Elles sont trop lentes', 'Elles sont trop chères', 'Elles n’existent pas'] },
        { id: 'i6q2', q: 'Que signifie « si c’est gratuit, c’est toi le produit » ?', a: 'Le service se paie avec tes données ou ton attention', w: ['Tu reçois de l’argent', 'Le logiciel est libre', 'C’est forcément illégal'] },
        { id: 'i6q3', q: 'Lequel est un logiciel libre ?', a: 'VLC', w: ['Microsoft Word', 'Photoshop', 'iOS'] },
        { id: 'i6q4', q: 'Que signifie SaaS ?', a: 'Un logiciel utilisé en ligne, comme un service', w: ['Un antivirus', 'Un câble', 'Un format d’image'] },
        { id: 'i6q5', q: 'Qu’est-ce qu’une PWA ?', a: 'Une application web installable', w: ['Un virus', 'Un processeur', 'Un réseau'] },
        { id: 'i6q6', ...TF('Le Google Play Store est une source officielle d’applications Android.', true) },
        { id: 'i6q7', q: 'Où télécharger un logiciel pour PC en sécurité ?', a: 'Sur le site officiel de l’éditeur', w: ['Sur un forum inconnu', 'Via un lien dans une pub', 'Via un e-mail inconnu'] },
        { id: 'i6q8', ...TF('Le code d’un logiciel open source peut être vérifié par tout le monde.', true) },
      ],
    },
    {
      id: 'i7', emoji: '☁️', title: 'Le cloud',
      summary: 'Stocker en ligne, synchroniser, et la différence avec une sauvegarde.',
      lessons: [
        {
          id: 'i7l1', title: 'C’est quoi, le cloud ?',
          cards: [
            { t: 'text', h: 'L’ordinateur de quelqu’un d’autre', b: '<p>Le « cloud » (nuage), ce sont des <b>serveurs</b> dans des centres de données, accessibles par Internet. Quand tu mets une photo sur iCloud, Google Drive ou OneDrive, elle est stockée sur ces machines, pas dans un nuage magique.</p>' },
            { t: 'check', q: 'Où sont réellement stockées tes photos « dans le cloud » ?', a: 'Sur des serveurs dans des centres de données', w: ['Dans le ciel', 'Uniquement sur ton téléphone', 'Nulle part'] },
          ],
        },
        {
          id: 'i7l2', title: 'Synchroniser n’est pas sauvegarder',
          cards: [
            { t: 'text', h: 'Attention au piège', b: '<p>La <b>synchronisation</b> garde la même chose partout : si tu supprimes un fichier sur ton PC, il est supprimé aussi dans le cloud et sur ton téléphone. Une vraie <b>sauvegarde</b> est une copie séparée, qui ne change pas quand l’original est effacé ou chiffré par un virus.</p>' },
            { t: 'check', q: 'Tu supprimes un fichier synchronisé sur ton PC. Que se passe-t-il ?', a: 'Il est aussi supprimé sur les autres appareils', w: ['Rien ne change ailleurs', 'Il est imprimé', 'Il est envoyé par e-mail'] },
          ],
        },
        {
          id: 'i7l3', title: 'Avantages et risques',
          cards: [
            { t: 'text', h: 'Le pour et le contre', b: '<ul><li>✅ Accès partout, partage facile, pas de perte si le téléphone casse.</li><li>⚠️ Tes données sont chez une entreprise. Il faut un <b>mot de passe solide</b> et la <b>double authentification</b>, car un compte cloud piraté expose toutes tes photos et tes documents.</li></ul>' },
            { t: 'check', q: 'Que faut-il pour protéger un compte cloud ?', a: 'Un mot de passe solide et la double authentification', w: ['Rien', 'Un écran plus grand', 'Une souris sans fil'] },
          ],
        },
      ],
      quiz: [
        { id: 'i7q1', q: 'Lequel est un service de cloud ?', a: 'Google Drive', w: ['Windows Defender', 'Le BIOS', 'Une clé USB'] },
        { id: 'i7q2', q: 'Quelle est la différence entre synchronisation et sauvegarde ?', a: 'La sauvegarde est une copie séparée qui reste si l’original disparaît', w: ['Aucune', 'La synchronisation est plus sûre', 'La sauvegarde efface les fichiers'] },
        { id: 'i7q3', q: 'Quel est le principal risque du cloud ?', a: 'Un compte piraté expose toutes tes données', w: ['Les photos jaunissent', 'Le cloud tombe du ciel', 'Il n’y en a aucun'] },
        { id: 'i7q4', q: 'Le service cloud d’Apple s’appelle…', a: 'iCloud', w: ['OneDrive', 'Dropbox', 'Drive'] },
        { id: 'i7q5', q: 'Le service cloud de Microsoft s’appelle…', a: 'OneDrive', w: ['iCloud', 'Drive', 'Box'] },
        { id: 'i7q6', ...TF('Le cloud, ce sont des serveurs accessibles par Internet.', true) },
        { id: 'i7q7', ...TF('Un fichier synchronisé est protégé si un virus chiffre ton PC.', false, 'La version chiffrée peut se synchroniser partout ; seule une vraie sauvegarde protège.') },
        { id: 'i7q8', q: 'Quel est un avantage du cloud ?', a: 'Accéder à ses fichiers depuis n’importe quel appareil', w: ['Ne jamais avoir besoin d’Internet', 'Être impossible à pirater', 'Être toujours gratuit et illimité'] },
      ],
    },
    {
      id: 'i8', emoji: '🤖', title: 'L’intelligence artificielle',
      summary: 'Comment fonctionnent les IA comme ChatGPT, et leurs limites.',
      lessons: [
        {
          id: 'i8l1', title: 'Comment ça marche ?',
          cards: [
            { t: 'text', h: 'Apprendre à partir d’exemples', b: '<p>Une IA moderne n’est pas programmée règle par règle : elle <b>apprend à partir d’énormes quantités d’exemples</b>. Les IA de texte (ChatGPT, Claude, Gemini…) ont lu d’immenses quantités de textes et ont appris à prédire, mot après mot, la suite la plus probable d’une phrase.</p><p>ChatGPT a été lancé fin 2022 et a popularisé ces « IA génératives », qui créent du texte, des images, du son ou de la vidéo.</p>' },
            { t: 'check', q: 'Comment une IA moderne apprend-elle ?', a: 'À partir d’énormes quantités d’exemples', w: ['Avec un dictionnaire de règles écrites à la main', 'Elle sait tout dès sa naissance', 'En lisant dans les pensées'] },
          ],
        },
        {
          id: 'i8l2', title: 'Les limites',
          cards: [
            { t: 'text', h: 'Garder son esprit critique', b: '<ul><li>Une IA peut <b>inventer</b> des informations fausses, présentées avec assurance (on parle d’« hallucinations »). Vérifie les faits importants.</li><li>Ne lui confie pas de données sensibles (mots de passe, documents d’identité).</li><li>Les IA servent aussi aux escrocs : fausses voix, fausses vidéos (<b>deepfakes</b>), e-mails d’arnaque sans fautes.</li></ul>' },
            { t: 'check', q: 'Qu’appelle-t-on une « hallucination » d’IA ?', a: 'Une information inventée présentée comme vraie', w: ['Un bug d’écran', 'Une IA qui rêve la nuit', 'Une panne de courant'] },
          ],
        },
      ],
      quiz: [
        { id: 'i8q1', q: 'Que fait une IA de texte comme ChatGPT, au fond ?', a: 'Elle prédit la suite la plus probable d’un texte', w: ['Elle cherche dans un seul livre', 'Elle copie Wikipédia mot pour mot', 'Elle lit dans les pensées'] },
        { id: 'i8q2', q: 'Quand ChatGPT a-t-il été lancé ?', a: 'Fin 2022', w: ['En 1995', 'En 2010', 'En 2030'] },
        { id: 'i8q3', q: 'Qu’est-ce qu’un deepfake ?', a: 'Une fausse vidéo ou voix créée par IA', w: ['Un antivirus', 'Une sauvegarde', 'Un câble'] },
        { id: 'i8q4', q: 'Que ne faut-il pas confier à une IA en ligne ?', a: 'Ses mots de passe et documents sensibles', w: ['Une recette', 'Une question de culture générale', 'Un texte à corriger'] },
        { id: 'i8q5', q: 'Comment réagir à une information importante donnée par une IA ?', a: 'La vérifier avec une source fiable', w: ['La croire forcément', 'La partager tout de suite', 'L’ignorer toujours'] },
        { id: 'i8q6', ...TF('Les escrocs utilisent aussi l’IA pour rendre leurs arnaques plus crédibles.', true) },
        { id: 'i8q7', q: 'Comment appelle-t-on les IA qui créent du texte ou des images ?', a: 'IA génératives', w: ['IA mécaniques', 'IA binaires', 'IA physiques'] },
        { id: 'i8q8', ...TF('Une IA ne se trompe jamais.', false) },
      ],
    },
  ],
};
