// Enrichissement du parcours Cybersécurité : schémas, exercices ludiques, outils, vidéos,
// et l'atelier « Démasque les arnaques ». Les messages d'exercice sont FICTIFS (numéros, domaines inventés).
import * as S from './svg-cyber.js';

const TF = (q, vrai, x) => ({ q, a: vrai ? 'Vrai' : 'Faux', w: [vrai ? 'Faux' : 'Vrai'], x });
const vid = (items) => ({ t: 'video', h: '🎥 Voir en vidéo', items });
const toolLien = { t: 'tool', h: '🔗 Essaie l’analyseur de lien', b: '<p>Colle n’importe quel lien suspect : l’outil te montre le vrai domaine et les signaux d’alerte, sans jamais l’ouvrir.</p>', href: '#/outil/cyber/lien', label: 'Ouvrir l’analyseur de lien' };
const toolMdp = { t: 'tool', h: '🔑 Teste et génère', b: '<p>Mesure la solidité d’un exemple de mot de passe et génère des phrases de passe faciles à retenir.</p>', href: '#/outil/cyber/mdp', label: 'Ouvrir le testeur de mot de passe' };
const toolCheck = { t: 'tool', h: '✅ Passe à l’action', b: '<p>Coche, une par une, les 15 protections essentielles. Chacune te rapporte des XP.</p>', href: '#/outil/cyber/check', label: 'Ouvrir ma check-list' };

// ------------------------------------------------------------------ Les faux messages (exercices)
const SPOT_SMS = { t: 'spot', kind: 'sms', from: '+32 470 00 00 00', h: 'Touche les 4 indices suspects', parts: [
  ['bpost : votre colis n°BE8829 est bloqué ', false],
  ['faute de frais de douane impayés (1,99 €). ', 'Un tout petit montant pour te faire baisser la garde : le vrai but est de voler ta carte.'],
  ['Réglez-les ', false],
  ['avant 23h59 aujourd’hui ', 'L’urgence : on veut t’empêcher de réfléchir.'],
  ['sinon il sera renvoyé à l’expéditeur : ', 'La menace de perdre ton colis.'],
  ['https://bpost-livraison-be.top/suivi', 'Faux domaine : le vrai site est bpost.be. Ici, c’est « bpost-livraison-be.top ».'],
], x: 'Note aussi l’expéditeur : un numéro de portable inconnu, pas « bpost ». Transfère une capture à suspect@safeonweb.be et supprime.' };

const SPOT_MAIL = { t: 'spot', kind: 'email', subject: 'Action requise : votre accès sera suspendu', h: 'Touche les 5 indices suspects', parts: [
  ['De : service@belfius-securite-clients.com<br>', 'L’adresse ne se termine pas par @belfius.be : faux expéditeur.'],
  ['Cher client,<br><br>', 'Salutation impersonnelle : ta vraie banque connaît ton nom.'],
  ['Suite à une activité inhabituelle sur votre compte, ', false],
  ['votre accès sera suspendu dans les 24 heures ', 'Urgence et menace.'],
  ['si vous ne confirmez pas votre identité.<br><br>', false],
  ['👉 Cliquez ici pour confirmer<br><br>', 'Un bouton qui mène vers un faux site de connexion.'],
  ['Munissez-vous de votre lecteur de carte et de votre code PIN.', 'Aucune banque ne demande ton code PIN ni les codes de ton lecteur par e-mail.'],
  ['<br><br>Cordialement,<br>Le service sécurité', false],
], x: 'En cas de doute, ne clique pas : ouvre toi-même l’application de ta banque. Transfère l’e-mail à suspect@safeonweb.be.' };

const SPOT_WA = { t: 'spot', kind: 'whatsapp', from: '+32 468 00 00 00 (inconnu)', h: 'Touche les 4 indices suspects', parts: [
  ['Coucou maman, c’est moi ! ', 'Pas de prénom : ce message est envoyé en masse à des milliers de parents.'],
  ['J’ai cassé mon téléphone, c’est mon nouveau numéro 😥 ', 'Le « nouveau numéro » : le cœur de l’arnaque « Coucou papa / maman ».'],
  ['Tu peux m’aider ? ', false],
  ['Je dois payer une facture urgente aujourd’hui ', 'Urgence + argent.'],
  ['et mon appli bancaire ne marche pas sur ce téléphone. ', false],
  ['Tu peux faire le virement pour moi ? Je te rembourse demain ❤️ ', false],
  ['Ne m’appelle pas, le micro est cassé.', 'Il t’empêche de vérifier en appelant : le signal le plus important.'],
], x: 'Le réflexe : appeler ton enfant sur son ANCIEN numéro, ou lui poser une question que seul lui connaît.' };

