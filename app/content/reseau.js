// Parcours « Réseaux et Internet ». Pour débutant.
const TF = (q, vrai, x) => ({ q, a: vrai ? 'Vrai' : 'Faux', w: [vrai ? 'Faux' : 'Vrai'], x });

export default {
  id: 'reseau',
  title: 'Réseaux et Internet',
  emoji: '🌐',
  theme: 'reseau',
  tagline: 'Comment Internet fonctionne vraiment : adresses IP, DNS, Wi-Fi, box, web et protocoles.',
  updated: 'Informations à jour : 2025',
  finalExam: { count: 20 },
  parts: [
    { id: 'p1', title: 'Partie 1 · Les fondations', modules: ['r1', 'r2', 'r3', 'r4'], bilan: { id: 'bilan1', title: 'Bilan 1 · Les fondations', count: 10 } },
    { id: 'p2', title: 'Partie 2 · Chez toi et sur le web', modules: ['r5', 'r6', 'r7', 'r8'], bilan: { id: 'bilan2', title: 'Bilan 2 · Chez toi et sur le web', count: 10 } },
  ],
  modules: [
    {
      id: 'r1', emoji: '🕸️', title: 'Qu’est-ce qu’un réseau ?',
      summary: 'Réseau local, Internet, clients et serveurs.',
      lessons: [
        {
          id: 'r1l1', title: 'Relier des machines',
          cards: [
            { t: 'text', h: 'Un réseau, c’est quoi ?', b: '<p>Un <b>réseau</b>, ce sont des appareils reliés pour échanger des informations, par câble ou sans fil.</p><ul><li><b>LAN</b> (réseau local) : chez toi, ton téléphone, ton PC et ta TV reliés à la box.</li><li><b>WAN</b> (réseau étendu) : des réseaux reliés sur de grandes distances.</li><li><b>Internet</b> : le réseau des réseaux, des millions de réseaux connectés entre eux dans le monde entier.</li></ul>' },
            { t: 'check', q: 'Comment appelle-t-on le réseau de ta maison ?', a: 'Un réseau local (LAN)', w: ['Internet', 'Un WAN mondial', 'Un satellite'] },
          ],
        },
        {
          id: 'r1l2', title: 'Clients et serveurs',
          cards: [
            { t: 'text', h: 'Qui demande, qui répond', b: '<p>Quand tu ouvres YouTube, ton téléphone est le <b>client</b> : il <b>demande</b> une vidéo. Un <b>serveur</b> de YouTube <b>répond</b> en l’envoyant. Presque tout Internet fonctionne sur ce principe de requête et de réponse.</p>' },
            { t: 'fact', b: '<p>Internet est né de recherches militaires et universitaires américaines (ARPANET, 1969). Le <b>World Wide Web</b> a été inventé en 1989 au CERN, près de Genève, par Tim Berners-Lee, avec l’aide du Belge <b>Robert Cailliau</b>.</p>' },
            { t: 'check', q: 'Quand tu regardes une vidéo, ton téléphone joue le rôle de…', a: 'Client', w: ['Serveur', 'Routeur', 'Câble'] },
          ],
        },
      ],
      quiz: [
        { id: 'r1q1', q: 'Qu’est-ce qu’Internet ?', a: 'Un réseau de réseaux mondial', w: ['Un seul grand ordinateur', 'Une entreprise américaine', 'Un logiciel'] },
        { id: 'r1q2', q: 'Que signifie LAN ?', a: 'Réseau local', w: ['Réseau mondial', 'Logiciel antivirus', 'Lien automatique'] },
        { id: 'r1q3', q: 'Dans le modèle client-serveur, qui répond aux demandes ?', a: 'Le serveur', w: ['Le client', 'L’écran', 'L’utilisateur'] },
        { id: 'r1q4', q: 'Où le World Wide Web a-t-il été inventé ?', a: 'Au CERN, près de Genève', w: ['Dans la Silicon Valley', 'À Tokyo', 'À Bruxelles'] },
        { id: 'r1q5', q: 'Quel Belge a contribué à l’invention du Web ?', a: 'Robert Cailliau', w: ['Eddy Merckx', 'Jacques Brel', 'Hergé'] },
        { id: 'r1q6', q: 'Comment s’appelait l’ancêtre d’Internet (1969) ?', a: 'ARPANET', w: ['Minitel', 'Facebook', 'Wi-Fi'] },
        { id: 'r1q7', ...TF('Internet et le Web, c’est exactement la même chose.', false, 'Le Web (les sites) n’est qu’un des services qui utilisent Internet, comme l’e-mail.') },
        { id: 'r1q8', ...TF('Un réseau peut être relié par câble ou sans fil.', true) },
      ],
    },
    {
      id: 'r2', emoji: '📮', title: 'Les adresses IP',
      summary: 'L’adresse postale de chaque appareil connecté.',
      lessons: [
        {
          id: 'r2l1', title: 'L’adresse IP',
          cards: [
            { t: 'text', h: 'Une adresse pour chaque appareil', b: '<p>Pour que les données arrivent au bon endroit, chaque appareil connecté a une <b>adresse IP</b>, comme une adresse postale.</p><ul><li><b>IPv4</b> : 4 nombres de 0 à 255, par exemple <code>192.168.1.20</code>. Il n’en existe qu’environ 4,3 milliards : pas assez pour toute la planète.</li><li><b>IPv6</b> : des adresses beaucoup plus longues, en quantité quasi illimitée, par exemple <code>2a02:a03f:…</code>.</li></ul>' },
            { t: 'check', q: 'Laquelle est une adresse IPv4 ?', a: '192.168.1.20', w: ['www.google.be', 'C:\\Documents', 'jean@mail.be'] },
          ],
        },
        {
          id: 'r2l2', title: 'Adresse publique et privée',
          cards: [
            { t: 'text', h: 'La box fait l’intermédiaire', b: '<p>Chez toi, chaque appareil a une adresse <b>privée</b> (souvent en 192.168.x.x), donnée par la box. Vers Internet, toute la maison sort avec <b>une seule adresse publique</b>, celle de la box. La box traduit entre les deux : c’est le <b>NAT</b>.</p>' },
            { t: 'text', h: 'L’adresse MAC', b: '<p>Chaque carte réseau a aussi une <b>adresse MAC</b>, un identifiant matériel. Elle sert dans le réseau local, alors que l’adresse IP sert à aller plus loin.</p>' },
            { t: 'check', q: 'Vers Internet, tous les appareils de la maison utilisent…', a: 'L’adresse publique de la box', w: ['Chacun une adresse publique différente', 'Aucune adresse', 'L’adresse MAC'] },
          ],
        },
      ],
      quiz: [
        { id: 'r2q1', q: 'À quoi sert une adresse IP ?', a: 'À identifier un appareil pour lui envoyer des données', w: ['À stocker des fichiers', 'À protéger contre les virus', 'À recharger la batterie'] },
        { id: 'r2q2', q: 'Combien d’adresses IPv4 existe-t-il environ ?', a: '4,3 milliards', w: ['1 million', '100 milliards', 'Une infinité'] },
        { id: 'r2q3', q: 'Pourquoi a-t-on créé IPv6 ?', a: 'Parce qu’il n’y avait plus assez d’adresses IPv4', w: ['Pour aller plus vite uniquement', 'Pour remplacer le Wi-Fi', 'Pour le style'] },
        { id: 'r2q4', q: 'Quelle plage d’adresses est typique d’un réseau domestique ?', a: '192.168.x.x', w: ['8.8.8.8', '1.1.1.1', '255.255.255.255'] },
        { id: 'r2q5', q: 'Que fait le NAT de la box ?', a: 'Il traduit les adresses privées vers l’adresse publique', w: ['Il bloque tous les sites', 'Il chiffre les e-mails', 'Il nettoie les virus'] },
        { id: 'r2q6', q: 'Qu’est-ce qu’une adresse MAC ?', a: 'Un identifiant matériel de la carte réseau', w: ['Une adresse e-mail Apple', 'Un mot de passe', 'Une marque d’ordinateur'] },
        { id: 'r2q7', ...TF('Une adresse IPv4 est formée de 4 nombres de 0 à 255.', true) },
        { id: 'r2q8', ...TF('Chaque appareil de ta maison a sa propre adresse publique sur Internet.', false, 'Ils partagent généralement l’adresse publique de la box.') },
      ],
    },
    {
      id: 'r3', emoji: '📖', title: 'Le DNS, l’annuaire d’Internet',
      summary: 'Transformer un nom de site en adresse IP.',
      lessons: [
        {
          id: 'r3l1', title: 'Des noms plutôt que des chiffres',
          cards: [
            { t: 'text', h: 'L’annuaire', b: '<p>Personne ne retient des adresses IP. Le <b>DNS</b> (système de noms de domaine) traduit un nom comme <code>rtbf.be</code> en adresse IP, comme un <b>annuaire téléphonique</b>. Ton appareil le consulte avant chaque visite de site.</p>' },
            { t: 'check', q: 'À quoi sert le DNS ?', a: 'À traduire un nom de site en adresse IP', w: ['À accélérer le processeur', 'À envoyer des SMS', 'À stocker des photos'] },
          ],
        },
        {
          id: 'r3l2', title: 'Les noms de domaine',
          cards: [
            { t: 'text', h: 'Lire un nom de domaine', b: '<p>Dans <code>www.belgium.be</code> :</p><ul><li><b>.be</b> est l’extension (le domaine de premier niveau). Le .be est géré par <b>DNS Belgium</b>.</li><li><b>belgium</b> est le nom choisi par le propriétaire.</li><li><b>www</b> est un sous-domaine.</li></ul>' },
            { t: 'key', b: '<p>Ce qui compte, c’est ce qui se trouve <b>juste avant l’extension</b>. <code>belfius.be.securite-client.com</code> n’est <b>pas</b> un site de Belfius : le vrai domaine est <b>securite-client.com</b>. C’est un piège d’arnaque très courant.</p>' },
            { t: 'check', q: 'Quel est le vrai domaine de « kbc.be.connexion-verif.net » ?', a: 'connexion-verif.net', w: ['kbc.be', 'kbc', 'be.connexion'] },
          ],
        },
      ],
      quiz: [
        { id: 'r3q1', q: 'Que signifie DNS ?', a: 'Système de noms de domaine', w: ['Disque numérique sécurisé', 'Donnée non signée', 'Débit national standard'] },
        { id: 'r3q2', q: 'À quoi peut-on comparer le DNS ?', a: 'À un annuaire téléphonique', w: ['À une boîte aux lettres', 'À un coffre-fort', 'À une calculatrice'] },
        { id: 'r3q3', q: 'Qui gère l’extension .be ?', a: 'DNS Belgium', w: ['Google', 'Proximus', 'L’Union européenne'] },
        { id: 'r3q4', q: 'Dans « www.belgium.be », quelle est l’extension ?', a: '.be', w: ['www', 'belgium', 'belgium.be.www'] },
        { id: 'r3q5', q: 'Quel est le vrai domaine de « ing.be-securite.com » ?', a: 'be-securite.com', w: ['ing.be', 'ing', 'securite'] },
        { id: 'r3q6', ...TF('Ton appareil consulte le DNS avant d’ouvrir un site.', true) },
        { id: 'r3q7', q: 'Dans « mail.google.com », « mail » est…', a: 'Un sous-domaine', w: ['L’extension', 'Le domaine principal', 'Un mot de passe'] },
        { id: 'r3q8', ...TF('« belfius.be.securite-client.com » appartient à Belfius.', false, 'Le vrai domaine est securite-client.com.') },
      ],
    },
    {
      id: 'r4', emoji: '🚚', title: 'Comment voyage une donnée',
      summary: 'Paquets, routeurs, câbles sous-marins et centres de données.',
      lessons: [
        {
          id: 'r4l1', title: 'Des petits paquets',
          cards: [
            { t: 'text', h: 'Découper pour mieux envoyer', b: '<p>Une photo envoyée n’est pas transmise d’un bloc : elle est découpée en milliers de petits <b>paquets</b>, chacun avec l’adresse de destination. Ils peuvent prendre des chemins différents et sont remis dans l’ordre à l’arrivée.</p><p>Les <b>routeurs</b> sont les « aiguilleurs » d’Internet : à chaque étape, ils choisissent la meilleure route pour chaque paquet.</p>' },
            { t: 'check', q: 'Qui choisit la route des paquets sur Internet ?', a: 'Les routeurs', w: ['Les écrans', 'Les claviers', 'Les imprimantes'] },
          ],
        },
        {
          id: 'r4l2', title: 'Sous les océans',
          cards: [
            { t: 'text', h: 'Internet est très physique', b: '<p>Environ <b>99 %</b> des échanges de données entre continents passent par des <b>câbles sous-marins</b> en fibre optique posés au fond des océans, pas par des satellites. Les données arrivent ensuite dans des <b>centres de données</b>, d’immenses entrepôts remplis de serveurs.</p>' },
            { t: 'fact', b: '<p>Google exploite un grand centre de données en Belgique, à <b>Saint-Ghislain</b>, dans le Hainaut.</p>' },
            { t: 'check', q: 'Par où passent la plupart des données entre continents ?', a: 'Par des câbles sous-marins', w: ['Par satellite', 'Par ondes radio FM', 'Par la poste'] },
          ],
        },
      ],
      quiz: [
        { id: 'r4q1', q: 'Comment une photo est-elle envoyée sur Internet ?', a: 'Découpée en paquets', w: ['En un seul bloc', 'Par courrier', 'Elle n’est pas envoyée'] },
        { id: 'r4q2', q: 'Qu’est-ce qu’un routeur ?', a: 'Un appareil qui oriente les paquets vers leur destination', w: ['Un logiciel de dessin', 'Un câble électrique', 'Un écran'] },
        { id: 'r4q3', q: 'Quelle part des données intercontinentales passe par les câbles sous-marins ?', a: 'Environ 99 %', w: ['Environ 10 %', 'Environ 50 %', 'Aucune'] },
        { id: 'r4q4', q: 'De quoi sont faits les câbles sous-marins modernes ?', a: 'De fibre optique', w: ['De cuivre uniquement', 'De plastique creux', 'De bois'] },
        { id: 'r4q5', q: 'Où Google a-t-il un centre de données en Belgique ?', a: 'À Saint-Ghislain', w: ['À Bruges', 'À Arlon', 'À Ostende'] },
        { id: 'r4q6', ...TF('Les paquets d’un même fichier peuvent prendre des routes différentes.', true) },
        { id: 'r4q7', q: 'Qu’est-ce qu’un centre de données ?', a: 'Un bâtiment rempli de serveurs', w: ['Un magasin d’ordinateurs', 'Une école d’informatique', 'Un satellite'] },
        { id: 'r4q8', ...TF('La plupart d’Internet passe par satellite.', false) },
      ],
    },
    {
      id: 'r5', emoji: '🔗', title: 'Le Web : URL, HTTP et HTTPS',
      summary: 'Lire une adresse web et comprendre le cadenas.',
      lessons: [
        {
          id: 'r5l1', title: 'Lire une URL',
          cards: [
            { t: 'text', h: 'Anatomie d’une adresse', b: '<p><code>https://www.rtbf.be/sport?page=2</code></p><ul><li><b>https://</b> : le protocole (la langue utilisée).</li><li><b>www.rtbf.be</b> : le nom de domaine (le site).</li><li><b>/sport</b> : la page.</li><li><b>?page=2</b> : des paramètres.</li></ul>' },
            { t: 'check', q: 'Dans « https://www.rtbf.be/sport », quel est le domaine ?', a: 'www.rtbf.be', w: ['https', '/sport', 'sport'] },
          ],
        },
        {
          id: 'r5l2', title: 'HTTP et HTTPS',
          cards: [
            { t: 'text', h: 'Le cadenas', b: '<ul><li><b>HTTP</b> : les échanges circulent en clair. N’importe qui sur le chemin peut les lire.</li><li><b>HTTPS</b> : les échanges sont <b>chiffrés</b> (le « S » veut dire sécurisé), et un <b>certificat</b> prouve l’identité du domaine. C’est le cadenas dans la barre d’adresse.</li></ul>' },
            { t: 'key', b: '<p>Le cadenas veut dire « la connexion est chiffrée », <b>pas</b> « le site est honnête ». Les sites d’arnaque ont aussi un cadenas. Vérifie toujours le <b>nom de domaine</b>.</p>' },
            { t: 'check', q: 'Que garantit le cadenas HTTPS ?', a: 'Que la connexion est chiffrée', w: ['Que le site est honnête', 'Que le site est belge', 'Que le site est gratuit'] },
          ],
        },
        {
          id: 'r5l3', title: 'Les codes du web',
          cards: [
            { t: 'text', h: 'Quand le serveur répond', b: '<p>Chaque réponse d’un serveur web a un code : <b>200</b> (tout va bien), <b>404</b> (page introuvable), <b>403</b> (accès interdit), <b>500</b> (erreur du serveur). Tu as sûrement déjà vu une page « Erreur 404 ».</p>' },
            { t: 'check', q: 'Que veut dire l’erreur 404 ?', a: 'Page introuvable', w: ['Virus détecté', 'Connexion parfaite', 'Mot de passe incorrect'] },
          ],
        },
      ],
      quiz: [
        { id: 'r5q1', q: 'Que signifie le « S » de HTTPS ?', a: 'Sécurisé', w: ['Simple', 'Serveur', 'Super'] },
        { id: 'r5q2', q: 'Quel élément prouve l’identité d’un site en HTTPS ?', a: 'Le certificat', w: ['Le logo', 'La couleur', 'Le nombre de pages'] },
        { id: 'r5q3', q: 'Un site d’arnaque peut-il avoir un cadenas HTTPS ?', a: 'Oui, c’est fréquent', w: ['Non, jamais', 'Seulement le dimanche', 'Seulement en Belgique'] },
        { id: 'r5q4', q: 'Quel code signifie « tout va bien » ?', a: '200', w: ['404', '500', '403'] },
        { id: 'r5q5', q: 'Quel code signifie une erreur du serveur ?', a: '500', w: ['200', '301', '404'] },
        { id: 'r5q6', q: 'Dans une URL, que désigne « ?page=2 » ?', a: 'Des paramètres', w: ['Le domaine', 'Le protocole', 'Le mot de passe'] },
        { id: 'r5q7', ...TF('En HTTP sans S, les échanges circulent en clair.', true) },
        { id: 'r5q8', q: 'Que faut-il toujours vérifier en plus du cadenas ?', a: 'Le nom de domaine', w: ['La couleur du site', 'L’heure', 'La taille de l’écran'] },
      ],
    },
    {
      id: 'r6', emoji: '📶', title: 'Wi-Fi, 4G/5G et fibre',
      summary: 'Les technologies de connexion, débit et latence.',
      lessons: [
        {
          id: 'r6l1', title: 'Le Wi-Fi',
          cards: [
            { t: 'text', h: 'Internet sans fil chez toi', b: '<p>Le <b>Wi-Fi</b> relie tes appareils à la box par ondes radio. Il utilise plusieurs bandes :</p><ul><li><b>2,4 GHz</b> : traverse mieux les murs, mais plus lent et encombré.</li><li><b>5 GHz</b> et <b>6 GHz</b> : beaucoup plus rapides, mais portent moins loin.</li></ul><p>Les générations récentes s’appellent <b>Wi-Fi 6</b> et <b>Wi-Fi 7</b>.</p>' },
            { t: 'check', q: 'Quelle bande Wi-Fi traverse le mieux les murs ?', a: '2,4 GHz', w: ['5 GHz', '6 GHz', 'Aucune'] },
          ],
        },
        {
          id: 'r6l2', title: 'Mobile et fibre',
          cards: [
            { t: 'text', h: 'Les autres connexions', b: '<ul><li><b>4G / 5G</b> : le réseau mobile, via les antennes des opérateurs. La 5G offre plus de débit et moins de délai.</li><li><b>Fibre optique</b> : la lumière transporte les données dans un fil de verre. C’est la connexion fixe la plus rapide et la plus stable ; elle se déploie progressivement en Belgique.</li><li><b>Câble coaxial</b> et <b>VDSL</b> (ligne téléphonique) : les technologies plus anciennes encore très utilisées.</li></ul>' },
            { t: 'check', q: 'Quelle connexion fixe est la plus rapide ?', a: 'La fibre optique', w: ['La ligne téléphonique (VDSL)', 'Le modem 56k', 'Le Bluetooth'] },
          ],
        },
        {
          id: 'r6l3', title: 'Débit et latence',
          cards: [
            { t: 'text', h: 'Deux mesures différentes', b: '<ul><li>Le <b>débit</b> : la quantité de données par seconde (Mbit/s). C’est la largeur de l’autoroute.</li><li>La <b>latence</b> (le « ping », en millisecondes) : le temps d’aller-retour. C’est le temps de trajet. Elle compte beaucoup pour les jeux en ligne et les appels vidéo.</li></ul>' },
            { t: 'check', q: 'Qu’est-ce qui compte le plus pour un jeu en ligne réactif ?', a: 'Une faible latence (ping)', w: ['Un écran plus grand', 'Un gros disque dur', 'Une imprimante'] },
          ],
        },
      ],
      quiz: [
        { id: 'r6q1', q: 'Comment le Wi-Fi transmet-il les données ?', a: 'Par ondes radio', w: ['Par câble', 'Par la lumière', 'Par le courant électrique'] },
        { id: 'r6q2', q: 'Quel est l’avantage de la bande 5 GHz ?', a: 'Elle est plus rapide', w: ['Elle traverse mieux les murs', 'Elle est plus ancienne', 'Elle consomme moins d’électricité'] },
        { id: 'r6q3', q: 'Comment la fibre transporte-t-elle les données ?', a: 'Par la lumière', w: ['Par le son', 'Par l’eau', 'Par le courant'] },
        { id: 'r6q4', q: 'Qu’est-ce que la latence ?', a: 'Le temps d’aller-retour des données', w: ['La quantité de données', 'La taille d’un fichier', 'Le prix de l’abonnement'] },
        { id: 'r6q5', q: 'En quelle unité mesure-t-on le débit ?', a: 'En Mbit/s', w: ['En millisecondes', 'En GHz', 'En watts'] },
        { id: 'r6q6', q: 'Quelles sont les générations récentes du Wi-Fi ?', a: 'Wi-Fi 6 et Wi-Fi 7', w: ['Wi-Fi 1 et 2', 'Wi-Fi Z', 'Wi-Fi 99'] },
        { id: 'r6q7', ...TF('La 5G est un réseau mobile.', true) },
        { id: 'r6q8', q: 'Le débit, c’est un peu…', a: 'La largeur de l’autoroute', w: ['La durée du trajet', 'La couleur des voitures', 'Le nombre de péages'] },
      ],
    },
    {
      id: 'r7', emoji: '📦', title: 'La box et ton réseau domestique',
      summary: 'Ce que fait vraiment ta box, et comment la régler.',
      lessons: [
        {
          id: 'r7l1', title: 'Une box, plusieurs appareils en un',
          cards: [
            { t: 'text', h: 'Ce qu’il y a dans la box', b: '<p>Ta box (Proximus, Telenet, VOO, Orange…) combine plusieurs appareils :</p><ul><li>un <b>modem</b> : il se connecte au réseau de l’opérateur ;</li><li>un <b>routeur</b> : il partage la connexion et fait le NAT ;</li><li>un point d’accès <b>Wi-Fi</b> ;</li><li>un <b>switch</b> : les prises pour câbles réseau (Ethernet) ;</li><li>un <b>pare-feu</b> : il bloque les connexions non demandées venant d’Internet.</li></ul>' },
            { t: 'check', q: 'Quel élément de la box bloque les connexions non demandées venant d’Internet ?', a: 'Le pare-feu', w: ['Le switch', 'L’écran', 'Le câble d’alimentation'] },
          ],
        },
        {
          id: 'r7l2', title: 'Les réglages importants',
          cards: [
            { t: 'text', h: 'Ce qu’il faut savoir faire', b: '<ul><li>La box distribue automatiquement les adresses privées : c’est le <b>DHCP</b>.</li><li>On accède à ses réglages via une adresse comme <code>192.168.1.1</code> ou l’app de l’opérateur.</li><li>Pense à changer le <b>mot de passe Wi-Fi</b> par défaut, et le mot de passe d’<b>administration</b> s’il est resté d’origine.</li><li>Le <b>réseau invité</b> isole les visiteurs et les objets connectés du reste de ta maison.</li></ul>' },
            { t: 'check', q: 'Qu’est-ce que le DHCP ?', a: 'Le service qui attribue automatiquement les adresses IP', w: ['Un virus', 'Un type de câble', 'Un site web'] },
          ],
        },
      ],
      quiz: [
        { id: 'r7q1', q: 'Quel élément de la box se connecte au réseau de l’opérateur ?', a: 'Le modem', w: ['Le switch', 'Le pare-feu', 'La souris'] },
        { id: 'r7q2', q: 'À quoi servent les prises Ethernet de la box ?', a: 'À brancher des appareils par câble réseau', w: ['À recharger le téléphone', 'À brancher la télévision sur le courant', 'À rien'] },
        { id: 'r7q3', q: 'Quelle adresse donne souvent accès aux réglages de la box ?', a: '192.168.1.1', w: ['www.box.com', '8.8.8.8', '0.0.0.0'] },
        { id: 'r7q4', q: 'À quoi sert le réseau invité ?', a: 'À isoler les visiteurs et objets connectés', w: ['À accélérer Internet', 'À payer moins cher', 'À cacher la box'] },
        { id: 'r7q5', q: 'Que faut-il changer sur une box neuve ?', a: 'Les mots de passe par défaut', w: ['La couleur', 'Le câble d’alimentation', 'Rien du tout'] },
        { id: 'r7q6', ...TF('La box fait souvent office de modem, routeur, Wi-Fi et pare-feu à la fois.', true) },
        { id: 'r7q7', q: 'Quel élément de la box partage la connexion entre les appareils ?', a: 'Le routeur', w: ['Le modem seul', 'L’écran', 'La prise électrique'] },
        { id: 'r7q8', ...TF('Le DHCP doit être configuré à la main pour chaque téléphone.', false, 'Il attribue les adresses automatiquement.') },
      ],
    },
    {
      id: 'r8', emoji: '🔌', title: 'Les protocoles utiles',
      summary: 'Ports, TCP et UDP, e-mail et VPN.',
      lessons: [
        {
          id: 'r8l1', title: 'Les ports',
          cards: [
            { t: 'text', h: 'Des portes numérotées', b: '<p>Une adresse IP désigne un appareil ; un <b>port</b> désigne un service sur cet appareil, comme le numéro d’appartement dans un immeuble.</p><ul><li><b>80</b> : web (HTTP).</li><li><b>443</b> : web sécurisé (HTTPS).</li><li><b>25 / 587</b> : envoi d’e-mails (SMTP).</li><li><b>993</b> : lecture d’e-mails sécurisée (IMAP).</li></ul>' },
            { t: 'check', q: 'Quel port utilise le HTTPS ?', a: '443', w: ['80', '25', '21'] },
          ],
        },
        {
          id: 'r8l2', title: 'TCP et UDP',
          cards: [
            { t: 'text', h: 'Deux façons de livrer', b: '<ul><li><b>TCP</b> : livraison avec accusé de réception. Chaque paquet est vérifié et renvoyé si perdu. Fiable : web, e-mails, fichiers.</li><li><b>UDP</b> : livraison rapide sans vérification. Un paquet perdu est perdu. Idéal pour le direct : appels vidéo, jeux, streaming en direct.</li></ul>' },
            { t: 'check', q: 'Quel protocole convient le mieux à un appel vidéo en direct ?', a: 'UDP', w: ['TCP', 'FTP', 'SMTP'] },
          ],
        },
        {
          id: 'r8l3', title: 'L’e-mail et le VPN',
          cards: [
            { t: 'text', h: 'Deux outils du quotidien', b: '<ul><li>L’<b>e-mail</b> part avec <b>SMTP</b> et se lit avec <b>IMAP</b> (synchronisé) ou POP.</li><li>Un <b>VPN</b> crée un <b>tunnel chiffré</b> entre ton appareil et un serveur VPN. Utile sur un Wi-Fi public ou pour se connecter au réseau de son entreprise. Mais il ne rend <b>pas</b> anonyme et ne protège pas contre le phishing ni les virus.</li></ul>' },
            { t: 'check', q: 'Que fait un VPN ?', a: 'Il crée un tunnel chiffré vers un serveur', w: ['Il supprime tous les virus', 'Il rend totalement anonyme', 'Il accélère toujours Internet'] },
          ],
        },
      ],
      quiz: [
        { id: 'r8q1', q: 'Quel port utilise le HTTP non sécurisé ?', a: '80', w: ['443', '993', '22'] },
        { id: 'r8q2', q: 'Que désigne un port ?', a: 'Un service sur un appareil', w: ['Un câble USB', 'Un pays', 'Un mot de passe'] },
        { id: 'r8q3', q: 'Quel protocole vérifie que chaque paquet arrive ?', a: 'TCP', w: ['UDP', 'Wi-Fi', 'DNS'] },
        { id: 'r8q4', q: 'Quel protocole sert à envoyer des e-mails ?', a: 'SMTP', w: ['IMAP', 'HTTP', 'DHCP'] },
        { id: 'r8q5', q: 'Quel protocole sert à lire ses e-mails de façon synchronisée ?', a: 'IMAP', w: ['SMTP', 'UDP', 'NAT'] },
        { id: 'r8q6', q: 'Un VPN protège-t-il contre le phishing ?', a: 'Non', w: ['Oui, totalement', 'Oui, mais seulement la nuit', 'Oui, si on paie plus'] },
        { id: 'r8q7', ...TF('UDP est idéal pour les jeux et les appels en direct.', true) },
        { id: 'r8q8', q: 'Quand un VPN est-il particulièrement utile ?', a: 'Sur un Wi-Fi public', w: ['Pour regarder la télé hors ligne', 'Pour charger son téléphone', 'Pour imprimer'] },
      ],
    },
  ],
};
