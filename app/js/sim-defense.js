// Simulation finale « Défends ton site » : une attaque fictive sur boutique-exemple.test.
// Tout est simulé dans l'application. IP de documentation (RFC 5737), domaine .test réservé.
import * as store from './store.js';
import { celebrate, shuffle } from './ui.js';

const L = (text, bad) => ({ text, bad });

const STAGES = [
  { kind: 'intro', clock: '23:14', alert: '🔔 ALERTE : 312 échecs de connexion en 60 secondes sur /login',
    text: 'Ton téléphone vibre. Le système de surveillance signale un pic anormal sur la page de connexion de la boutique. Le graphique des requêtes s’envole.' },
  { kind: 'logs', clock: '23:16', title: 'Analyse les journaux', ask: 'Touche les 3 lignes qui montrent l’attaque.',
    lines: [
      L('198.51.100.7  [23:10:41] "GET /produits/eclair-chocolat" 200 "Mozilla/5.0 (iPhone)"'),
      L('203.0.113.45  [23:14:02] "POST /login user=gestion" 401 "python-requests/2.31"', 'Un script tente de se connecter au compte « gestion »…'),
      L('192.0.2.88    [23:14:03] "GET /panier" 200 "Mozilla/5.0 (Windows)"'),
      L('203.0.113.45  [23:14:02-23:15:08] "POST /login user=gestion" 401 × 312', '…312 échecs en une minute : attaque par force brute.'),
      L('198.51.100.7  [23:14:05] "GET /contact" 200 "Mozilla/5.0 (iPhone)"'),
      L('203.0.113.45  [23:15:09] "POST /login user=gestion" 200 "python-requests/2.31"', 'Un succès (200) : le mot de passe du compte « gestion » a été trouvé !'),
      L('192.0.2.88    [23:15:30] "POST /commande" 200 "Mozilla/5.0 (Windows)"'),
    ] },
  { kind: 'choice', clock: '23:18', title: 'Ton diagnostic', ask: 'Que se passe-t-il exactement ?',
    options: [
      ['Une attaque par force brute a réussi : le compte « gestion » est compromis', 20, 'Exact. Même IP, même compte, centaines d’échecs, puis un succès.'],
      ['Une attaque DDoS rend le site indisponible', -5, 'Non : le site répond normalement aux clients ; c’est un seul compte qui est visé.'],
      ['Un client a oublié son mot de passe', -10, 'Un humain ne tape pas 312 mots de passe en une minute avec un script Python.'],
      ['Une panne du serveur', -10, 'Les autres pages répondent en 200 : le serveur fonctionne.'],
    ] },
  { kind: 'multi', clock: '23:21', title: 'Confinement immédiat', ask: 'Choisis TOUTES les actions à faire maintenant, puis valide.',
    options: [
      ['Bloquer l’IP 203.0.113.45 au pare-feu', 10, 'Bien : stoppe la source actuelle (le pirate peut changer d’IP, d’où les autres mesures).'],
      ['Activer la limitation de débit sur /login', 10, 'Bien : freine toute nouvelle tentative, quelle que soit l’IP.'],
      ['Désactiver le compte « gestion » et fermer toutes ses sessions', 15, 'Essentiel : le pirate est peut-être déjà connecté avec ce compte.'],
      ['Éteindre le serveur et tout réinstaller immédiatement', -15, 'Trop tôt : tu détruirais les preuves sans savoir ce que le pirate a fait.'],
      ['Supprimer les journaux pour libérer de la place', -20, 'Grave : ce sont tes preuves et ta seule façon de comprendre l’attaque.'],
      ['Répondre au pirate pour négocier', -10, 'Jamais de contact avec l’attaquant.'],
    ] },
  { kind: 'logs', clock: '23:52', alert: '🔔 ALERTE : la page d’accueil affiche « HACKED BY 0xDEAD »',
    title: 'Le pirate était déjà entré', ask: 'Fouille le journal d’administration : touche les 5 lignes suspectes.',
    lines: [
      L('198.51.100.200 [23:16:02] "POST /admin/login user=gestion" 200', 'Connexion au back-office avec le compte volé, depuis une NOUVELLE IP (il a changé d’adresse).'),
      L('192.0.2.88     [23:17:40] "GET /produits/tarte-citron" 200'),
      L('198.51.100.200 [23:20:11] "GET /produits?cat=1\' OR \'1\'=\'1" 500', 'Tentative d’injection SQL sur le catalogue : elle a échoué (500), mais la faille potentielle doit être corrigée.'),
      L('198.51.100.200 [23:31:45] "POST /admin/users create=support2 role=admin" 201', 'Création d’un compte admin « support2 » : une porte dérobée pour revenir.'),
      L('192.0.2.88     [23:33:02] "GET /livraison" 200'),
      L('198.51.100.200 [23:38:20] "GET /admin/export/clients.csv" 200', 'Export de la liste des clients : fuite de données personnelles probable !'),
      L('198.51.100.200 [23:45:09] "POST /admin/pages/accueil" 200', 'Modification de la page d’accueil : le « défacement ».'),
    ] },
  { kind: 'choice', clock: '23:58', title: 'Comment est-il devenu administrateur ?', ask: 'Quelle était la porte d’entrée principale ?',
    options: [
      ['Le compte « gestion » avait des droits admin, un mot de passe faible et pas de MFA', 20, 'Exact : une seule faiblesse humaine a suffi. Avec la MFA, le mot de passe trouvé n’aurait servi à rien.'],
      ['L’injection SQL a réussi', -5, 'Non, elle a échoué (code 500). Il faudra quand même la corriger.'],
      ['Un virus sur le PC d’un client', -10, 'Rien dans les journaux ne l’indique : tout vient de la force brute sur « gestion ».'],
    ] },
  { kind: 'order', clock: '00:10', title: 'Éradiquer et restaurer', ask: 'Remets ton plan d’action dans le bon ordre (touche les étapes une à une).',
    items: [
      'Mettre le site en maintenance',
      'Copier journaux et disque (preuves)',
      'Supprimer « support2 » et révoquer sessions et clés',
      'Changer tous les mots de passe et secrets depuis une machine saine',
      'Corriger : MFA admin + requête préparée sur /produits',
      'Restaurer la page d’accueil depuis la sauvegarde d’hier',
      'Remettre en ligne et surveiller de près',
    ] },
  { kind: 'choice', clock: '01:30', title: 'Les données des clients', ask: 'Le fichier clients (noms, e-mails, adresses) a été exporté. Que fais-tu ?',
    options: [
      ['Notifier l’APD dans les 72 h, informer les clients concernés et porter plainte', 25, 'Parfait : c’est l’obligation RGPD (art. 33 et 34) et la bonne pratique. Préviens aussi les clients du risque de phishing ciblé.'],
      ['Ne rien dire pour ne pas effrayer les clients', -25, 'Illégal et dangereux : les clients risquent d’être ciblés par des arnaques sans être prévenus.'],
      ['Attendre plusieurs semaines d’être sûr à 100 %', -15, 'Le délai de notification à l’APD est de 72 heures après la découverte.'],
      ['Publier seulement un message sur Instagram', -10, 'Insuffisant : la notification à l’APD reste obligatoire.'],
    ] },
  { kind: 'multi', clock: 'Lundi', title: 'Retour d’expérience', ask: 'Quelles améliorations retiens-tu ? Choisis toutes les bonnes.',
    options: [
      ['MFA obligatoire pour tous les comptes d’administration', 10, 'La mesure qui aurait tout bloqué.'],
      ['Limitation de débit, fail2ban et WAF sur les pages de connexion', 10, 'Freine la force brute dès le début.'],
      ['Requêtes préparées partout et revue du code', 10, 'Ferme la piste de l’injection.'],
      ['Alertes en temps réel sur les journaux (nouveaux admins, exports)', 10, 'Tu aurais été prévenu dès la création de « support2 ».'],
      ['Comptes au moindre privilège : « gestion » n’a pas besoin d’être admin', 10, 'Limite les dégâts d’un compte volé.'],
      ['Remettre l’ancien mot de passe, il était facile à retenir', -15, 'Non : il est connu du pirate.'],
      ['Désactiver les journaux, ils donnent trop d’alertes', -15, 'Sans journaux, tu serais aveugle à la prochaine attaque.'],
    ] },
];