const SPOT_WEB = { t: 'spot', kind: 'email', subject: '⚠️ Alerte de sécurité Windows (fenêtre du navigateur)', h: 'Touche les 4 indices suspects', parts: [
  ['VOTRE ORDINATEUR EST INFECTÉ ! 3 virus détectés. ', 'Un site web ne peut pas analyser ton ordinateur : c’est une simple page.'],
  ['Ne fermez pas cette page ', 'Il veut t’empêcher de faire la seule bonne chose : fermer l’onglet.'],
  ['et n’éteignez pas votre ordinateur. ', false],
  ['Appelez immédiatement le support Microsoft au 0800 00 000 ', 'Microsoft n’affiche jamais de numéro à appeler : c’est un faux support.'],
  ['pour éviter la perte de toutes vos données.', 'La peur de tout perdre.'],
], x: 'Ferme l’onglet ou le navigateur (au besoin via le gestionnaire des tâches). N’appelle jamais, ne laisse jamais quelqu’un prendre le contrôle de ton PC à distance.' };

const SPOT_MARKET = { t: 'spot', kind: 'whatsapp', from: 'Acheteur intéressé (Marketplace)', h: 'Touche les 4 indices suspects', parts: [
  ['Bonjour, votre annonce m’intéresse. ', false],
  ['Je paie le prix demandé sans venir voir l’objet ', 'Trop beau : ni négociation, ni visite. Il n’achète pas, il pêche.'],
  ['et j’envoie un coursier pour le chercher. ', false],
  ['Pour recevoir le paiement, cliquez sur ce lien sécurisé ', 'Pour RECEVOIR de l’argent, aucun lien n’est nécessaire : il te suffit de donner ton IBAN.'],
  ['et entrez les données de votre carte bancaire ', 'Recevoir de l’argent n’exige jamais les données de ta carte.'],
  ['avec le code reçu par SMS.', 'Ce code sert en réalité à valider un PAIEMENT depuis ta carte.'],
], x: 'Vends en main propre, ou donne uniquement ton IBAN. Ne saisis jamais ta carte ni un code pour « recevoir » de l’argent.' };

const SPOT_ITSME = { t: 'spot', kind: 'sms', from: '+32 499 00 00 00', h: 'Touche les 3 indices suspects', parts: [
  ['itsme : votre compte expire aujourd’hui. ', 'Urgence inventée : itsme n’« expire » pas par SMS.'],
  ['Pour éviter le blocage, ', false],
  ['confirmez votre identité ici : https://itsme-renouvellement.info ', 'Faux domaine : le site officiel est itsme-id.com.'],
  ['puis validez la demande dans l’application.', 'Valider dans l’app une demande que tu n’as pas lancée = donner les clés de ton identité ou ton argent.'],
], x: 'Règle d’or : ne confirme jamais dans itsme ou l’app bancaire une opération que tu n’as pas lancée toi-même.' };

