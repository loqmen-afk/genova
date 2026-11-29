// Boîte à outils cybersécurité : analyseur de lien, testeur de mot de passe, check-list.
// Tout est calculé localement dans le navigateur : rien n'est envoyé sur Internet.
import * as store from './store.js';
import { esc, toast, celebrate } from './ui.js';

// ---------------------------------------------------------------- Analyseur de lien
const MULTI_SUFFIX = ['co.uk', 'org.uk', 'ac.uk', 'gov.uk', 'com.au', 'co.nz', 'com.br', 'co.jp', 'com.tr', 'co.za', 'com.mx'];
const BRANDS = {
  belfius: ['belfius.be'], kbc: ['kbc.be', 'kbc.com'], ing: ['ing.be', 'ing.com'], bnpparibasfortis: ['bnpparibasfortis.be'], fortis: ['bnpparibasfortis.be'],
  argenta: ['argenta.be'], crelan: ['crelan.be'], bpost: ['bpost.be', 'bpost.com'], itsme: ['itsme-id.com', 'itsme.be'], proximus: ['proximus.be'],
  telenet: ['telenet.be'], voo: ['voo.be'], orange: ['orange.be'], mypension: ['mypension.be'], belgium: ['belgium.be'], safeonweb: ['safeonweb.be'],
  paypal: ['paypal.com', 'paypal.be'], amazon: ['amazon.com', 'amazon.fr', 'amazon.de', 'amazon.nl', 'amazon.com.be'], microsoft: ['microsoft.com', 'live.com', 'office.com'],
  apple: ['apple.com', 'icloud.com'], google: ['google.com', 'google.be'], netflix: ['netflix.com'], dhl: ['dhl.com', 'dhl.be'], facebook: ['facebook.com'],
  instagram: ['instagram.com'], whatsapp: ['whatsapp.com'], vinted: ['vinted.be', 'vinted.fr', 'vinted.com'], '2ememain': ['2ememain.be'],
};
const SHORTENERS = ['bit.ly', 'tinyurl.com', 't.co', 'cutt.ly', 'is.gd', 'rb.gy', 'shorturl.at', 'ow.ly', 'tiny.cc'];
const RISKY_TLD = ['xyz', 'top', 'click', 'online', 'site', 'live', 'shop', 'icu', 'buzz', 'rest', 'cfd', 'sbs', 'info', 'support', 'help'];
const BAIT = ['login', 'secure', 'securite', 'verif', 'verify', 'update', 'confirm', 'compte', 'account', 'paiement', 'payment', 'colis', 'parcel', 'remboursement', 'refund', 'facture', 'unlock', 'debloquer'];
const deleet = (s) => s.replace(/0/g, 'o').replace(/1/g, 'l').replace(/3/g, 'e').replace(/5/g, 's').replace(/rn/g, 'm');

