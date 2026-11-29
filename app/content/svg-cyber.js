// Schémas de cybersécurité (SVG originaux). Couleurs via les classes de .schema-fig (styles.css).
const T = (x, y, t, cls = 'lbl', a = 'start') => `<text x="${x}" y="${y}" class="${cls}" text-anchor="${a}">${t}</text>`;
const svg = (w, h, body, label) => `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
const box = (x, y, w, h, title, sub, cls = 'part') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" class="${cls}"/>${T(x + w / 2, y + h / 2 + (sub ? -2 : 4), title, 'lbl', 'middle')}${sub ? T(x + w / 2, y + h / 2 + 12, sub, 'lbl-s', 'middle') : ''}`;
const arrow = (x1, y1, x2, y2, cls = 'flow') => `<path d="M${x1} ${y1} L${x2} ${y2}" class="${cls}"/><circle cx="${x2}" cy="${y2}" r="3" class="${cls === 'flow' ? 'acc' : 'acc2'}"/>`;

// 1. Le triangle de la sécurité
export const triade = svg(340, 230, `
  <polygon points="170,28 300,200 40,200" style="fill:none;stroke:var(--accent);stroke-width:3"/>
  <circle cx="170" cy="28" r="20" class="acc"/>${T(170, 33, '🔒', 'lbl', 'middle')}
  <circle cx="300" cy="200" r="20" class="acc"/>${T(300, 205, '✍️', 'lbl', 'middle')}
  <circle cx="40" cy="200" r="20" class="acc"/>${T(40, 205, '⚡', 'lbl', 'middle')}
  ${T(200, 32, 'Confidentialité', 'lbl-a')}${T(200, 46, 'seuls les bons lisent', 'lbl-s')}
  ${T(332, 228, 'rien n’est modifié en cachette', 'lbl-s', 'end')}${T(270, 168, 'Intégrité', 'lbl-a', 'end')}
  ${T(70, 168, 'Disponibilité', 'lbl-a')}${T(10, 228, 'accessible quand il le faut', 'lbl-s')}
  ${T(170, 140, 'Tes données', 'lbl', 'middle')}
`, 'Confidentialité, intégrité, disponibilité');

// 2. La chaîne d'une attaque (rançongiciel typique)
const step = (i, icon, t1, t2, def) => {
  const x = 6 + i * 56;
  return `<rect x="${x}" y="40" width="50" height="60" rx="8" class="part"/>${T(x + 25, 66, icon, 'lbl', 'middle')}
  ${T(x + 25, 84, t1, 'lbl-s', 'middle')}${T(x + 25, 95, t2, 'lbl-s', 'middle')}
  ${i < 5 ? `<path d="M${x + 50} 70 H${x + 56}" class="flow"/>` : ''}
  <rect x="${x}" y="116" width="50" height="40" rx="8" class="acc" opacity=".25"/>${T(x + 25, 132, '🛡️', 'lbl', 'middle')}${T(x + 25, 149, def, 'lbl-s', 'middle')}`;
};
export const chaineAttaque = svg(344, 200, `
  ${T(172, 22, 'Les étapes d’une attaque… et la parade à chaque étape', 'lbl-a', 'middle')}
  ${step(0, '🔎', 'Repérage', 'des cibles', 'Discrétion')}
  ${step(1, '🎣', 'Hameçon', '(mail, SMS)', 'Vigilance')}
  ${step(2, '🔑', 'Vol de mot', 'de passe', '2FA')}
  ${step(3, '🧬', 'Logiciel', 'installé', 'Mises à jour')}
  ${step(4, '🔐', 'Fichiers', 'chiffrés', 'Antivirus')}
  ${step(5, '💰', 'Rançon', 'exigée', 'Sauvegarde')}
  ${T(172, 186, 'Il suffit de casser UN maillon pour stopper l’attaque', 'lbl', 'middle')}
`, 'La chaîne d’une attaque et ses parades');