// ------------------------------------------------------------------ Le nouveau module : l'atelier
export const ATELIER = {
  id: 'c18', emoji: '🕵️', title: 'Atelier : démasque les arnaques',
  summary: 'Six faux messages réalistes (SMS, e-mail, WhatsApp, fenêtre web) : trouve chaque indice comme un enquêteur.',
  lessons: [
    { id: 'c18l1', title: 'Le faux SMS de colis', cards: [
      { t: 'text', h: 'Ta mission', b: '<p>Voici un message comme on en reçoit des millions en Belgique. <b>Touche chaque passage suspect.</b> Si tu touches un passage normal, ça compte comme une erreur. Après 3 erreurs, tu peux afficher les réponses.</p>' },
      SPOT_SMS,
      { t: 'key', b: '<p>Les 4 ingrédients presque toujours présents : <b>un prétexte crédible</b>, <b>un petit montant ou une menace</b>, <b>de l’urgence</b>, <b>un lien vers un faux domaine</b>.</p>' },
    ] },
    { id: 'c18l2', title: 'Le faux e-mail de la banque', cards: [SPOT_MAIL, { t: 'svg', h: 'Rappel : le vrai domaine', svg: S.urlPiege, cap: 'Le vrai domaine se trouve juste avant la première barre oblique.' }] },
    { id: 'c18l3', title: 'L’arnaque « Coucou maman »', cards: [SPOT_WA, { t: 'fact', b: '<p>Cette arnaque a coûté des millions d’euros aux familles belges. Elle marche parce qu’elle joue sur l’amour et l’urgence, pas sur la technique.</p>' }] },
    { id: 'c18l4', title: 'Faux support et faux acheteur', cards: [SPOT_WEB, SPOT_MARKET] },
    { id: 'c18l5', title: 'Le faux SMS itsme', cards: [SPOT_ITSME, toolLien, vid([['Les arnaques du moment (Safeonweb)', 'safeonweb arnaques phishing belgique'], ['Arnaque « Coucou maman » sur WhatsApp', 'arnaque whatsapp coucou maman nouveau numéro']])] },
  ],
  quiz: [
    { id: 'c18q1', q: 'Un SMS réclame 1,99 € de frais pour un colis. C’est surtout…', a: 'Un moyen de voler les données de ta carte', w: ['Une vraie taxe de douane', 'Un cadeau', 'Une erreur sans danger'] },
    { id: 'c18q2', q: 'Le vrai domaine de « bpost-livraison-be.top » est…', a: 'bpost-livraison-be.top', w: ['bpost.be', 'livraison.be', 'bpost'] },
    { id: 'c18q3', q: 'Un e-mail de ta « banque » commence par « Cher client ». C’est…', a: 'Un signal suspect : ta banque connaît ton nom', w: ['Une preuve que c’est vrai', 'Obligatoire', 'Sans importance'] },
    { id: 'c18q4', q: 'Quel est le signal le plus important de l’arnaque « Coucou maman » ?', a: '« Ne m’appelle pas » : il empêche la vérification', w: ['Les émojis', 'Le mot « maman »', 'La longueur du message'] },
    { id: 'c18q5', q: 'Que faire face à une page « Votre PC est infecté, appelez Microsoft » ?', a: 'Fermer l’onglet, sans appeler', w: ['Appeler vite', 'Payer le technicien', 'Éteindre la box'] },
    { id: 'c18q6', q: 'Pour recevoir le paiement d’une vente en ligne, tu dois donner…', a: 'Ton IBAN uniquement', w: ['Les données de ta carte', 'Le code reçu par SMS', 'Ton code PIN'] },
    { id: 'c18q7', q: 'Quel est le site officiel d’itsme ?', a: 'itsme-id.com', w: ['itsme-renouvellement.info', 'itsme-belgique.top', 'itsme.secure-login.net'] },
    { id: 'c18q8', ...TF('Il faut valider dans itsme uniquement les opérations qu’on a lancées soi-même.', true) },
  ],
};