export function analyseUrl(input) {
  let raw = input.trim();
  if (!raw) return null;
  if (!/^[a-z]+:\/\//i.test(raw)) raw = 'https://' + raw;
  let u;
  try { u = new URL(raw); } catch { return { error: 'Adresse illisible : vérifie qu’il s’agit bien d’un lien.' }; }
  const host = u.hostname.toLowerCase();
  const labels = host.split('.');
  const two = labels.slice(-2).join('.');
  const reg = MULTI_SUFFIX.includes(two) ? labels.slice(-3).join('.') : two;
  const subs = host.slice(0, Math.max(0, host.length - reg.length - 1));
  const flags = [];
  const add = (level, text) => flags.push({ level, text });

  if (u.protocol === 'http:') add('warn', 'Connexion non chiffrée (http sans « s ») : ne saisis jamais de mot de passe ni de carte ici.');
  if (/^\d{1,3}(\.\d{1,3}){3}$/.test(host)) add('bad', 'L’adresse est une suite de chiffres (adresse IP) au lieu d’un nom : très inhabituel pour un vrai site.');
  if (host.includes('xn--')) add('bad', 'Le nom contient des caractères spéciaux déguisés (« xn-- ») : il peut imiter un vrai nom avec des lettres étrangères.');
  if (input.includes('@')) add('bad', 'Le lien contient un « @ » : une vieille ruse pour cacher la vraie destination.');
  if (SHORTENERS.includes(reg)) add('warn', 'Lien raccourci : la vraie destination est cachée. Méfie-toi s’il vient d’un message inattendu.');
  if (subs.split('.').filter(Boolean).length >= 3) add('warn', 'Beaucoup de sous-domaines : une technique pour noyer le vrai domaine.');
  const tld = labels[labels.length - 1];
  if (RISKY_TLD.includes(tld)) add('warn', `Extension « .${tld} » : bon marché et très utilisée par les arnaques (pas forcément malveillante).`);
  if ((reg.split('.')[0].match(/-/g) || []).length >= 2) add('warn', 'Nom de domaine avec plusieurs tirets : souvent fabriqué pour une arnaque.');

  const whole = `${host}${u.pathname}`.toLowerCase();
  const regName = reg.split('.')[0];
  const tokens = whole.split(/[^a-z0-9]+/).filter(Boolean);
  const regTokens = deleet(regName).split(/[^a-z0-9]+/).filter(Boolean);
  for (const [brand, official] of Object.entries(BRANDS)) {
    const isOfficial = official.includes(reg) || official.some((o) => host === o || host.endsWith('.' + o));
    if (isOfficial) { add('good', `Le domaine ${reg} appartient bien à ${brand}.`); break; }
    const inText = tokens.includes(brand);
    const looksLike = regTokens.includes(brand) && !regName.split(/[^a-z0-9]+/).includes(brand);
    if (looksLike) { add('bad', `« ${regName} » imite « ${brand} » en remplaçant des lettres par des chiffres : typosquatting.`); break; }
    if (inText) { add('bad', `Le lien mentionne « ${brand} » mais le vrai domaine est « ${reg} », qui n’est pas le site officiel (${official[0]}).`); break; }
  }
  const bait = BAIT.filter((w) => whole.includes(w));
  if (bait.length) add('warn', `Mots qui servent souvent d’appât : ${bait.slice(0, 4).join(', ')}.`);

  const level = flags.some((f) => f.level === 'bad') ? 'bad' : flags.some((f) => f.level === 'warn') ? 'warn' : 'ok';
  return { host, reg, subs, path: u.pathname + u.search, protocol: u.protocol, flags, level };
}

// ---------------------------------------------------------------- Mots de passe
const COMMON = ['123456', '123456789', '12345678', '12345', '1234567', '1234', '111111', '000000', 'password', 'motdepasse', 'azerty', 'azertyuiop', 'qwerty',
  'qwertyuiop', 'soleil', 'doudou', 'chouchou', 'loulou', 'marseille', 'bruxelles', 'iloveyou', 'jetaime', 'admin', 'welcome', 'bonjour', 'football', 'princesse',
  'nicolas', 'thomas', 'julien', 'sophie', 'abc123', 'password1', 'azerty123', '123123', '654321', 'dragon', 'monkey', 'letmein', 'sunshine', 'master', 'superman'];
const WORDS = ['abeille', 'abricot', 'acier', 'aigle', 'album', 'ancre', 'arbre', 'argent', 'atlas', 'avion', 'balcon', 'baleine', 'banane', 'bateau', 'biscuit', 'bougie',
  'boussole', 'brique', 'cactus', 'camion', 'canard', 'carotte', 'castor', 'cerise', 'chameau', 'chapeau', 'citron', 'colline', 'comete', 'corail', 'cristal', 'dauphin',
  'desert', 'diamant', 'domino', 'dragon', 'echelle', 'eclair', 'ecureuil', 'elephant', 'epice', 'falaise', 'fanfare', 'fenetre', 'flamme', 'fleuve', 'foret', 'fougere',
  'fromage', 'galaxie', 'gaufre', 'girafe', 'glacier', 'grenade', 'guitare', 'hamac', 'harpe', 'herisson', 'horloge', 'igloo', 'iris', 'jardin', 'jasmin', 'kayak',
  'koala', 'lagune', 'lanterne', 'lavande', 'licorne', 'lumiere', 'lune', 'mandarine', 'marmotte', 'melodie', 'meteore', 'miroir', 'montagne', 'moulin', 'nuage',
  'oasis', 'olive', 'orage', 'orchidee', 'panda', 'papillon', 'paprika', 'pelican', 'phare', 'piano', 'pinceau', 'planete', 'plume', 'poivre', 'pommier', 'prairie',
  'puzzle', 'quartz', 'radeau', 'renard', 'requin', 'riviere', 'robot', 'rocher', 'saphir', 'sardine', 'satellite', 'sirop', 'soleil', 'spirale', 'tambour', 'tempete',
  'tigre', 'tomate', 'tortue', 'toucan', 'tracteur', 'trompette', 'tulipe', 'vallee', 'vanille', 'violon', 'volcan', 'wagon', 'yaourt', 'zebre'];

export function passphrase(n = 5) {
  const r = new Uint32Array(n + 1);
  crypto.getRandomValues(r);
  const words = [...r.slice(0, n)].map((x) => WORDS[x % WORDS.length]);
  words[r[0] % n] = words[r[0] % n][0].toUpperCase() + words[r[0] % n].slice(1);
  return `${words.join('-')}-${10 + (r[n] % 90)}`;
}

const human = (sec) => {
  if (sec < 1) return 'instantané';
  if (sec > 3.15e13) return 'plus d’un million d’années';
  const u = [['seconde', 60], ['minute', 60], ['heure', 24], ['jour', 365], ['an', 100], ['siècle', 10], ['millénaire', Infinity]];
  let v = sec;
  for (const [name, f] of u) {
    if (v < f) { const r = Math.round(v); return `${r} ${name}${r > 1 && !name.endsWith('s') ? 's' : ''}`; }
    v /= f;
  }
  return 'des millions d’années';
};

export function analysePassword(pw) {
  if (!pw) return null;
  const low = pw.toLowerCase();
  const tips = [];
  let pool = 0;
  if (/[a-z]/.test(pw)) pool += 26;
  if (/[A-Z]/.test(pw)) pool += 26;
  if (/\d/.test(pw)) pool += 10;
  if (/[^a-zA-Z0-9]/.test(pw)) pool += 33;
  const words = pw.split(/[-_ .]+/).filter((w) => w.length >= 3);
  let bits = pw.length * Math.log2(Math.max(pool, 1));
  if (words.length >= 4) bits = Math.max(bits * 0.8, words.length * 12); // phrase de passe : estimation prudente
  if (COMMON.includes(low) || COMMON.some((c) => low.replace(/[^a-z0-9]/g, '') === c)) { bits = 1; tips.push('C’est l’un des mots de passe les plus utilisés au monde : il est testé en premier.'); }
  if (/^\d+$/.test(pw)) { bits = Math.min(bits, pw.length * 3.32); tips.push('Que des chiffres : très rapide à deviner.'); }
  if (/(19|20)\d{2}/.test(pw)) { bits -= 8; tips.push('Une année (naissance ?) est facile à deviner.'); }
  if (/(.)\1\1/.test(pw)) { bits -= 6; tips.push('Évite les caractères répétés (aaa, 111).'); }
  if (/(azerty|qwerty|1234|abcd)/i.test(pw)) { bits -= 10; tips.push('Évite les suites du clavier (azerty, 1234).'); }
  if (/^[A-Za-zÀ-ÿ]+[^A-Za-z0-9]?\d{1,4}[^A-Za-z0-9]?$/.test(pw)) { bits = Math.min(bits, 30); tips.push('Un mot suivi de chiffres (prénom + année…) est l’un des premiers schémas testés.'); }
  if (pw.length <= 12 && !/[-_ ]/.test(pw) && /[a-z][0-9@$][a-z]/i.test(pw)) { bits = Math.min(bits, 40); tips.push('Remplacer des lettres par des chiffres (0 pour o, 4 pour a…) ne trompe pas les logiciels de cassage.'); }
  if (pw.length < 12) tips.push('Vise au moins 12 caractères, ou mieux une phrase de 4 à 5 mots.');
  bits = Math.max(bits, 1);
  const seconds = 2 ** bits / 1e10 / 2; // ~10 milliards d'essais par seconde (attaque hors ligne puissante)
  const score = seconds < 3600 ? 0 : seconds < 2.6e6 ? 1 : seconds < 3.15e9 ? 2 : seconds < 3.15e13 ? 3 : 4; // <1 h, <1 mois, <100 ans, <1 million d'années
  return { bits: Math.round(bits), time: human(seconds), score, tips };
}

// ---------------------------------------------------------------- Check-list
export const CHECKLIST = [
  ['mail-pw', 'Mot de passe long et unique pour ma boîte e-mail', 'C’est la clé de tous tes autres comptes.'],
  ['mail-2fa', 'Double authentification sur ma boîte e-mail', 'Application d’authentification ou passkey de préférence.'],
  ['social-2fa', 'Double authentification sur WhatsApp et mes réseaux sociaux', 'WhatsApp : Réglages › Compte › Vérification en deux étapes.'],
  ['manager', 'Un gestionnaire de mots de passe installé', 'Bitwarden, le trousseau Apple, Google…'],
  ['pwned', 'J’ai vérifié mon e-mail sur haveibeenpwned.com', 'Et changé les mots de passe des fuites trouvées.'],
  ['updates', 'Mises à jour automatiques activées (téléphone et PC)', 'Système, navigateur et applications.'],
  ['lock', 'Code de verrouillage à 6 chiffres + empreinte ou visage', 'Verrouillage automatique en moins d’une minute.'],
  ['notif', 'Contenu des notifications masqué sur l’écran verrouillé', 'Pour que personne ne lise tes codes SMS.'],
  ['find', '« Localiser » activé sur mon téléphone', 'Pour verrouiller ou effacer à distance en cas de vol.'],
  ['backup', 'Une sauvegarde 3-2-1 de mes photos et documents', 'Dont une copie débranchée ou hors de chez moi.'],
  ['box', 'Mots de passe Wi-Fi et d’administration de la box changés', 'WPA2 ou WPA3, WPS désactivé.'],
  ['guest', 'Un réseau invité pour les visiteurs et objets connectés', 'Caméras, TV, ampoules connectées.'],
  ['social-private', 'Mes réseaux sociaux en privé', 'Et pas de publication en direct de mes absences.'],
  ['family-code', 'Un mot de code familial contre les voix clonées', 'À demander si un proche réclame de l’argent en urgence.'],
  ['numbers', 'J’ai noté Card Stop (078 170 170) et suspect@safeonweb.be', 'Pour réagir en quelques minutes.'],
];

// ---------------------------------------------------------------- Vue
export function renderToolCyber(view, tab = 'lien') {
  const tabs = [['lien', '🔗 Analyser un lien'], ['mdp', '🔑 Tester un mot de passe'], ['check', '✅ Ma check-list']];
  view.innerHTML = `
    <section class="intro">
      <h2>🧰 Boîte à outils</h2>
      <p class="muted small">Tout est calculé sur ton appareil : rien n’est envoyé sur Internet.</p>
    </section>
    <div class="tool-tabs">${tabs.map(([k, l]) => `<a class="fchip ${k === tab ? 'on' : ''}" href="#/outil/cyber/${k}">${l}</a>`).join('')}</div>
    <div class="tool-panel" data-panel></div>`;
  const panel = view.querySelector('[data-panel]');
  if (tab === 'mdp') return renderPw(panel);
  if (tab === 'check') return renderCheck(panel);
  return renderLink(panel);
}

function renderLink(panel) {
  panel.innerHTML = `
    <h3>🔗 Analyseur de lien</h3>
    <p class="small muted">Colle un lien reçu par SMS, e-mail ou WhatsApp (copie-le sans l’ouvrir : appui long › Copier le lien).</p>
    <input type="url" placeholder="ex : https://belfius.be.securite-client.com/login" data-url>
    <div data-out></div>
    <p class="small muted">Exemples à essayer : <a href="#" data-ex="https://www.belfius.be/particuliers">vrai site</a> · <a href="#" data-ex="http://kbc.be-verification.xyz/login">faux 1</a> · <a href="#" data-ex="https://bp0st-colis.top/paiement">faux 2</a> · <a href="#" data-ex="https://bit.ly/3xYz">lien raccourci</a></p>`;
  const input = panel.querySelector('[data-url]');
  const out = panel.querySelector('[data-out]');
  const run = () => {
    const r = analyseUrl(input.value);
    if (!r) { out.innerHTML = ''; return; }
    if (r.error) { out.innerHTML = `<p class="ko-txt small">${esc(r.error)}</p>`; return; }
    const verdict = { bad: ['❌ Très suspect', 'ko-txt'], warn: ['⚠️ Prudence', ''], ok: ['Aucun signal d’alerte évident', 'ok-txt'] }[r.level];
    out.innerHTML = `
      <div class="url-break">${esc(r.protocol)}//<span class="sub">${esc(r.subs ? r.subs + '.' : '')}</span><span class="dom">${esc(r.reg)}</span>${esc(r.path)}</div>
      <p><b>Vrai domaine : ${esc(r.reg)}</b> — c’est lui qui décide à qui appartient le site.</p>
      <p class="${verdict[1]}"><b>${verdict[0]}</b></p>
      <ul class="flag-list">${r.flags.map((f) => `<li class="${f.level}">${esc(f.text)}</li>`).join('') || '<li>Pas de piège classique détecté.</li>'}</ul>
      ${r.level === 'ok' ? '<p class="small muted">Attention : l’absence de signal ne prouve pas qu’un site est honnête. Si le message te met la pression, vérifie par un autre moyen.</p>' : '<p class="small">👉 Ne l’ouvre pas. Transfère le message à <b>suspect@safeonweb.be</b>.</p>'}`;
  };
  input.addEventListener('input', run);
  panel.querySelectorAll('[data-ex]').forEach((a) => a.addEventListener('click', (e) => { e.preventDefault(); input.value = a.dataset.ex; run(); }));
}

function renderPw(panel) {
  panel.innerHTML = `
    <h3>🔑 Testeur de mot de passe</h3>
    <p class="small ko-txt">⚠️ N’entre pas ton vrai mot de passe : teste un exemple qui lui ressemble.</p>
    <input type="text" autocomplete="off" spellcheck="false" placeholder="Tape un exemple de mot de passe" data-pw>
    <div class="meter"><i data-bar style="width:0"></i></div>
    <div data-out class="small"></div>
    <hr style="border-color:var(--line);margin:16px 0">
    <h3>🎲 Générateur de phrase de passe</h3>
    <p class="small muted">Des mots au hasard : longue, solide, et facile à retenir.</p>
    <div class="url-break" data-gen>—</div>
    <button class="btn primary block" data-make>Générer une phrase de passe</button>`;
  const input = panel.querySelector('[data-pw]');
  const out = panel.querySelector('[data-out]');
  const bar = panel.querySelector('[data-bar]');
  const colors = ['#ff4d6d', '#ff8a3d', '#f5c542', '#7bd88f', '#00f59b'];
  const labels = ['Très faible', 'Faible', 'Moyen', 'Solide', 'Excellent'];
  const run = () => {
    const r = analysePassword(input.value);
    if (!r) { out.innerHTML = ''; bar.style.width = '0'; return; }
    bar.style.width = `${(r.score + 1) * 20}%`;
    bar.style.background = colors[r.score];
    out.innerHTML = `<p><b style="color:${colors[r.score]}">${labels[r.score]}</b> · environ ${r.bits} bits · temps estimé pour le deviner : <b>${r.time}</b></p>
      ${r.tips.length ? `<ul>${r.tips.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>` : '<p class="ok-txt">Bien joué ! Garde-le unique : jamais le même sur deux sites.</p>'}
      <p class="muted">Estimation pour un pirate qui teste 10 milliards de combinaisons par seconde.</p>`;
  };
  input.addEventListener('input', run);
  panel.querySelector('[data-make]').addEventListener('click', () => {
    const p = passphrase(5);
    panel.querySelector('[data-gen]').textContent = p;
    input.value = p;
    run();
  });
}

function renderCheck(panel) {
  const st = store.get();
  const done = st.checklist || {};
  const count = CHECKLIST.filter(([k]) => done[k]).length;
  panel.innerHTML = `
    <h3>✅ Ma check-list de sécurité</h3>
    <div class="meter"><i style="width:${(count / CHECKLIST.length) * 100}%;background:var(--accent)"></i></div>
    <p class="small"><b>${count} / ${CHECKLIST.length}</b> actions faites${count === CHECKLIST.length ? ' : 🏆 tu es mieux protégé que la grande majorité des gens !' : ' · +5 XP par action'}</p>
    ${CHECKLIST.map(([k, t, d]) => `<label class="check-row"><input type="checkbox" data-k="${k}" ${done[k] ? 'checked' : ''}><span><b>${t}</b><small>${d}</small></span></label>`).join('')}`;
  panel.addEventListener('change', (e) => {
    const k = e.target.dataset.k;
    if (!k) return;
    const first = e.target.checked && !(store.get().checklistXp || {})[k];
    store.update((s) => {
      s.checklist = { ...(s.checklist || {}), [k]: e.target.checked };
      if (first) s.checklistXp = { ...(s.checklistXp || {}), [k]: true };
    });
    if (first) { store.addXP(5); toast('+5 XP'); }
    const n = CHECKLIST.filter(([key]) => store.get().checklist?.[key]).length;
    if (n === CHECKLIST.length && e.target.checked) celebrate();
    renderCheck(panel);
  }, { once: true });
}