// 3. Le temps pour casser un mot de passe (ordres de grandeur)
const bar = (y, label, w, time, cls) => `${T(8, y + 12, label, 'lbl-s')}<rect x="150" y="${y}" width="${w}" height="16" rx="4" class="${cls}"/>${T(156 + w, y + 12, time, 'lbl')}`;
export const tempsCassage = svg(360, 210, `
  ${T(180, 18, 'Temps pour deviner par force brute (ordre de grandeur)', 'lbl-a', 'middle')}
  ${bar(34, '123456 / azerty', 4, 'instantané', 'hot')}
  ${bar(62, 'Prénom + année', 10, 'quelques secondes', 'hot')}
  ${bar(90, '8 caractères mixtes', 40, 'heures à jours', 'acc2')}
  ${bar(118, '12 caractères mixtes', 90, 'des siècles', 'acc')}
  ${bar(146, 'Phrase de 5 mots', 112, 'hors de portée', 'acc')}
  ${T(180, 190, 'Chaque caractère en plus multiplie le travail du pirate', 'lbl-s', 'middle')}
  ${T(180, 204, 'Mais un mot de passe déjà fuité se trouve en 1 s, même long', 'lbl-s', 'middle')}
`, 'Temps nécessaire pour casser un mot de passe');

// 4. La double authentification
export const deuxFA = svg(360, 220, `
  ${box(10, 30, 80, 50, 'Toi', 'mot de passe')}
  ${box(140, 30, 80, 50, 'Service', '(banque, Gmail)')}
  ${box(270, 30, 80, 50, '✅ Accès', '', 'acc')}
  ${arrow(90, 55, 138, 55)}${arrow(220, 55, 268, 55)}
  ${box(140, 100, 80, 40, '📱 Code', 'sur ton téléphone')}
  <path d="M180 80 V100" class="flow"/>
  ${box(10, 160, 104, 44, '🦹 Pirate', 'mot de passe volé', 'part')}
  <path d="M114 182 H160" class="flow2"/>
  ${T(178, 186, '⛔', 'lbl', 'middle')}
  ${T(200, 178, 'Pas de téléphone,', 'lbl')}${T(200, 192, 'pas de code : bloqué', 'lbl')}
`, 'La double authentification bloque le pirate');

// 5. Clé publique et clé privée
export const cles = svg(360, 220, `
  ${T(180, 18, 'Le chiffrement asymétrique, comme un cadenas ouvert', 'lbl-a', 'middle')}
  ${box(10, 40, 90, 54, 'Alice', 'veut écrire à Bob')}
  <rect x="135" y="48" width="90" height="40" rx="8" class="part"/>${T(180, 66, '📦 + 🔓', 'lbl', 'middle')}${T(180, 82, 'cadenas de Bob', 'lbl-s', 'middle')}
  ${arrow(100, 67, 133, 67)}
  ${box(260, 40, 90, 54, 'Bob', '🗝️ clé privée')}
  ${arrow(225, 67, 258, 67)}
  ${T(180, 118, 'Bob distribue des cadenas ouverts (clé publique) à tout le monde.', 'lbl-s', 'middle')}
  ${T(180, 134, 'Alice ferme la boîte avec : seul Bob, avec sa clé privée, peut l’ouvrir.', 'lbl-s', 'middle')}
  ${box(110, 152, 140, 48, '🦹 Espion', 'voit la boîte, pas le contenu', 'part')}
`, 'Clé publique et clé privée');

// 6. Le piège du Wi-Fi public (homme du milieu)
export const wifiPiege = svg(360, 220, `
  ${box(10, 80, 70, 54, '📱 Toi', '')}
  ${box(145, 20, 80, 50, '🦹 Faux Wi-Fi', '« Gare_Free »', 'part')}
  ${box(280, 80, 70, 54, '🌐 Site', '')}
  <path d="M80 100 Q110 50 145 45" class="flow2"/><path d="M225 45 Q260 50 280 100" class="flow2"/>
  ${T(180, 90, 'Sans HTTPS : l’espion lit tout', 'lbl', 'middle')}
  <path d="M80 120 H280" style="stroke:var(--accent);stroke-width:12;opacity:.25;stroke-linecap:round"/>
  <path d="M80 120 H280" class="flow"/>
  ${T(180, 150, '🔒 Avec HTTPS (ou VPN) : un tunnel chiffré', 'lbl-a', 'middle')}
  ${T(180, 166, 'l’espion ne voit qu’un flux illisible', 'lbl-s', 'middle')}
  ${T(180, 200, 'Banque et achats : préfère la 4G/5G de ton téléphone', 'lbl', 'middle')}
`, 'Le piège du Wi-Fi public et la protection HTTPS');

