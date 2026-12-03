// Parcours « Cyber défense : protège ton site » — niveau avancé, 100 % défensif.
// Les journaux d'exercice sont fictifs : adresses IP des plages de documentation (192.0.2.x, 198.51.100.x, 203.0.113.x)
// et domaine en .test (réservé, n'existe pas).
import * as S from './svg-def.js';

const TF = (q, vrai, x) => ({ q, a: vrai ? 'Vrai' : 'Faux', w: [vrai ? 'Faux' : 'Vrai'], x });
const vid = (items) => ({ t: 'video', h: '🎥 Voir en vidéo', items });
const SIM = { t: 'tool', h: '🚨 L’épreuve finale', b: '<p>Une attaque frappe la boutique en ligne <b>boutique-exemple.test</b>. Tu es l’analyste de garde : détecte, bloque, corrige, restaure et communique. Chaque bonne décision rapporte des points.</p>', href: '#/simulation', label: '🚨 Lancer la simulation d’attaque' };

export default {
  id: 'cyberdef',
  title: 'Cyber défense : protège ton site',
  emoji: '🚨',
  theme: 'soc',
  tagline: 'Niveau avancé : comprendre les attaques web, lire les journaux, durcir un serveur, répondre à un incident… puis défendre un site attaqué en simulation.',
  updated: 'Prérequis conseillé : le parcours Cybersécurité · 100 % défensif',
  tool: { href: '#/simulation', label: '🚨 Lancer la simulation d’attaque' },
  finalExam: { count: 20 },
  parts: [
    { id: 'p1', title: 'Partie 1 · Comprendre la cible', modules: ['f1', 'f2', 'f3'], bilan: { id: 'bilan1', title: 'Bilan 1 · Le terrain', count: 10 } },
    { id: 'p2', title: 'Partie 2 · Connaître les attaques', modules: ['f4', 'f5', 'f6', 'f7'], bilan: { id: 'bilan2', title: 'Bilan 2 · Les attaques web', count: 12 } },
    { id: 'p3', title: 'Partie 3 · Défendre et réagir', modules: ['f8', 'f9', 'f10'], bilan: { id: 'bilan3', title: 'Bilan 3 · La défense', count: 10 } },
  ],
  modules: [
    // =============================================================== F1
    {
      id: 'f1', emoji: '🌐', title: 'Comment fonctionne un site',
      summary: 'Requêtes, réponses, sessions, cookies, serveur et base de données : la surface d’attaque.',
      lessons: [
        { id: 'f1l1', title: 'Le chemin d’une requête', cards: [
          { t: 'svg', h: 'De ton navigateur à la base de données', svg: S.archiWeb, cap: 'Un site moderne, c’est une chaîne de composants.' },
          { t: 'text', h: 'Requête et réponse HTTP', b: '<p>Ton navigateur envoie une <b>requête</b> : une méthode (<code>GET</code> pour lire, <code>POST</code> pour envoyer un formulaire), une adresse (<code>/login</code>), des en-têtes (navigateur, cookies) et parfois des données.</p><p>Le serveur renvoie une <b>réponse</b> avec un <b>code</b> : 200 (OK), 301 (redirection), 401/403 (refusé), 404 (introuvable), 500 (erreur serveur).</p>' },
          { t: 'match', q: 'Relie chaque élément à son rôle', pairs: [['GET', 'Lire une page'], ['POST', 'Envoyer un formulaire'], ['403', 'Accès refusé'], ['500', 'Erreur du serveur']] },
        ] },
        { id: 'f1l2', title: 'Sessions et cookies', cards: [
          { t: 'text', h: 'Comment le site se souvient de toi', b: '<p>HTTP « oublie » tout entre deux requêtes. Après ta connexion, le serveur te donne un <b>jeton de session</b>, rangé dans un <b>cookie</b>. Ton navigateur le renvoie à chaque requête : c’est ta clé d’entrée.</p><p>Un pirate qui vole ce cookie peut se faire passer pour toi, d’où les protections :</p><ul><li><b>Secure</b> : le cookie ne circule qu’en HTTPS ;</li><li><b>HttpOnly</b> : le JavaScript de la page ne peut pas le lire (protège contre le XSS) ;</li><li><b>SameSite</b> : il n’est pas envoyé depuis un autre site (protège contre le CSRF).</li></ul>' },
          { t: 'check', q: 'Quel attribut empêche le JavaScript de lire un cookie de session ?', a: 'HttpOnly', w: ['Secure', 'SameSite', 'Expires'] },
        ] },
        { id: 'f1l3', title: 'La surface d’attaque', cards: [
          { t: 'text', h: 'Tout ce qui est exposé', b: '<p>La <b>surface d’attaque</b>, c’est tout ce qu’un pirate peut atteindre : formulaires, pages de connexion, API, panneau d’administration, ports ouverts du serveur, plugins, bibliothèques, comptes des employés…</p><p>Règle n°1 du défenseur : <b>réduire la surface</b>. Ce qui n’existe pas ne peut pas être attaqué (supprimer les plugins inutiles, fermer les ports, cacher l’administration).</p>' },
          { t: 'svg', h: 'La défense en profondeur', svg: S.profondeur, cap: 'Plusieurs couches indépendantes protègent le cœur : les données.' },
          vid([['HTTP expliqué simplement', 'protocole HTTP requête réponse explication'], ['Cookies et sessions : comment ça marche', 'cookies sessions web fonctionnement sécurité']]),
        ] },
      ],
      quiz: [
        { id: 'f1q1', q: 'Quelle méthode HTTP sert à envoyer un formulaire ?', a: 'POST', w: ['GET', 'HEAD', 'PING'] },
        { id: 'f1q2', q: 'Où est généralement stocké le jeton de session ?', a: 'Dans un cookie', w: ['Dans l’URL en clair', 'Dans le DNS', 'Sur le disque du serveur DNS'] },
        { id: 'f1q3', q: 'Que fait l’attribut Secure d’un cookie ?', a: 'Il ne circule qu’en HTTPS', w: ['Il chiffre le disque', 'Il bloque les virus', 'Il expire en 1 seconde'] },
        { id: 'f1q4', q: 'Contre quoi protège l’attribut SameSite ?', a: 'Le CSRF (requêtes envoyées depuis un autre site)', w: ['Les coupures de courant', 'Les virus de clé USB', 'La perte de mot de passe'] },
        { id: 'f1q5', q: 'Qu’est-ce que la surface d’attaque ?', a: 'Tout ce qu’un pirate peut atteindre', w: ['La taille de l’écran', 'Le nombre de visiteurs', 'La vitesse du serveur'] },
        { id: 'f1q6', q: 'Quelle est la règle n°1 du défenseur selon la leçon ?', a: 'Réduire la surface d’attaque', w: ['Tout laisser ouvert', 'Supprimer les journaux', 'Payer les pirates'] },
        { id: 'f1q7', q: 'Que protège la couche la plus profonde de la défense en profondeur ?', a: 'Les données', w: ['Les pubs', 'Le logo', 'Le nom de domaine'] },
        { id: 'f1q8', ...TF('Un pirate qui vole un cookie de session peut se faire passer pour l’utilisateur.', true) },
      ],
    },
    // =============================================================== F2
    {
      id: 'f2', emoji: '📄', title: 'Lire les journaux (logs)',
      summary: 'Les journaux sont les yeux du défenseur : apprends à les lire et à repérer l’anormal.',
      lessons: [
        { id: 'f2l1', title: 'Anatomie d’une ligne de journal', cards: [
          { t: 'text', h: 'Une ligne de journal d’accès', b: '<p><code style="font-size:.78rem">203.0.113.45 - - [05/Dec/2026:23:14:02 +0100] "POST /login HTTP/1.1" 401 512 "-" "python-requests/2.31"</code></p><ol><li><b>203.0.113.45</b> : l’adresse IP du visiteur ;</li><li><b>[05/Dec/2026:23:14:02]</b> : la date et l’heure ;</li><li><b>POST /login</b> : la méthode et la page demandée ;</li><li><b>401</b> : le code de réponse (ici : identifiants refusés) ;</li><li><b>512</b> : la taille de la réponse ;</li><li><b>python-requests</b> : le « user-agent », le logiciel du visiteur. Ici un script, pas un navigateur !</li></ol>' },
          { t: 'match', q: 'Relie chaque champ à sa signification', pairs: [['203.0.113.45', 'Adresse IP du visiteur'], ['POST /login', 'Action et page'], ['401', 'Identifiants refusés'], ['python-requests', 'Logiciel utilisé (user-agent)']] },
        ] },
        { id: 'f2l2', title: 'Repérer le brute force', cards: [
          { t: 'spot', kind: 'log', from: '📄 /var/log/nginx/access.log', h: 'Touche les 3 lignes suspectes', parts: [
            ['198.51.100.7 [23:10:41] "GET /produits/chocolat" 200 "Mozilla/5.0 (iPhone)"', false],
            ['203.0.113.45 [23:14:02] "POST /login" 401 "python-requests/2.31"', 'Un script (pas un navigateur) tente une connexion refusée…'],
            ['192.0.2.88 [23:14:03] "GET /panier" 200 "Mozilla/5.0 (Windows)"', false],
            ['203.0.113.45 [23:14:02] "POST /login" 401 "python-requests/2.31" (× 312 en 60 s)', '…plus de 300 fois en une minute : attaque par force brute.'],
            ['198.51.100.7 [23:14:05] "GET /contact" 200 "Mozilla/5.0 (iPhone)"', false],
            ['203.0.113.45 [23:15:09] "POST /login" 200 "python-requests/2.31"', 'Un 200 après des centaines de 401 : le mot de passe a été trouvé ! Compte compromis.'],
          ], x: 'Signes du brute force : même IP, même page, centaines d’échecs (401), outil automatique… et parfois un succès final. Réaction : bloquer l’IP, limiter le débit sur /login, réinitialiser le compte touché, activer la MFA.' },
        ] },
        { id: 'f2l3', title: 'Repérer le scan et l’injection', cards: [
          { t: 'spot', kind: 'log', from: '📄 /var/log/nginx/access.log', h: 'Touche les 4 lignes suspectes', parts: [
            ['192.0.2.88 [02:01:10] "GET /index.html" 200 "Mozilla/5.0"', false],
            ['198.51.100.200 [02:03:11] "GET /wp-admin/" 404 "Nikto"', 'Recherche d’un WordPress qui n’existe pas : un scanner de vulnérabilités fait le tour.'],
            ['198.51.100.200 [02:03:11] "GET /.env" 404 "Nikto"', 'Tentative de lire le fichier de configuration secret (.env) : classique des scanners.'],
            ['192.0.2.88 [02:04:30] "GET /produits?cat=gateaux" 200 "Mozilla/5.0"', false],
            ['198.51.100.200 [02:05:02] "GET /produits?cat=gateaux\' OR \'1\'=\'1" 500', 'Une apostrophe et OR \'1\'=\'1 dans un paramètre : tentative d’injection SQL. Le 500 montre que le code a mal réagi.'],
            ['198.51.100.200 [02:05:09] "GET /recherche?q=&lt;script&gt;alert(1)&lt;/script&gt;" 200', 'Une balise &lt;script&gt; dans un paramètre : test de faille XSS.'],
          ], x: 'Une même IP qui enchaîne pages inexistantes, fichiers secrets puis caractères spéciaux : c’est une reconnaissance suivie de tentatives d’exploitation.' },
          { t: 'key', b: '<p>Un journal n’est utile que s’il est <b>conservé</b>, <b>horodaté</b>, <b>protégé</b> (un pirate aime effacer ses traces) et <b>surveillé</b> (alertes automatiques). L’absence de journaux figure d’ailleurs dans le Top 10 OWASP.</p>' },
          vid([['Lire les logs d’un serveur web', 'lire logs nginx apache analyse sécurité'], ['Détecter une attaque par force brute dans les logs', 'détecter brute force logs serveur']]),
        ] },
      ],
      quiz: [
        { id: 'f2q1', q: 'Dans une ligne de journal, que signifie le code 401 sur /login ?', a: 'Identifiants refusés', w: ['Connexion réussie', 'Page introuvable', 'Serveur en panne'] },
        { id: 'f2q2', q: 'Que révèle un user-agent « python-requests » ?', a: 'Un script automatique, pas un navigateur', w: ['Un iPhone récent', 'Un moteur de recherche officiel forcément', 'Rien d’intéressant'] },
        { id: 'f2q3', q: 'Des centaines de 401 sur /login depuis la même IP indiquent…', a: 'Une attaque par force brute', w: ['Un pic de clients', 'Une panne de courant', 'Une mise à jour'] },
        { id: 'f2q4', q: 'Pourquoi un 200 après de nombreux 401 est-il alarmant ?', a: 'Le mot de passe a probablement été trouvé', w: ['Le site est plus rapide', 'C’est normal', 'Le serveur redémarre'] },
        { id: 'f2q5', q: 'Des requêtes vers /wp-admin/ et /.env sur un site sans WordPress révèlent…', a: 'Un scanner de vulnérabilités', w: ['Un client perdu', 'Une sauvegarde', 'Un moteur de paiement'] },
        { id: 'f2q6', q: 'Quel motif dans une URL signale une tentative d’injection SQL ?', a: '\' OR \'1\'=\'1', w: ['?page=2', '/contact', '#haut'] },
        { id: 'f2q7', q: 'Pourquoi protéger les journaux ?', a: 'Un pirate cherche souvent à effacer ses traces', w: ['Pour qu’ils prennent moins de place', 'Ils ne servent à rien', 'Pour accélérer le site'] },
        { id: 'f2q8', ...TF('Le manque de journalisation et de surveillance fait partie du Top 10 OWASP.', true) },
      ],
    },
    // =============================================================== F3
    {
      id: 'f3', emoji: '🏆', title: 'Le Top 10 OWASP',
      summary: 'La liste de référence des risques des applications web.',
      lessons: [
        { id: 'f3l1', title: 'La liste de référence', cards: [
          { t: 'text', h: 'OWASP Top 10 (édition 2021)', b: '<p>L’<b>OWASP</b> est une fondation qui publie la liste des risques les plus critiques des applications web :</p><ol><li><b>Contrôle d’accès défaillant</b> : voir ou modifier ce qu’on ne devrait pas.</li><li><b>Défaillances cryptographiques</b> : données mal chiffrées.</li><li><b>Injection</b> (SQL, commandes…).</li><li><b>Conception non sécurisée</b>.</li><li><b>Mauvaise configuration de sécurité</b>.</li><li><b>Composants vulnérables et obsolètes</b>.</li><li><b>Défauts d’identification et d’authentification</b>.</li><li><b>Défauts d’intégrité des logiciels et des données</b>.</li><li><b>Journalisation et surveillance insuffisantes</b>.</li><li><b>Falsification de requêtes côté serveur</b> (SSRF).</li></ol><p class="small muted">Une mise à jour 2025 met davantage l’accent sur la chaîne d’approvisionnement logicielle.</p>' },
          { t: 'check', q: 'Quel risque arrive en tête du Top 10 OWASP 2021 ?', a: 'Le contrôle d’accès défaillant', w: ['Les pubs trop nombreuses', 'L’injection SQL uniquement', 'Les sites trop lents'] },
        ] },
        { id: 'f3l2', title: 'Des exemples concrets', cards: [
          { t: 'match', q: 'Relie chaque situation à son risque OWASP', pairs: [['Changer ?facture=1001 en 1002 affiche la facture d’un autre client', 'Contrôle d’accès défaillant'], ['Un plugin jamais mis à jour', 'Composant vulnérable'], ['Le mot de passe admin d’origine jamais changé', 'Mauvaise configuration'], ['Aucune alerte quand 300 connexions échouent', 'Journalisation insuffisante']] },
          { t: 'text', h: 'Le piège n°1 : l’IDOR', b: '<p>Le contrôle d’accès défaillant le plus courant s’appelle l’<b>IDOR</b> : le site affiche une ressource selon un numéro dans l’adresse sans vérifier qu’elle t’appartient. La défense : <b>vérifier côté serveur, à chaque requête</b>, que l’utilisateur connecté a le droit d’accéder à cette ressource précise (dans Supabase, c’est le rôle des règles RLS).</p>' },
          vid([['OWASP Top 10 expliqué', 'OWASP top 10 expliqué français'], ['IDOR : la faille du contrôle d’accès', 'faille IDOR contrôle d accès explication défense']]),
        ] },
      ],
      quiz: [
        { id: 'f3q1', q: 'Que publie l’OWASP ?', a: 'Les risques les plus critiques des applications web', w: ['Les meilleurs jeux vidéo', 'Les prix des serveurs', 'Les lois belges'] },
        { id: 'f3q2', q: 'Qu’est-ce qu’une IDOR ?', a: 'Accéder à la ressource d’un autre en changeant un identifiant', w: ['Un type de câble', 'Un antivirus', 'Un protocole e-mail'] },
        { id: 'f3q3', q: 'Comment se défendre d’une IDOR ?', a: 'Vérifier côté serveur les droits à chaque requête', w: ['Cacher le numéro avec du CSS', 'Changer la couleur du site', 'Désactiver HTTPS'] },
        { id: 'f3q4', q: 'Un mot de passe admin d’origine jamais changé relève de…', a: 'La mauvaise configuration', w: ['La conception parfaite', 'L’intégrité des données', 'L’injection'] },
        { id: 'f3q5', q: 'Un plugin obsolète relève de…', a: 'Composants vulnérables et obsolètes', w: ['Défaillances cryptographiques', 'SSRF', 'Rien'] },
        { id: 'f3q6', q: 'Dans Supabase, quel mécanisme empêche un utilisateur de lire les données des autres ?', a: 'Les règles RLS (Row Level Security)', w: ['Le CSS', 'Le DNS', 'Le cache du navigateur'] },
        { id: 'f3q7', q: 'Que signifie SSRF ?', a: 'Falsification de requêtes côté serveur', w: ['Sauvegarde sécurisée rapide', 'Serveur sans réseau fixe', 'Script de site'] },
        { id: 'f3q8', ...TF('L’injection fait partie du Top 10 OWASP.', true) },
      ],
    },
    // =============================================================== F4
    {
      id: 'f4', emoji: '💉', title: 'L’injection SQL',
      summary: 'Quand l’entrée d’un visiteur devient du code : comprendre et bloquer.',
      lessons: [
        { id: 'f4l1', title: 'Le mécanisme', cards: [
          { t: 'svg', h: 'Donnée ou code ?', svg: S.injectionSQL, cap: 'Le problème n’est pas l’apostrophe : c’est de coller l’entrée du visiteur dans le code.' },
          { t: 'text', h: 'Les conséquences', b: '<p>Une injection réussie peut permettre de <b>lire toute la base</b> (clients, e-mails, mots de passe hachés), de <b>modifier</b> des données (prix, comptes admin), voire de prendre le contrôle du serveur. C’est l’une des failles qui ont causé le plus de fuites de données de l’histoire.</p>' },
          { t: 'check', q: 'Quelle est la vraie cause d’une injection SQL ?', a: 'L’entrée du visiteur est collée dans la requête comme du code', w: ['Le serveur est trop lent', 'Le visiteur utilise un iPhone', 'Le site a trop de pages'] },
        ] },
        { id: 'f4l2', title: 'Les défenses', cards: [
          { t: 'order', q: 'Classe les défenses de la plus efficace à la moins efficace', items: ['Requêtes préparées (paramétrées)', 'Compte de base de données aux droits minimaux', 'Validation des entrées (liste blanche)', 'Pare-feu applicatif (WAF)', 'Interdire certains mots comme « SELECT »'], x: 'Les requêtes préparées règlent le problème à la racine. Filtrer des mots-clés est fragile : on le contourne facilement.' },
          { t: 'key', b: '<p>Avec un ORM ou des requêtes préparées, la base reçoit le code et les données <b>séparément</b>. Les autres défenses (moindre privilège, WAF, journaux) limitent les dégâts si une erreur passe quand même.</p>' },
          vid([['Injection SQL : comprendre pour se protéger', 'injection SQL explication défense requêtes préparées'], ['Requêtes préparées expliquées', 'requêtes préparées prepared statements sécurité']]),
        ] },
      ],
      quiz: [
        { id: 'f4q1', q: 'Quelle est la défense principale contre l’injection SQL ?', a: 'Les requêtes préparées', w: ['Un mot de passe plus long', 'Un antivirus sur le PC du client', 'Un plus gros serveur'] },
        { id: 'f4q2', q: 'Pourquoi interdire le mot « SELECT » est-il une mauvaise défense ?', a: 'C’est facile à contourner', w: ['C’est trop efficace', 'C’est illégal', 'Ça ralentit Internet'] },
        { id: 'f4q3', q: 'Que permet le principe du moindre privilège pour la base ?', a: 'Limiter les dégâts si une injection passe', w: ['Supprimer toutes les données', 'Accélérer les requêtes', 'Rien'] },
        { id: 'f4q4', q: 'Que peut obtenir un pirate avec une injection SQL réussie ?', a: 'Lire ou modifier la base de données', w: ['Uniquement changer la couleur du site', 'Rien du tout', 'Le Wi-Fi du voisin'] },
        { id: 'f4q5', q: 'Dans une requête préparée, que représente le « ? » ?', a: 'Une valeur transmise séparément comme donnée', w: ['Une erreur', 'Un commentaire', 'Le mot de passe admin'] },
        { id: 'f4q6', q: 'Qu’est-ce qu’un WAF ?', a: 'Un pare-feu applicatif qui filtre les requêtes web', w: ['Un type de Wi-Fi', 'Un logiciel de dessin', 'Une base de données'] },
        { id: 'f4q7', q: 'La validation par « liste blanche » consiste à…', a: 'n’accepter que les valeurs prévues', w: ['tout accepter', 'refuser tous les visiteurs', 'colorier les champs en blanc'] },
        { id: 'f4q8', ...TF('Un ORM bien utilisé aide à éviter les injections SQL.', true) },
      ],
    },
    // =============================================================== F5
    {
      id: 'f5', emoji: '🧪', title: 'XSS et CSRF',
      summary: 'Quand le site exécute du code piégé dans le navigateur des visiteurs.',
      lessons: [
        { id: 'f5l1', title: 'Le XSS', cards: [
          { t: 'text', h: 'Cross-Site Scripting', b: '<p>Le <b>XSS</b> survient quand un site affiche une entrée (commentaire, recherche, pseudo) <b>sans la neutraliser</b>. Un pirate y glisse un script, qui s’exécute ensuite dans le navigateur des <b>autres visiteurs</b> : vol de session, faux formulaire, redirection.</p><ul><li><b>Réfléchi</b> : le script est dans un lien piégé.</li><li><b>Stocké</b> : le script est enregistré (dans un commentaire) et touche tous les visiteurs.</li></ul>' },
          { t: 'text', h: 'Les défenses', b: '<ul><li><b>Échapper</b> toute donnée affichée (transformer &lt; en &amp;lt;…) : les frameworks modernes le font par défaut.</li><li>Une <b>Content-Security-Policy</b> (CSP) qui interdit les scripts non autorisés.</li><li>Des cookies de session <b>HttpOnly</b>.</li></ul>' },
          { t: 'check', q: 'Quel XSS touche tous les visiteurs d’une page de commentaires ?', a: 'Le XSS stocké', w: ['Le XSS réfléchi', 'Le CSRF', 'L’injection SQL'] },
        ] },
        { id: 'f5l2', title: 'Le CSRF', cards: [
          { t: 'text', h: 'Agir à ta place', b: '<p>Le <b>CSRF</b> pousse ton navigateur, déjà connecté à un site, à envoyer une action à ton insu (changer ton e-mail, faire un virement) depuis une page piégée. Défenses : <b>jeton anti-CSRF</b> dans chaque formulaire, cookies <b>SameSite</b>, et redemander le mot de passe pour les actions sensibles.</p>' },
          { t: 'match', q: 'Relie chaque attaque à sa meilleure défense', pairs: [['XSS', 'Échapper l’affichage + CSP'], ['CSRF', 'Jeton anti-CSRF + SameSite'], ['Injection SQL', 'Requêtes préparées'], ['Vol de cookie par script', 'Cookie HttpOnly']] },
          vid([['XSS expliqué simplement', 'faille XSS explication défense échappement CSP'], ['CSRF : comprendre et se protéger', 'CSRF explication jeton protection']]),
        ] },
      ],
      quiz: [
        { id: 'f5q1', q: 'Que signifie XSS ?', a: 'Cross-Site Scripting', w: ['Extra Secure Server', 'XML Simple Style', 'Cross-Server Storage'] },
        { id: 'f5q2', q: 'Où s’exécute le script d’une attaque XSS ?', a: 'Dans le navigateur des visiteurs', w: ['Dans la base de données', 'Dans la box', 'Nulle part'] },
        { id: 'f5q3', q: 'Qu’est-ce que l’échappement ?', a: 'Neutraliser les caractères spéciaux avant affichage', w: ['Fuir le site', 'Supprimer la base', 'Chiffrer le disque'] },
        { id: 'f5q4', q: 'Que fait une Content-Security-Policy ?', a: 'Elle limite les scripts autorisés sur la page', w: ['Elle accélère le site', 'Elle remplace HTTPS', 'Elle fait les sauvegardes'] },
        { id: 'f5q5', q: 'Que fait une attaque CSRF ?', a: 'Elle fait agir ton navigateur connecté à ton insu', w: ['Elle vole ton téléphone', 'Elle éteint le serveur', 'Elle lit ton disque dur'] },
        { id: 'f5q6', q: 'Quelle protection est propre au CSRF ?', a: 'Le jeton anti-CSRF', w: ['La requête préparée', 'Le volant bimasse', 'Le DNS'] },
        { id: 'f5q7', q: 'Pourquoi redemander le mot de passe pour changer d’e-mail ?', a: 'Pour bloquer les actions sensibles faites à ton insu', w: ['Pour embêter l’utilisateur', 'C’est obligatoire par la loi', 'Pour tester le clavier'] },
        { id: 'f5q8', ...TF('Les frameworks modernes échappent généralement l’affichage par défaut.', true) },
      ],
    },
    // =============================================================== F6
    {
      id: 'f6', emoji: '🔐', title: 'Authentification et comptes',
      summary: 'Brute force, credential stuffing, stockage des mots de passe, MFA.',
      lessons: [
        { id: 'f6l1', title: 'Les attaques sur les comptes', cards: [
          { t: 'match', q: 'Relie chaque attaque à sa description', pairs: [['Brute force', 'Essayer toutes les combinaisons sur un compte'], ['Password spraying', 'Essayer un mot de passe courant sur des milliers de comptes'], ['Credential stuffing', 'Réutiliser des identifiants fuités ailleurs'], ['Phishing', 'Piéger l’utilisateur pour qu’il donne son mot de passe']] },
          { t: 'text', h: 'Les défenses côté site', b: '<ul><li><b>Limitation de débit</b> (rate limiting) : quelques essais par minute et par IP.</li><li><b>Verrouillage progressif</b> et CAPTCHA après plusieurs échecs.</li><li><b>MFA</b> obligatoire pour les administrateurs.</li><li>Vérifier les mots de passe choisis contre les listes de mots de passe fuités.</li><li><b>Alertes</b> sur les connexions anormales (nouveau pays, nouvel appareil).</li></ul>' },
        ] },
        { id: 'f6l2', title: 'Stocker les mots de passe', cards: [
          { t: 'text', h: 'Jamais en clair', b: '<p>Un site ne doit <b>jamais</b> stocker les mots de passe en clair ni même les chiffrer de façon réversible. On les <b>hache</b> avec un algorithme lent et conçu pour ça : <b>Argon2</b>, <b>bcrypt</b> ou <b>scrypt</b>, avec un <b>sel</b> unique par utilisateur. Ainsi, même si la base fuit, les mots de passe restent très difficiles à retrouver.</p>' },
          { t: 'check', q: 'Quel algorithme convient pour stocker des mots de passe ?', a: 'Argon2 ou bcrypt', w: ['Le stockage en clair', 'Le simple MD5', 'Un fichier Excel'] },
          vid([['Hachage des mots de passe : bcrypt, Argon2', 'hachage mot de passe bcrypt argon2 sel explication'], ['Credential stuffing expliqué', 'credential stuffing attaque explication défense']]),
        ] },
      ],
      quiz: [
        { id: 'f6q1', q: 'Qu’est-ce que le credential stuffing ?', a: 'Réutiliser des identifiants fuités sur d’autres sites', w: ['Un type de chiffrement', 'Une sauvegarde', 'Un câble réseau'] },
        { id: 'f6q2', q: 'Qu’est-ce que la limitation de débit ?', a: 'Limiter le nombre d’essais par minute', w: ['Réduire la vitesse du site pour tous', 'Supprimer les comptes', 'Bloquer HTTPS'] },
        { id: 'f6q3', q: 'Comment doit-on stocker les mots de passe ?', a: 'Hachés avec Argon2 ou bcrypt et un sel', w: ['En clair', 'Dans un e-mail', 'Chiffrés avec une clé laissée à côté'] },
        { id: 'f6q4', q: 'À quoi sert le sel ?', a: 'À rendre chaque empreinte unique, même pour des mots de passe identiques', w: ['À assaisonner', 'À accélérer la connexion', 'À rien'] },
        { id: 'f6q5', q: 'Quelle mesure est indispensable pour les administrateurs ?', a: 'La MFA obligatoire', w: ['Un mot de passe court', 'Un compte partagé', 'Aucune'] },
        { id: 'f6q6', q: 'Le password spraying consiste à…', a: 'tester un mot de passe courant sur beaucoup de comptes', w: ['arroser le serveur', 'changer tous les mots de passe', 'chiffrer le disque'] },
        { id: 'f6q7', q: 'Pourquoi un algorithme de hachage « lent » ?', a: 'Pour freiner les tentatives de cassage', w: ['Pour ralentir les visiteurs', 'Par erreur', 'Pour économiser de l’énergie'] },
        { id: 'f6q8', ...TF('MD5 seul est adapté au stockage des mots de passe.', false, 'Trop rapide et cassé : il faut Argon2, bcrypt ou scrypt.') },
      ],
    },
    // =============================================================== F7
    {
      id: 'f7', emoji: '🌊', title: 'DDoS et disponibilité',
      summary: 'Quand on noie un site sous les requêtes, et comment tenir.',
      lessons: [
        { id: 'f7l1', title: 'Le déni de service', cards: [
          { t: 'text', h: 'Noyer le site', b: '<p>Une attaque par <b>déni de service distribué</b> (DDoS) envoie un déluge de requêtes depuis des milliers de machines piratées (un <b>botnet</b>) pour saturer le site. Objectif : le rendre <b>indisponible</b>, parfois pour faire diversion ou réclamer une rançon.</p><ul><li>Attaques <b>volumétriques</b> : saturer la bande passante.</li><li>Attaques <b>applicatives</b> : surcharger une page coûteuse (recherche, panier).</li></ul>' },
          { t: 'text', h: 'Les défenses', b: '<ul><li>Un <b>CDN / service anti-DDoS</b> (Cloudflare, etc.) qui absorbe le trafic.</li><li>La <b>limitation de débit</b> et le <b>WAF</b>.</li><li>Le <b>cache</b> des pages : servir sans recalculer.</li><li>Un <b>plan</b> prêt : qui appeler chez l’hébergeur, comment basculer.</li></ul>' },
          { t: 'check', q: 'Qu’est-ce qu’un botnet ?', a: 'Un réseau de machines piratées contrôlées à distance', w: ['Un robot de cuisine', 'Un antivirus', 'Un moteur de recherche'] },
          vid([['DDoS expliqué simplement', 'attaque DDoS explication simple défense'], ['Comment fonctionne un CDN', 'CDN fonctionnement explication']]),
        ] },
      ],
      quiz: [
        { id: 'f7q1', q: 'Quel objectif de sécurité un DDoS attaque-t-il ?', a: 'La disponibilité', w: ['La confidentialité', 'L’intégrité', 'L’orthographe'] },
        { id: 'f7q2', q: 'Que fait un CDN face à un DDoS ?', a: 'Il absorbe et filtre une grande partie du trafic', w: ['Il éteint le site', 'Il paie la rançon', 'Il supprime les journaux'] },
        { id: 'f7q3', q: 'Une attaque qui surcharge la page de recherche est…', a: 'Applicative', w: ['Volumétrique uniquement', 'Physique', 'Un phishing'] },
        { id: 'f7q4', q: 'Pourquoi le cache aide-t-il ?', a: 'Il sert les pages sans les recalculer', w: ['Il cache le site aux pirates', 'Il chiffre la base', 'Il bloque HTTPS'] },
        { id: 'f7q5', q: 'Pourquoi un DDoS sert-il parfois de diversion ?', a: 'Pour occuper l’équipe pendant une autre attaque', w: ['Pour faire de la publicité', 'Par hasard', 'Pour tester le Wi-Fi'] },
        { id: 'f7q6', ...TF('Il faut prévoir à l’avance qui contacter chez l’hébergeur en cas de DDoS.', true) },
        { id: 'f7q7', q: 'Que signifie DDoS ?', a: 'Déni de service distribué', w: ['Double disque optique sécurisé', 'Données de service', 'Défense dynamique'] },
        { id: 'f7q8', q: 'Quelle mesure limite le nombre de requêtes par IP ?', a: 'La limitation de débit', w: ['Le volant moteur', 'La compression', 'Le cookie Secure'] },
      ],
    },
    // =============================================================== F8
    {
      id: 'f8', emoji: '🧱', title: 'Durcir un serveur',
      summary: 'SSH par clé, pare-feu, fail2ban, mises à jour, HTTPS et en-têtes de sécurité.',
      lessons: [
        { id: 'f8l1', title: 'Les protections de base', cards: [
          { t: 'svg', h: 'Un serveur bien protégé', svg: S.durcissement, cap: 'Le minimum pour un VPS exposé sur Internet.' },
          { t: 'order', q: 'Ordre conseillé pour durcir un nouveau VPS', items: ['Mettre à jour le système', 'Créer un utilisateur non-root', 'Passer SSH en authentification par clé', 'Interdire la connexion root et par mot de passe', 'Activer le pare-feu (22, 80, 443)', 'Installer fail2ban', 'Activer les mises à jour de sécurité automatiques'] },
        ] },
        { id: 'f8l2', title: 'HTTPS et en-têtes', cards: [
          { t: 'text', h: 'Le web bien configuré', b: '<ul><li><b>HTTPS</b> partout, avec un certificat gratuit <b>Let’s Encrypt</b> renouvelé automatiquement.</li><li><b>Strict-Transport-Security</b> (HSTS) : le navigateur refuse ensuite le HTTP.</li><li><b>Content-Security-Policy</b> : limite les scripts autorisés.</li><li><b>X-Content-Type-Options: nosniff</b> et <b>frame-ancestors</b> : contre certains détournements.</li><li>Masquer les versions du serveur, désactiver les listes de répertoires.</li></ul>' },
          { t: 'match', q: 'Relie chaque outil à son rôle', pairs: [['fail2ban', 'Bannit les IP qui échouent trop'], ['ufw', 'Pare-feu simple sous Linux'], ['Let’s Encrypt', 'Certificat HTTPS gratuit'], ['HSTS', 'Force le HTTPS dans le navigateur']] },
          { t: 'key', b: '<p>Le principe du <b>moindre privilège</b> s’applique partout : chaque service, chaque utilisateur, chaque clé d’API n’a que les droits strictement nécessaires.</p>' },
          vid([['Sécuriser un VPS Linux : les bases', 'sécuriser VPS linux ssh clé ufw fail2ban tutoriel'], ['En-têtes de sécurité HTTP', 'en-têtes sécurité http CSP HSTS explication']]),
        ] },
      ],
      quiz: [
        { id: 'f8q1', q: 'Pourquoi interdire la connexion SSH par mot de passe ?', a: 'Pour bloquer les attaques par force brute sur SSH', w: ['Pour aller plus vite', 'Parce que les clés sont gratuites', 'Ce n’est pas utile'] },
        { id: 'f8q2', q: 'Quels ports laisser ouverts pour un site web avec SSH ?', a: '22, 80 et 443', w: ['Tous', 'Aucun', '21, 23 et 3389'] },
        { id: 'f8q3', q: 'Que fait fail2ban ?', a: 'Il bannit les IP qui échouent trop souvent', w: ['Il fait les sauvegardes', 'Il chiffre le disque', 'Il crée des sites'] },
        { id: 'f8q4', q: 'Que fournit Let’s Encrypt ?', a: 'Des certificats HTTPS gratuits', w: ['Des serveurs gratuits', 'Un antivirus', 'Un nom de domaine .be'] },
        { id: 'f8q5', q: 'Que fait l’en-tête HSTS ?', a: 'Il oblige le navigateur à utiliser HTTPS', w: ['Il cache le site', 'Il accélère les images', 'Il bloque les cookies'] },
        { id: 'f8q6', q: 'Qu’est-ce que le moindre privilège ?', a: 'Ne donner que les droits strictement nécessaires', w: ['Donner tous les droits à tout le monde', 'Supprimer les comptes', 'Payer moins cher'] },
        { id: 'f8q7', q: 'Par quoi commencer sur un nouveau serveur ?', a: 'Les mises à jour du système', w: ['Installer des jeux', 'Ouvrir tous les ports', 'Désactiver le pare-feu'] },
        { id: 'f8q8', ...TF('Il vaut mieux se connecter en root pour les tâches quotidiennes.', false) },
      ],
    },
    // =============================================================== F9
    {
      id: 'f9', emoji: '🚑', title: 'Répondre à un incident',
      summary: 'Le cycle de réponse, les preuves, la restauration et les obligations légales.',
      lessons: [
        { id: 'f9l1', title: 'Le cycle de réponse', cards: [
          { t: 'svg', h: 'Préparer, détecter, contenir, apprendre', svg: S.cycleIncident, cap: 'La réponse commence bien avant l’attaque : par la préparation.' },
          { t: 'order', q: 'Remets les étapes de la réponse dans l’ordre', items: ['Détecter et confirmer l’incident', 'Contenir (bloquer, isoler)', 'Préserver les preuves', 'Éradiquer (supprimer l’accès, corriger la faille)', 'Restaurer depuis une sauvegarde saine', 'Surveiller', 'Faire le retour d’expérience'] },
        ] },
        { id: 'f9l2', title: 'Les erreurs à éviter', cards: [
          { t: 'text', h: 'Ce qui aggrave tout', b: '<ul><li><b>Effacer les journaux</b> ou réinstaller trop vite : on perd les preuves et on ne sait pas par où le pirate est entré.</li><li><b>Restaurer sans corriger la faille</b> : le pirate revient le lendemain.</li><li><b>Oublier les accès persistants</b> : comptes admin créés, clés SSH ajoutées, tâches planifiées.</li><li><b>Changer les mots de passe depuis une machine compromise</b>.</li><li><b>Payer une rançon</b> : rien ne garantit la récupération.</li></ul>' },
          { t: 'check', q: 'Pourquoi ne pas restaurer immédiatement sans analyser ?', a: 'Sans corriger la faille, le pirate reviendra', w: ['Parce que c’est trop rapide', 'Parce que la sauvegarde est inutile', 'Ce n’est pas grave'] },
        ] },
        { id: 'f9l3', title: 'Les obligations en Belgique', cards: [
          { t: 'text', h: 'RGPD et signalements', b: '<ul><li>En cas de <b>fuite de données personnelles</b>, l’organisation doit la notifier à l’<b>Autorité de protection des données</b> (APD) <b>dans les 72 heures</b> (RGPD, article 33), sauf si le risque est improbable.</li><li>Si le risque est <b>élevé</b> pour les personnes, elles doivent aussi être <b>informées</b> (article 34).</li><li>Les entités soumises à <b>NIS2</b> doivent signaler les incidents importants au <b>CCB</b> ; les autres peuvent le faire volontairement.</li><li>Une <b>plainte à la police</b> est recommandée.</li></ul>' },
          { t: 'check', q: 'Dans quel délai notifier une fuite de données à l’APD ?', a: '72 heures', w: ['24 jours', '1 an', 'Jamais'] },
          vid([['Réponse à incident : les étapes', 'réponse à incident cybersécurité étapes NIST'], ['Fuite de données : obligations RGPD', 'violation de données RGPD notification 72 heures']]),
        ] },
      ],
      quiz: [
        { id: 'f9q1', q: 'Quelle est la première phase du cycle de réponse ?', a: 'La préparation', w: ['La rançon', 'La publicité', 'La suppression des journaux'] },
        { id: 'f9q2', q: 'Pourquoi préserver les preuves ?', a: 'Pour comprendre l’attaque et la signaler', w: ['Pour décorer', 'Ce n’est pas utile', 'Pour vendre les journaux'] },
        { id: 'f9q3', q: 'Qu’est-ce qu’un accès persistant ?', a: 'Une porte dérobée laissée par le pirate (compte, clé, tâche)', w: ['Un abonnement Internet', 'Une sauvegarde', 'Un pare-feu'] },
        { id: 'f9q4', q: 'À qui notifier une fuite de données personnelles en Belgique ?', a: 'À l’Autorité de protection des données (APD)', w: ['À la SNCB', 'À un influenceur', 'À personne'] },
        { id: 'f9q5', q: 'Quand faut-il informer les personnes touchées ?', a: 'Quand le risque pour elles est élevé', w: ['Jamais', 'Uniquement si elles paient', 'Dans 10 ans'] },
        { id: 'f9q6', q: 'Quel organisme reçoit les incidents NIS2 en Belgique ?', a: 'Le CCB', w: ['Le CPAS', 'La RTBF', 'Le SPF Mobilité'] },
        { id: 'f9q7', q: 'Depuis quelle machine changer les mots de passe après une compromission ?', a: 'Une machine saine', w: ['La machine compromise', 'Un PC public', 'Celle du pirate'] },
        { id: 'f9q8', ...TF('Le retour d’expérience sert à améliorer la préparation.', true) },
      ],
    },
    // =============================================================== F10
    {
      id: 'f10', emoji: '🚨', title: 'L’épreuve finale : défends ton site',
      summary: 'Une attaque frappe une boutique en ligne : à toi de jouer, en conditions réelles simulées.',
      lessons: [
        { id: 'f10l1', title: 'Le briefing', cards: [
          { t: 'text', h: 'Ta mission', b: '<p>Vendredi, 23 h 14. Tu es l’analyste de garde de <b>boutique-exemple.test</b>, une pâtisserie en ligne de Bruxelles : 2 000 clients, un back-office, une base de données de commandes.</p><p>Une alerte vient de tomber. Pendant la simulation, tu vas :</p><ol><li>lire les journaux et <b>identifier</b> l’attaque ;</li><li><b>contenir</b> sans tout casser ;</li><li>trouver et <b>corriger</b> la faille ;</li><li><b>restaurer</b> le site proprement ;</li><li>gérer les <b>obligations</b> (RGPD) et la communication ;</li><li>tirer les <b>leçons</b>.</li></ol><p>Chaque décision rapporte ou coûte des points. Score final : de « Stagiaire » à « Responsable sécurité ».</p>' },
          SIM,
        ] },
      ],
      quiz: [
        { id: 'f10q1', q: 'Face à un brute force en cours, quelle action est la plus adaptée ?', a: 'Bloquer l’IP et limiter le débit sur /login', w: ['Éteindre définitivement le site', 'Supprimer les journaux', 'Ne rien faire'] },
        { id: 'f10q2', q: 'Un compte administrateur inconnu apparaît. Que faire ?', a: 'Le désactiver, conserver les preuves et chercher d’autres accès', w: ['L’ignorer', 'Lui donner plus de droits', 'Supprimer toute la base'] },
        { id: 'f10q3', q: 'Avant de restaurer une sauvegarde, il faut…', a: 'Corriger la faille exploitée', w: ['Payer le pirate', 'Effacer les sauvegardes', 'Désactiver HTTPS'] },
        { id: 'f10q4', q: 'Les données clients ont pu fuiter. Quelle obligation ?', a: 'Notifier l’APD dans les 72 heures', w: ['Aucune', 'Prévenir uniquement le pirate', 'Attendre un an'] },
        { id: 'f10q5', q: 'Quelle amélioration aurait bloqué le vol du compte admin ?', a: 'La MFA obligatoire pour les administrateurs', w: ['Un logo plus grand', 'Moins de produits', 'Une police d’écriture différente'] },
        { id: 'f10q6', q: 'Pourquoi ne pas effacer les journaux après l’attaque ?', a: 'Ce sont les preuves et la source de compréhension', w: ['Ils sont beaux', 'Ils ne prennent pas de place', 'C’est interdit de les lire'] },
        { id: 'f10q7', ...TF('Après l’incident, il faut surveiller de près pour détecter un retour du pirate.', true) },
        { id: 'f10q8', q: 'Le site affiche une page « piratée ». La première étape est…', a: 'Isoler / mettre en maintenance pour contenir', w: ['Publier un message sur les réseaux', 'Payer', 'Changer de logo'] },
      ],
    },
  ],
};