const GRADES = [[95, '🏆 Responsable sécurité (RSSI)'], [80, '🛡️ Expert réponse à incident'], [60, '🔎 Analyste SOC'], [40, '📚 Analyste junior'], [0, '🎓 Stagiaire']];

function maxPoints() {
  return STAGES.reduce((n, s) => {
    if (s.kind === 'logs') return n + s.lines.filter((l) => l.bad).length * 5;
    if (s.kind === 'choice') return n + Math.max(...s.options.map((o) => o[1]));
    if (s.kind === 'multi') return n + s.options.filter((o) => o[1] > 0).reduce((m, o) => m + o[1], 0);
    if (s.kind === 'order') return n + s.items.length * 4;
    return n;
  }, 0);
}

const spikeSvg = `<svg viewBox="0 0 320 90" style="width:100%;height:auto;background:var(--surface2);border-radius:12px">
  ${[4, 5, 4, 6, 5, 4, 5, 6, 5, 70, 78, 80, 74].map((v, i) => `<rect x="${12 + i * 23}" y="${80 - v}" width="16" height="${v}" rx="3" style="fill:${v > 20 ? 'var(--accent)' : 'var(--accent2)'};opacity:.85"/>`).join('')}
  <text x="12" y="12" style="font:600 10px system-ui;fill:var(--muted)">Requêtes POST /login par minute</text>
  <text x="300" y="88" text-anchor="end" style="font:9px system-ui;fill:var(--muted)">23:14</text></svg>`;

