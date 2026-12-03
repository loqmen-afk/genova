// Schémas du parcours Cyber défense (SVG originaux).
const T = (x, y, t, cls = 'lbl', a = 'start') => `<text x="${x}" y="${y}" class="${cls}" text-anchor="${a}">${t}</text>`;
const svg = (w, h, body, label) => `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
const box = (x, y, w, h, title, sub, cls = 'part') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" class="${cls}"/>${T(x + w / 2, y + h / 2 + (sub ? -2 : 4), title, 'lbl', 'middle')}${sub ? T(x + w / 2, y + h / 2 + 12, sub, 'lbl-s', 'middle') : ''}`;

// 1. Architecture d'un site web
export const archiWeb = svg(360, 230, `
  ${box(6, 90, 64, 50, '🧑 Visiteur', 'navigateur')}
  <path d="M70 115 H88" class="flow"/>
  ${box(88, 90, 64, 50, '🛡️ WAF', 'CDN / filtre')}
  <path d="M152 115 H170" class="flow"/>
  ${box(170, 90, 64, 50, '🌐 Serveur', 'web (Nginx)')}
  <path d="M234 115 H252" class="flow"/>
  ${box(252, 90, 50, 50, '⚙️ App', 'code')}
  <path d="M302 115 H316" class="flow"/>
  <ellipse cx="335" cy="100" rx="18" ry="7" class="acc2" opacity=".8"/><rect x="317" y="100" width="36" height="34" class="acc2" opacity=".5"/><ellipse cx="335" cy="134" rx="18" ry="7" class="acc2" opacity=".8"/>
  ${T(335, 156, 'Base de', 'lbl-s', 'middle')}${T(335, 167, 'données', 'lbl-s', 'middle')}
  ${T(180, 30, 'Le chemin d’une requête : chaque étape est une ligne de défense', 'lbl-a', 'middle')}
  ${T(38, 170, 'HTTPS', 'lbl-s', 'middle')}${T(120, 170, 'bloque le', 'lbl-s', 'middle')}${T(120, 181, 'trafic hostile', 'lbl-s', 'middle')}
  ${T(202, 170, 'en-têtes,', 'lbl-s', 'middle')}${T(202, 181, 'mises à jour', 'lbl-s', 'middle')}${T(277, 170, 'validation', 'lbl-s', 'middle')}${T(277, 181, 'des entrées', 'lbl-s', 'middle')}
  ${T(180, 214, '📄 Chaque étape écrit des journaux (logs) : ce sont tes yeux', 'lbl', 'middle')}
`, 'Architecture d’un site web et ses défenses');

// 2. La défense en profondeur (couches)
export const profondeur = svg(340, 240, `
  ${[['Humains : formation, MFA', 112, 'var(--accent)'], ['Réseau : pare-feu, WAF', 92, 'var(--accent2)'], ['Serveur : mises à jour, SSH par clé', 72, '#a78bfa'], ['Application : validation, requêtes préparées', 52, '#f5c542'], ['Données : chiffrement, sauvegardes', 32, '#4ade80']]
    .map(([t, r, c], k) => `<circle cx="120" cy="120" r="${r}" style="fill:${c};opacity:.16;stroke:${c};stroke-width:2"/>${T(250, 34 + k * 40, t, 'lbl')}<line x1="${120 + r * 0.7}" y1="${120 - r * 0.7}" x2="246" y2="${30 + k * 40}" style="stroke:${c};opacity:.7"/>`).join('')}
  ${T(120, 124, '💎', 'lbl', 'middle')}
  ${T(120, 232, 'Si une couche cède, la suivante tient', 'lbl-a', 'middle')}
`, 'La défense en profondeur');

// 3. L'injection SQL
export const injectionSQL = svg(360, 230, `
  ${T(180, 18, 'Pourquoi l’injection fonctionne… et comment la bloquer', 'lbl-a', 'middle')}
  ${box(10, 32, 150, 40, 'Champ « Recherche »', 'ce que tape le visiteur')}
  <text x="12" y="98" style="font:11px ui-monospace,Consolas,monospace;fill:var(--muted)">Requête collée à la main (❌ vulnérable) :</text>
  <text x="12" y="116" style="font:11px ui-monospace,Consolas,monospace;fill:var(--text)">SELECT * FROM produits WHERE nom = '<tspan style="fill:var(--accent);font-weight:700">x' OR '1'='1</tspan>'</text>
  ${T(12, 134, '→ le texte du visiteur devient du CODE : la condition est toujours vraie', 'lbl-s')}
  <text x="12" y="164" style="font:11px ui-monospace,Consolas,monospace;fill:var(--muted)">Requête préparée (✅ sûre) :</text>
  <text x="12" y="182" style="font:11px ui-monospace,Consolas,monospace;fill:var(--text)">SELECT * FROM produits WHERE nom = <tspan style="fill:var(--accent2);font-weight:700">?</tspan></text>
  ${T(12, 200, '→ valeur envoyée à part : une simple donnée, jamais du code', 'lbl-s')}
  ${T(12, 220, 'En plus : compte de base de données aux droits minimaux, WAF, journaux', 'lbl-s')}
`, 'Injection SQL et requêtes préparées');

// 4. Le cycle de réponse aux incidents
const node = (cx, cy, n, t1, t2) => `<circle cx="${cx}" cy="${cy}" r="30" class="part"/>${T(cx, cy - 2, n, 'lbl-a', 'middle')}${T(cx, cy + 46, t1, 'lbl', 'middle')}${T(cx, cy + 58, t2, 'lbl-s', 'middle')}`;
export const cycleIncident = svg(360, 240, `
  ${T(180, 16, 'Le cycle de réponse à incident (inspiré du NIST)', 'lbl-a', 'middle')}
  <path d="M110 70 Q180 40 250 70" class="flow"/><path d="M290 120 Q300 160 260 180" class="flow"/><path d="M100 180 Q60 160 70 120" class="flow"/>
  ${node(70, 80, '1', 'Préparation', 'plans, sauvegardes')}
  ${node(290, 80, '2', 'Détection', 'et analyse')}
  ${node(180, 170, '3', 'Confinement', 'éradication, reprise')}
  <path d="M150 180 Q110 200 90 140" class="flow2"/>
  ${T(330, 225, '4 · Retour d’expérience → on améliore la préparation', 'lbl-s', 'end')}
`, 'Le cycle de réponse à incident');

// 5. Durcir un serveur
export const durcissement = svg(360, 230, `
  <rect x="120" y="60" width="120" height="120" rx="14" class="part"/>${T(180, 116, '🖥️ Ton serveur', 'lbl', 'middle')}${T(180, 132, '(VPS Linux)', 'lbl-s', 'middle')}
  ${[['🔑 SSH par clé, root interdit', 20, 30], ['🧱 Pare-feu : seuls 22, 80, 443', 210, 30], ['🔄 Mises à jour auto', 20, 210], ['🚫 fail2ban : bannit les IP insistantes', 160, 210], ['🔒 HTTPS (Let’s Encrypt)', 250, 120], ['💾 Sauvegardes hors serveur', 4, 120]]
    .map(([t, x, y]) => T(x, y, t, 'lbl')).join('')}
  <path d="M90 36 L130 60 M262 36 L230 60 M70 200 L130 175 M220 200 L220 180 M248 116 H240 M100 116 H120" class="ln"/>
`, 'Les protections de base d’un serveur');