// ------------------------------------------------------------------ Enrichissements des modules existants
// pre : cartes ajoutées au début de la leçon · post : cartes ajoutées à la fin
export const ENRICH = {
  c1l1: { pre: [{ t: 'svg', h: 'Le triangle de la sécurité', svg: S.triade, cap: 'Toute attaque vise au moins un de ces trois coins.' }],
    post: [{ t: 'match', q: 'Relie chaque attaque au coin visé', pairs: [['Quelqu’un lit tes messages', 'Confidentialité'], ['Un IBAN modifié sur une facture', 'Intégrité'], ['Tes fichiers bloqués par un virus', 'Disponibilité']] }] },
  c1l3: { post: [{ t: 'svg', h: 'La chaîne d’une attaque', svg: S.chaineAttaque, cap: 'Chaque bon réflexe casse un maillon.' }, vid([['La cybersécurité expliquée simplement', 'cybersécurité expliquée simplement pour débutant'], ['Safeonweb : conseils de base', 'safeonweb conseils cybersécurité']])] },
  c2l1: { post: [{ t: 'match', q: 'Relie chaque malware à son comportement', pairs: [['Virus', 'S’accroche à un fichier'], ['Ver', 'Se propage seul par le réseau'], ['Cheval de Troie', 'Se déguise en programme utile'], ['Rançongiciel', 'Chiffre tes fichiers contre rançon']] }] },
  c2l2: { post: [{ t: 'order', q: 'Remets la course faille / correctif dans l’ordre', items: ['Une faille existe dans un logiciel', 'Un chercheur ou un pirate la découvre', 'L’éditeur publie un correctif', 'Les pirates attaquent ceux qui n’ont pas mis à jour', 'Tu installes la mise à jour : tu es protégé'] }] },
  c2l3: { post: [vid([['Virus, ver, cheval de Troie : les différences', 'différence virus ver cheval de troie ransomware explication'], ['WannaCry : l’histoire de la cyberattaque de 2017', 'wannacry 2017 cyberattaque explication']])] },
  c3l3: { post: [{ t: 'order', q: 'Remets le réflexe anti-arnaque dans l’ordre', items: ['Je m’arrête, même si c’est « urgent »', 'Je regarde ce qu’on me demande vraiment', 'Je vérifie par un autre canal (numéro officiel)', 'Je signale à suspect@safeonweb.be', 'Je supprime le message'] }, vid([['Arnaque au faux conseiller bancaire', 'arnaque faux conseiller bancaire belgique itsme'], ['Ingénierie sociale : comment on nous manipule', 'ingénierie sociale manipulation explication cybersécurité']])] },
  c4l1: { pre: [{ t: 'svg', h: 'Trouver le vrai domaine', svg: S.urlPiege, cap: 'L’escroc choisit librement tout ce qui est avant le vrai domaine.' }] },
  c4l3: { post: [toolLien, vid([['Reconnaître un e-mail de phishing', 'reconnaître email phishing exemples'], ['Smishing : les faux SMS', 'smishing faux sms colis arnaque']])] },
  c5l1: { pre: [{ t: 'svg', h: 'La longueur gagne toujours', svg: S.tempsCassage, cap: 'Ordres de grandeur pour un pirate équipé.' }] },
  c5l3: { post: [toolMdp, { t: 'match', q: 'Relie chaque pratique à son verdict', pairs: [['Même mot de passe partout', '❌ Une fuite ouvre tout'], ['Phrase de 5 mots au hasard', '✅ Solide et mémorisable'], ['Prénom + année de naissance', '❌ Deviné en secondes'], ['Gestionnaire de mots de passe', '✅ Unique pour chaque site']] }, vid([['Créer un mot de passe solide', 'créer mot de passe solide phrase de passe'], ['Bitwarden : prise en main', 'bitwarden tutoriel français débutant']])] },
  c6l1: { post: [{ t: 'svg', h: 'Pourquoi la 2FA bloque le pirate', svg: S.deuxFA, cap: 'Le mot de passe seul ne suffit plus.' }] },
  c6l3: { post: [{ t: 'order', q: 'Active la 2FA sur ton e-mail : remets les étapes dans l’ordre', items: ['Ouvrir les paramètres de sécurité du compte', 'Choisir « validation en deux étapes »', 'Scanner le QR code avec une application d’authentification', 'Entrer le code affiché pour confirmer', 'Ranger les codes de secours en lieu sûr'] }, vid([['Activer la double authentification', 'activer double authentification google gmail tutoriel'], ['Les passkeys expliquées', 'passkey clé d accès expliqué simplement']])] },
  c7l3: { post: [vid([['Pourquoi les mises à jour sont vitales', 'pourquoi faire les mises à jour sécurité'], ['Microsoft Defender : suffisant ?', 'microsoft defender suffisant antivirus windows']])] },
  c8l3: { post: [toolCheck, vid([['Sécuriser son iPhone', 'sécuriser son iphone réglages confidentialité'], ['Sécuriser son téléphone Android', 'sécuriser téléphone android réglages']])] },
  c9l2: { post: [{ t: 'match', q: 'Relie chaque fichier à son niveau de risque', pairs: [['facture.pdf.exe', '❌ Programme déguisé'], ['photo.jpg d’un proche attendu', '✅ Faible risque'], ['document.docm « activez les macros »', '❌ Piège classique'], ['archive.zip d’un inconnu', '⚠️ Très suspect']] }, vid([['Chiffrer son disque avec BitLocker', 'activer bitlocker chiffrement windows'], ['Clé USB piégée : le danger', 'clé usb piégée danger démonstration']])] },
  c10l2: { pre: [{ t: 'svg', h: 'La règle 3-2-1 en image', svg: S.sauvegarde321, cap: 'Une copie hors ligne survit à tout rançongiciel.' }] },
  c10l3: { post: [{ t: 'order', q: 'Ta routine de sauvegarde : remets dans l’ordre', items: ['Brancher le disque externe', 'Lancer la sauvegarde', 'Vérifier qu’elle est terminée', 'Débrancher le disque', 'Une fois par trimestre : tester une restauration'] }, vid([['La règle de sauvegarde 3-2-1', 'règle sauvegarde 3-2-1 expliquée'], ['Rançongiciel : comment ça marche', 'ransomware rançongiciel fonctionnement explication']])] },
  c11l2: { post: [{ t: 'match', q: 'Relie chaque droit RGPD à son effet', pairs: [['Accès', 'Savoir ce qu’on sait sur toi'], ['Rectification', 'Corriger une donnée fausse'], ['Effacement', 'Faire supprimer tes données'], ['Opposition', 'Refuser le marketing']] }] },
  c11l3: { post: [vid([['RGPD : vos droits expliqués', 'RGPD droits des personnes expliqué simplement'], ['Régler la confidentialité de ses réseaux sociaux', 'paramètres confidentialité instagram facebook tutoriel']])] },
  c12l1: { pre: [{ t: 'svg', h: 'Le cadenas mathématique', svg: S.cles, cap: 'C’est ce principe qui protège tes connexions HTTPS et tes messages.' }] },
  c12l2: { post: [vid([['Le chiffrement expliqué simplement', 'chiffrement symétrique asymétrique expliqué simplement'], ['Chiffrement de bout en bout : WhatsApp et Signal', 'chiffrement de bout en bout whatsapp signal expliqué']])] },
  c13l1: { pre: [{ t: 'svg', h: 'Une maison bien cloisonnée', svg: S.reseauMaison, cap: 'Les objets connectés, souvent peu sécurisés, restent à l’écart de tes données.' }] },
  c13l2: { pre: [{ t: 'svg', h: 'Le piège du faux point d’accès', svg: S.wifiPiege, cap: 'L’attaque de « l’homme du milieu ».' }] },
  c13l3: { post: [vid([['Sécuriser sa box Internet', 'sécuriser sa box internet wifi wpa3 réglages'], ['VPN : à quoi ça sert vraiment', 'vpn à quoi ça sert vraiment explication']])] },
  c14l1: { post: [toolLien] },
  c14l3: { post: [vid([['Repérer un faux site', 'repérer faux site internet arnaque'], ['Fausse alerte virus dans le navigateur', 'fausse alerte virus navigateur arnaque support technique']])] },
  c15l3: { post: [{ t: 'order', q: 'Fraude à la carte : remets les réflexes dans l’ordre', items: ['Appeler Card Stop au 078 170 170', 'Appeler sa banque', 'Porter plainte à la police', 'Signaler sur safeonweb.be', 'Changer les mots de passe concernés'] }, vid([['Arnaques sur Marketplace et 2ememain', 'arnaque marketplace vendeur lien paiement'], ['Paiement 3D Secure expliqué', '3d secure paiement en ligne explication']])] },
  c16l1: { post: [{ t: 'order', q: 'Compte piraté : remets les étapes dans l’ordre', items: ['Changer le mot de passe depuis un appareil sain', 'Déconnecter toutes les sessions', 'Activer la double authentification', 'Vérifier e-mail et téléphone de récupération', 'Prévenir ses contacts'] }] },
  c16l3: { post: [vid([['Compte piraté : que faire ?', 'compte piraté que faire étapes'], ['Signaler une arnaque en Belgique', 'signaler arnaque belgique safeonweb police']])] },
  c17l3: { post: [toolCheck, vid([['Les métiers de la cybersécurité', 'métiers cybersécurité présentation'], ['Débuter les CTF (Capture The Flag)', 'débuter CTF capture the flag cybersécurité']])] },
};

// Applique les enrichissements et insère l'atelier après le module sur le phishing.
export function enrich(subject) {
  const modules = subject.modules.map((m) => ({
    ...m,
    lessons: m.lessons.map((l) => {
      const e = ENRICH[l.id];
      return e ? { ...l, cards: [...(e.pre || []), ...l.cards, ...(e.post || [])] } : l;
    }),
  }));
  const at = modules.findIndex((m) => m.id === 'c4');
  modules.splice(at + 1, 0, ATELIER);
  const parts = subject.parts.map((p) => (p.id === 'p1' ? { ...p, modules: ['c1', 'c2', 'c3', 'c4', 'c18'] } : p));
  return { ...subject, modules, parts };
}