export function renderSimulation(view) {
  let i = 0, score = 0;
  const max = maxPoints();
  const journal = [];

  const top = (s) => `<div class="sim-top"><span class="sim-clock">🕒 ${s.clock}</span><span class="sim-stage">Étape ${i + 1} / ${STAGES.length}</span><span class="sim-score">${score} pts</span></div>`;

  const nextBtn = (label = 'Continuer') => `<button class="btn primary block" data-go>${label}</button>`;
  const go = () => { i++; window.scrollTo(0, 0); i < STAGES.length ? draw() : finish(); };

  const draw = () => {
    const s = STAGES[i];
    if (s.kind === 'intro') {
      view.innerHTML = `<div class="sim">${top(s)}
        <div class="sim-card sim-alert"><b>${s.alert}</b></div>
        <div class="sim-card"><p>${s.text}</p>${spikeSvg}
          <div class="kpi-row" style="margin-top:10px"><div class="kpi red"><b>312</b><small>échecs / min</small></div><div class="kpi"><b>1</b><small>IP source</small></div><div class="kpi"><b>2 000</b><small>clients</small></div></div></div>
        ${nextBtn('🔎 Ouvrir les journaux')}</div>`;
      view.querySelector('[data-go]').onclick = go;
      return;
    }
    if (s.kind === 'logs') {
      const total = s.lines.filter((l) => l.bad).length;
      let found = 0, done = false;
      view.innerHTML = `<div class="sim">${top(s)}
        ${s.alert ? `<div class="sim-card sim-alert"><b>${s.alert}</b></div>` : ''}
        <div class="sim-card"><h3>${s.title}</h3><p class="small muted">${s.ask}</p>
          <div class="msg msg-log"><div class="msg-head"><b>📄 journal du serveur</b></div><div class="msg-body">${s.lines.map((l, n) => `<span class="spot-seg" data-n="${n}">${l.text}</span>`).join('')}</div></div>
          <p class="small"><b data-f>0</b> / ${total} trouvées</p><ol class="spot-list small"></ol></div>
        <button class="btn primary block" data-go disabled>Continuer</button></div>`;
      const btn = view.querySelector('[data-go]');
      btn.onclick = go;
      view.querySelector('.msg-body').addEventListener('click', (e) => {
        const seg = e.target.closest('.spot-seg');
        if (!seg || done || seg.classList.contains('found')) return;
        const l = s.lines[seg.dataset.n];
        if (l.bad) {
          seg.classList.add('found'); found++; score += 5;
          view.querySelector('[data-f]').textContent = found;
          view.querySelector('.spot-list').insertAdjacentHTML('beforeend', `<li>${l.bad}</li>`);
          view.querySelector('.sim-score').textContent = `${score} pts`;
          if (found === total) { done = true; btn.disabled = false; journal.push(`✅ ${s.title} : toutes les traces trouvées`); }
        } else {
          score -= 2; seg.classList.add('miss'); setTimeout(() => seg.classList.remove('miss'), 500);
          view.querySelector('.sim-score').textContent = `${score} pts`;
        }
      });
      return;
    }
    if (s.kind === 'choice') {
      view.innerHTML = `<div class="sim">${top(s)}
        <div class="sim-card"><h3>${s.title}</h3><p>${s.ask}</p>
          <div class="sim-choices">${shuffle(s.options.map((o, n) => [o, n])).map(([o, n]) => `<button class="chip-btn" data-n="${n}">${o[0]}</button>`).join('')}</div>
          <div class="feedback" hidden></div></div>
        <button class="btn primary block" data-go disabled>Continuer</button></div>`;
      const btn = view.querySelector('[data-go]');
      btn.onclick = go;
      view.querySelector('.sim-choices').addEventListener('click', (e) => {
        const b = e.target.closest('[data-n]');
        if (!b || !btn.disabled) return;
        const [label, pts, why] = s.options[b.dataset.n];
        const best = Math.max(...s.options.map((o) => o[1]));
        score += pts;
        b.classList.add(pts === best ? 'right' : 'wrong');
        if (pts !== best) view.querySelectorAll('[data-n]').forEach((x) => { if (s.options[x.dataset.n][1] === best) x.classList.add('right'); });
        view.querySelectorAll('[data-n]').forEach((x) => { x.disabled = true; });
        const fb = view.querySelector('.feedback');
        fb.hidden = false; fb.className = `feedback ${pts === best ? 'ok' : 'ko'}`;
        fb.innerHTML = `<b>${pts > 0 ? '+' : ''}${pts} pts</b><p>${why}</p>`;
        view.querySelector('.sim-score').textContent = `${score} pts`;
        journal.push(`${pts === best ? '✅' : '❌'} ${s.title} : ${label}`);
        btn.disabled = false;
      });
      return;
    }
    if (s.kind === 'multi') {
      const sel = new Set();
      view.innerHTML = `<div class="sim">${top(s)}
        <div class="sim-card"><h3>${s.title}</h3><p>${s.ask}</p>
          <div class="sim-choices">${shuffle(s.options.map((o, n) => [o, n])).map(([o, n]) => `<button class="chip-btn" data-n="${n}">☐ ${o[0]}</button>`).join('')}</div>
          <button class="btn ghost block" data-check>Valider mes choix</button>
          <ul class="sim-explain" hidden></ul></div>
        <button class="btn primary block" data-go disabled>Continuer</button></div>`;
      const btn = view.querySelector('[data-go]');
      btn.onclick = go;
      const box = view.querySelector('.sim-choices');
      box.addEventListener('click', (e) => {
        const b = e.target.closest('[data-n]');
        if (!b || b.disabled) return;
        const n = Number(b.dataset.n);
        if (sel.has(n)) { sel.delete(n); b.classList.remove('on'); b.textContent = `☐ ${s.options[n][0]}`; }
        else { sel.add(n); b.classList.add('on'); b.textContent = `☑ ${s.options[n][0]}`; }
      });
      view.querySelector('[data-check]').addEventListener('click', (e) => {
        e.target.hidden = true;
        let gained = 0, good = 0;
        const goodTotal = s.options.filter((o) => o[1] > 0).length;
        view.querySelectorAll('[data-n]').forEach((b) => {
          const [, pts] = s.options[b.dataset.n];
          const picked = sel.has(Number(b.dataset.n));
          b.disabled = true;
          if (picked) { gained += pts; b.classList.add(pts > 0 ? 'right' : 'wrong'); if (pts > 0) good++; }
          else if (pts > 0) b.classList.add('sel');
        });
        score += gained;
        const ul = view.querySelector('.sim-explain');
        ul.hidden = false;
        ul.innerHTML = s.options.map(([label, pts, why]) => `<li>${pts > 0 ? '✅' : '❌'} <b>${label}</b> : ${why}</li>`).join('');
        view.querySelector('.sim-score').textContent = `${score} pts`;
        journal.push(`${good === goodTotal && gained === s.options.filter((o) => o[1] > 0).reduce((m, o) => m + o[1], 0) ? '✅' : '⚠️'} ${s.title} : ${good}/${goodTotal} bonnes actions (${gained >= 0 ? '+' : ''}${gained} pts)`);
        btn.disabled = false;
      });
      return;
    }
    if (s.kind === 'order') {
      const picked = [];
      view.innerHTML = `<div class="sim">${top(s)}
        <div class="sim-card"><h3>${s.title}</h3><p>${s.ask}</p>
          <ol class="order-slots"></ol>
          <div class="sim-choices">${shuffle(s.items.map((t, n) => [t, n])).map(([t, n]) => `<button class="chip-btn" data-n="${n}">${t}</button>`).join('')}</div>
          <div class="feedback" hidden></div></div>
        <button class="btn primary block" data-go disabled>Continuer</button></div>`;
      const btn = view.querySelector('[data-go]');
      btn.onclick = go;
      view.querySelector('.sim-choices').addEventListener('click', (e) => {
        const b = e.target.closest('[data-n]');
        if (!b || b.disabled) return;
        b.disabled = true;
        picked.push(Number(b.dataset.n));
        view.querySelector('.order-slots').insertAdjacentHTML('beforeend', `<li>${s.items[b.dataset.n]}</li>`);
        if (picked.length === s.items.length) {
          const right = picked.filter((n, k) => n === k).length;
          score += right * 4;
          const fb = view.querySelector('.feedback');
          fb.hidden = false; fb.className = `feedback ${right === s.items.length ? 'ok' : 'ko'}`;
          fb.innerHTML = `<b>${right} / ${s.items.length} étapes bien placées (+${right * 4} pts)</b>${right < s.items.length ? `<ol class="small">${s.items.map((t) => `<li>${t}</li>`).join('')}</ol><p>On contient d’abord, on préserve les preuves, on ferme les portes dérobées, on corrige la faille AVANT de restaurer, puis on surveille.</p>` : ''}`;
          view.querySelector('.sim-score').textContent = `${score} pts`;
          journal.push(`${right === s.items.length ? '✅' : '⚠️'} ${s.title} : ${right}/${s.items.length} étapes bien placées`);
          btn.disabled = false;
        }
      });
    }
  };

  const finish = () => {
    const pct = Math.max(0, Math.round((score / max) * 100));
    const grade = GRADES.find(([min]) => pct >= min)[1];
    const xp = Math.max(0, Math.round(score / 4));
    if (xp) store.addXP(xp);
    store.recordQuiz('cyberdef', 'simulation', pct);
    if (pct >= 60) celebrate();
    view.innerHTML = `<div class="sim">
      <div class="sim-card sim-grade"><div class="big">${pct >= 60 ? '🛡️' : '📚'}</div>
        <h2>${pct} %</h2><p><b>${grade}</b></p><p class="small muted">${score} / ${max} points · +${xp} XP</p>
        <div class="kpi-row"><div class="kpi"><b>${pct >= 60 ? '≈ 1 h' : '> 6 h'}</b><small>site en maintenance</small></div><div class="kpi"><b>2</b><small>comptes fermés</small></div><div class="kpi"><b>${pct >= 60 ? 'APD ✓' : '—'}</b><small>notification</small></div></div></div>
      <div class="sim-card"><h3>Ton rapport d’incident</h3><ul class="sim-explain">${journal.map((j) => `<li>${j}</li>`).join('')}</ul>
        <p class="small">Ce qu’il fallait retenir : <b>détecter</b> grâce aux journaux, <b>contenir sans détruire les preuves</b>, <b>fermer les portes dérobées</b>, <b>corriger avant de restaurer</b>, <b>notifier l’APD sous 72 h</b>, et surtout <b>la MFA</b> sur les comptes admin.</p></div>
      <button class="btn primary block" data-replay>🔁 Rejouer la simulation</button>
      <a class="btn ghost block" href="#/sujet/cyberdef">Retour au parcours</a></div>`;
    view.querySelector('[data-replay]').onclick = () => { i = 0; score = 0; journal.length = 0; window.scrollTo(0, 0); draw(); };
  };

  draw();
}