// 7. Le réseau de la maison bien organisé
export const reseauMaison = svg(360, 230, `
  ${T(180, 16, '🌐 Internet', 'lbl', 'middle')}
  <path d="M180 22 V40" class="flow"/>
  <rect x="120" y="40" width="120" height="44" rx="10" class="acc" opacity=".85"/>${T(180, 60, '📦 Box + pare-feu', 'lbl', 'middle')}${T(180, 74, 'mots de passe changés', 'lbl-s', 'middle')}
  <path d="M150 84 L80 116" class="flow"/><path d="M210 84 L280 116" class="flow2"/>
  <rect x="10" y="116" width="150" height="100" rx="12" class="part"/>${T(85, 134, 'Réseau principal (WPA3)', 'lbl-a', 'middle')}
  ${T(85, 158, '💻 PC   📱 Téléphones', 'lbl', 'middle')}${T(85, 180, '🖨️ Imprimante', 'lbl', 'middle')}${T(85, 204, 'tes données importantes', 'lbl-s', 'middle')}
  <rect x="200" y="116" width="150" height="100" rx="12" class="part"/>${T(275, 134, 'Réseau invité', 'lbl-a', 'middle')}
  ${T(275, 158, '📺 TV   📷 Caméra', 'lbl', 'middle')}${T(275, 180, '💡 Ampoules   🧑 Visiteurs', 'lbl', 'middle')}${T(275, 204, 'isolés du réseau principal', 'lbl-s', 'middle')}
`, 'Réseau principal et réseau invité');

// 8. La règle 3-2-1
export const sauvegarde321 = svg(360, 200, `
  ${T(180, 18, '3 copies · 2 supports · 1 hors de chez toi ou hors ligne', 'lbl-a', 'middle')}
  ${box(20, 50, 90, 70, '💻 Original', 'sur ton PC')}
  ${box(135, 50, 90, 70, '💽 Copie 1', 'disque externe')}
  ${box(250, 50, 90, 70, '☁️ Copie 2', 'cloud / ailleurs')}
  ${T(180, 140, '🔌 Disque débranché après chaque sauvegarde', 'lbl-s', 'middle')}
  ${T(295, 156, '🏠 copie hors de la maison', 'lbl-s', 'middle')}
  ${T(180, 172, 'Un rançongiciel ne peut pas chiffrer ce qui n’est pas branché', 'lbl-s', 'middle')}
`, 'La règle de sauvegarde 3-2-1');

// 9. Anatomie d'une adresse piégée
export const urlPiege = svg(360, 190, `
  ${T(180, 20, 'Où est le vrai site ? Juste avant la première « / »', 'lbl-a', 'middle')}
  <text x="12" y="62" style="font:600 13px ui-monospace,Consolas,monospace;fill:var(--muted)">https://<tspan style="fill:var(--text)">belfius.be.</tspan><tspan style="fill:var(--accent2);font-weight:800">securite-client.com</tspan>/login</text>
  <path d="M84 70 V82 H150 V70" class="ln"/>${T(117, 96, 'sous-domaines :', 'lbl-s', 'middle')}${T(117, 108, 'décor, choisi par l’escroc', 'lbl-s', 'middle')}
  <path d="M156 70 V82 H300 V70" style="stroke:var(--accent2);fill:none"/>${T(228, 96, 'VRAI domaine', 'lbl-a', 'middle')}${T(228, 108, '= le propriétaire du site', 'lbl-s', 'middle')}
  ${T(12, 140, '✅ https://www.belfius.be/particuliers', 'lbl')}
  ${T(12, 158, '❌ https://belfius-be.com/   ❌ https://be1fius.be/', 'lbl')}
  ${T(12, 176, '❌ https://login.belfius.be.verif-id.net/', 'lbl')}
`, 'Repérer le vrai domaine dans une adresse');
