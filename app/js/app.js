// Point d'entrée : navigation, thèmes, accueil et profil.
import { APP_NAME, DAILY_GOAL_MIN, PASS_PCT } from './config.js';
import * as store from './store.js';
import { dayKey, addDays } from './store.js';
import { $, $$, esc, ring, toast, plural } from './ui.js';
import { SUBJECTS, getSubject, findLesson, allFacts, allLessons } from '../content/index.js';
import {
  renderParcours, renderSubject, renderModule, renderLesson, renderQuiz, renderReviews, renderReviewSession,
  nextStep, subjectProgress,
} from './learn.js';
import { renderAgenda, occurrencesOn, longDate, CATEGORIES } from './agenda.js';
import * as notify from './notify.js';
import * as cloud from './cloud.js';
import { renderToolMoteurs } from './tool-moteurs.js';
import { renderToolCyber } from './tool-cyber.js';
import { renderSimulation } from './sim-defense.js';
import * as daily from './daily.js';
import { renderAtelier } from './assembly.js';
import { renderSoundLab } from './sound.js';

const view = $('#view');

// ---------- Temps passé à apprendre ----------
let learnStart = null;
const isLearning = (r) => ['lecon', 'quiz', 'revision'].includes(r);
function flushTimer() {
  if (learnStart) {
    store.addMinutes(Math.min((Date.now() - learnStart) / 60000, 20));
    learnStart = null;
  }
}
document.addEventListener('visibilitychange', () => {
  if (document.hidden) flushTimer();
  else if (isLearning(currentRoute)) learnStart = Date.now();
});

// ---------- Barre du haut ----------
function renderTopStats() {
  const due = store.dueReviews().length;
  $('#topStats').innerHTML = `
    <span class="chip" title="Jours d’affilée">🔥 ${store.streak()}<em class="chip-more"> ${store.streak() > 1 ? 'jours' : 'jour'} de suite</em></span>
    <span class="chip" title="Points d’expérience">⭐ ${store.get().xp}<em class="chip-more"> XP</em></span>`;
  const rev = $('[data-tab="revisions"]');
  rev.dataset.badge = due ? String(due) : '';
}
window.addEventListener('store-change', renderTopStats);

// ---------- Sujets ----------
const available = () => SUBJECTS.filter((x) => x.available);
// Le dernier parcours ouvert, pour le bouton « Continuer ».
const lastSubject = () => getSubject(localStorage.getItem('lastSubject')) || available()[0];
const lessonsDoneAll = () => available().reduce(
  (n, s) => n + allLessons(s).filter((x) => store.lessonDone(s.id, x.lesson.id)).length, 0);

// ---------- Accueil ----------
function greeting() {
  const h = new Date().getHours();
  return h < 5 ? 'Bonne nuit' : h < 12 ? 'Bonjour' : h < 18 ? 'Bon après-midi' : 'Bonsoir';
}

function renderDiscover() {
  const min = store.minutesToday();
  const s = lastSubject();
  const next = nextStep(s);
  const due = store.dueReviews().length;
  const today = occurrencesOn(dayKey()).filter((o) => !o.done);
  const facts = allFacts();
  const fact = facts[Math.floor(Math.random() * facts.length)];
  const lv = daily.level();
  const defi = daily.dailyChallenge();
  const explore = daily.toExplore();
  const ep = explore && subjectProgress(explore);
  const toNext = daily.XP_PER_LEVEL - lv.inLevel + (lv.nextReward - lv.lv - 1) * daily.XP_PER_LEVEL;

  view.innerHTML = `
    <section class="home-hero">
      <p class="hh-date">${longDate(new Date()).replace(/^./, (c) => c.toUpperCase())}</p>
      <h2>${greeting()} <span class="wave">👋</span></h2>
      <p class="hh-lead">Continue ton apprentissage, un pas après l’autre.</p>
      <div class="search" role="search">
        <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>
        <input type="search" id="homeSearch" placeholder="Rechercher une leçon, un moteur, un pays…" autocomplete="off" aria-label="Rechercher">
        <kbd>Ctrl K</kbd>
        <div class="search-res" id="searchRes" hidden></div>
      </div>
    </section>

    <div class="home-grid">
      <div class="home-main">
        ${next ? `<a class="continue-card glass o1" href="${next.href}">
          <span class="cc-emoji">${s.emoji}</span>
          <span class="cc-text"><small>Continuer · ${s.title}</small><b>${next.label}</b><em>${next.sub}</em></span>
          <span class="cc-play">▶</span>
        </a>` : ''}

        <section class="today-card glass o3">
          ${ring(min / DAILY_GOAL_MIN, Math.floor(min), 'min')}
          <div>
            <b>${min >= DAILY_GOAL_MIN ? 'Objectif du jour atteint 🎯' : `Objectif du jour : ${DAILY_GOAL_MIN} min`}</b>
            <p class="muted small">${min >= DAILY_GOAL_MIN ? 'Tu peux continuer autant que tu veux.' : 'Un repère, pas une limite : apprends à ton rythme.'}</p>
          </div>
        </section>

        ${due ? `<a class="quiz-card glass o4" href="#/revision/due"><span class="qc-emoji">🔁</span><span><b>${plural(due, 'question', 'questions')} à réviser</b><small>Quelques minutes pour ne rien oublier</small></span><span class="chev">›</span></a>` : ''}

        ${explore ? `<a class="explore-card glass o6" href="#/sujet/${explore.id}">
          <span class="ex-emoji">${explore.emoji}</span>
          <span class="ex-text"><small>À explorer</small><b>${explore.title}</b><em>${explore.tagline || ''}</em></span>
          <span class="ex-go">${ep.done ? `${Math.round(ep.pct * 100)} %` : 'Découvrir'} ›</span>
        </a>` : ''}

        <div class="o7">
          <div class="section-head"><h3>Aujourd’hui dans ton agenda</h3><a href="#/agenda/jour/${dayKey()}">Tout voir</a></div>
          ${today.length ? `<div class="mini-ev">${today.slice(0, 4).map(({ ev }) => `
            <a class="glass" href="#/agenda/jour/${dayKey()}" style="--cat:${(CATEGORIES[ev.category] || CATEGORIES.other).color}">
              <span class="t">${ev.time || 'Journée'}</span><span>${esc(ev.title)}</span>
            </a>`).join('')}</div>`
            : `<a class="empty-card glass" href="#/agenda/jour/${dayKey()}">Rien de prévu. <b>Planifier ma journée →</b></a>`}
        </div>

        <div class="o8">
          <div class="section-head"><h3>Tes parcours</h3><a href="#/parcours">Tout voir</a></div>
          <div class="subject-mini">
            ${SUBJECTS.filter((x) => x.available).map((x) => {
              const p = subjectProgress(x);
              return `<a class="glass" href="#/sujet/${x.id}">
                <span>${x.emoji}</span><b>${x.title}</b>
                <i class="mini-bar"><i style="width:${Math.round(p.pct * 100)}%"></i></i>
                <small>${Math.round(p.pct * 100)} %</small>
              </a>`;
            }).join('')}
          </div>
        </div>
      </div>

      <aside class="home-side">
        <section class="level-card glass o2">
          <div class="lv-head"><span class="lv-badge">${lv.lv}</span><div><small>Ton niveau</small><b>Niveau ${lv.lv}</b></div><span class="lv-streak" title="Jours d’affilée">🔥 ${store.streak()}</span></div>
          <div class="progress gold"><span style="width:${Math.round(lv.pct * 100)}%"></span></div>
          <p class="small muted">${lv.inLevel} / ${daily.XP_PER_LEVEL} XP · ${store.get().xp} XP au total</p>
        </section>

        ${defi ? `<a class="defi-card glass o5 ${defi.claimed ? 'done' : ''}" href="${defi.href}">
          <div class="defi-top"><small>🎯 Défi du jour</small><span class="defi-xp">${defi.claimed ? '✓ Réussi' : `+${daily.DAILY_XP} XP`}</span></div>
          <b>${defi.lesson.title}</b>
          <em>${defi.s.emoji} ${defi.s.title} · ${defi.module.title}</em>
          <span class="defi-go">${defi.claimed ? 'Bravo, reviens demain !' : 'Relever le défi →'}</span>
        </a>` : ''}

        <section class="reward-card glass o9">
          <small>Prochaine récompense</small>
          <b>${daily.rewardName(lv.nextReward)}</b>
          <p class="small muted">Au niveau ${lv.nextReward} · encore ${toNext} XP</p>
        </section>

        ${fact ? `<a class="callout fact as-link glass o10" href="#/lecon/${fact.sid}/${fact.lid}">
          <div class="callout-head">💡 Le savais-tu ?</div>
          <div class="prose">${fact.text}</div><small class="muted">Extrait de « ${fact.module} »</small></a>` : ''}
      </aside>
    </div>`;

  wireSearch();
}

// ---------- Accueil : la citation du jour et ta progression, rien d'autre ----------
function renderHome() {
  const [quote, author] = daily.quoteOfDay();
  const lv = daily.level();
  view.innerHTML = `
    <section class="home-min">
      <p class="hm-date">${longDate(new Date()).replace(/^./, (c) => c.toUpperCase())}</p>
      <blockquote class="hm-quote"><p>« ${quote} »</p><span class="hm-rule"></span><cite>— ${author}</cite></blockquote>
      <a class="hm-progress" href="#/decouvrir" aria-label="Ta progression : niveau ${lv.lv}">
        <span class="hm-lv"><b>Niveau ${lv.lv}</b><span>${lv.inLevel} / ${daily.XP_PER_LEVEL} XP</span></span>
        <span class="progress gold"><span style="width:${Math.max(2, Math.round(lv.pct * 100))}%"></span></span>
      </a>
    </section>`;
}

// ---------- Menu ☰ ----------
function openMenu() {
  const s = lastSubject();
  const next = nextStep(s);
  const defi = daily.dailyChallenge();
  const due = store.dueReviews().length;
  const item = (href, icon, label, sub = '') => `<a href="${href}"><span class="mi-i">${icon}</span><span class="mi-t"><b>${label}</b>${sub ? `<small>${sub}</small>` : ''}</span></a>`;
  const d = $('#drawer');
  d.innerHTML = `
    <div class="drawer-backdrop" data-close></div>
    <nav class="drawer-panel" aria-label="Menu">
      <div class="drawer-head"><span class="brand-g">G</span><span class="brand-name">GENOVA</span><button class="icon-btn" data-close aria-label="Fermer le menu">✕</button></div>
      ${next ? item(next.href, '▶', 'Continuer', `${s.emoji} ${next.label}`) : ''}
      ${defi ? item(defi.href, '🎯', 'Défi du jour', defi.claimed ? '✓ Réussi aujourd’hui' : `${defi.lesson.title} · +${daily.DAILY_XP} XP`) : ''}
      ${item('#/decouvrir', '🧭', 'Découvrir', 'Objectif, défi, agenda, parcours…')}
      ${item('#/decouvrir/recherche', '🔍', 'Rechercher', 'Une leçon, un moteur, un pays')}
      <hr>
      ${item('#/parcours', '📚', 'Parcours')}
      ${item('#/revisions', '🔁', 'Révisions', due ? `${due} à faire` : '')}
      ${item('#/agenda', '📅', 'Agenda')}
      ${item('#/atelier', '🛠️', 'L’atelier mécanique')}
      ${item('#/sons', '🔊', 'Le labo des sons moteur')}
      ${item('#/profil', '👤', 'Profil et réglages')}
      <hr>
      ${item('#/', '🏠', 'Accueil')}
    </nav>`;
  d.hidden = false;
  requestAnimationFrame(() => d.classList.add('open'));
  d.querySelectorAll('[data-close]').forEach((b) => b.addEventListener('click', closeMenu));
  d.querySelector('a')?.focus({ preventScroll: true });
}
function closeMenu() {
  const d = $('#drawer');
  if (d.hidden) return;
  d.classList.remove('open');
  setTimeout(() => { d.hidden = true; d.innerHTML = ''; }, 220);
}
$('#menuBtn').addEventListener('click', openMenu);
window.addEventListener('hashchange', closeMenu);
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeMenu(); });

// ---------- Recherche (page Découvrir, Ctrl+K) ----------
let focusSearch = false;
function wireSearch() {
  const input = $('#homeSearch');
  const box = $('#searchRes');
  if (!input) return;
  let sel = -1;
  const draw = () => {
    const res = daily.search(input.value);
    sel = -1;
    box.hidden = !input.value.trim();
    box.innerHTML = res.length
      ? res.map((r) => `<a href="${r.href}"><span class="sr-emoji">${r.emoji || '📄'}</span><span class="sr-text"><b>${esc(r.title)}</b><small>${r.kind} · ${esc(r.sub || '')}</small></span></a>`).join('')
      : '<p class="sr-empty">Aucun résultat. Essaie un autre mot.</p>';
  };
  input.addEventListener('input', draw);
  input.addEventListener('focus', () => { if (input.value.trim()) box.hidden = false; });
  input.addEventListener('keydown', (e) => {
    const links = $$('a', box);
    if ((e.key === 'ArrowDown' || e.key === 'ArrowUp') && links.length) {
      e.preventDefault();
      sel = (sel + (e.key === 'ArrowDown' ? 1 : -1) + links.length) % links.length;
      links.forEach((a, i) => a.classList.toggle('sel', i === sel));
    } else if (e.key === 'Enter') {
      const a = links[Math.max(sel, 0)];
      if (a) location.hash = a.getAttribute('href');
    } else if (e.key === 'Escape') { input.value = ''; box.hidden = true; input.blur(); }
  });
  if (focusSearch) { focusSearch = false; input.focus(); }
}
document.addEventListener('click', (e) => {
  const box = $('#searchRes');
  if (box && !e.target.closest('.search')) box.hidden = true;
});
document.addEventListener('keydown', (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    if (currentRoute === 'decouvrir') $('#homeSearch')?.focus();
    else { focusSearch = true; location.hash = '#/decouvrir'; }
  }
});

// ---------- Profil ----------
function badges() {
  const st = store.get();
  const lessons = lessonsDoneAll();
  const quizzes = available().flatMap((s) => Object.values(st.progress[s.id]?.quizzes || {}));
  const streak = store.streak();
  const bilanOK = available().some((s) => s.parts.some((p) => (store.quizResult(s.id, p.bilan.id)?.best || 0) >= PASS_PCT));
  const examOK = available().some((s) => (store.quizResult(s.id, 'examen')?.best || 0) >= PASS_PCT);
  return [
    ['🌱', 'Premier pas', 'Terminer une leçon', lessons >= 1],
    ['📖', 'Studieux', 'Terminer 10 leçons', lessons >= 10],
    ['⭐', 'Maîtrise', 'Réussir un quiz de module', quizzes.some((q) => q.best >= PASS_PCT)],
    ['💯', 'Sans faute', 'Obtenir 100 % à un quiz', quizzes.some((q) => q.best === 100)],
    ['🏁', 'Bilan', 'Réussir un bilan de partie', bilanOK],
    ['🎓', 'Diplômé', 'Réussir l’examen final', examOK],
    ['🔥', 'Régulier', '3 jours de suite', streak >= 3],
    ['🚀', 'Inarrêtable', '7 jours de suite', streak >= 7],
    ['👑', 'Légende', '30 jours de suite', streak >= 30],
    ['💎', '500 XP', 'Cumuler 500 XP', st.xp >= 500],
    ['🧭', 'Curieux', 'Commencer 3 parcours différents', available().filter((s) => allLessons(s).some((x) => store.lessonDone(s.id, x.lesson.id))).length >= 3],
  ];
}

// ---------- Compte, synchronisation et rappels ----------
function ago(t) {
  const m = Math.round((Date.now() - t) / 60000);
  return m < 1 ? 'à l’instant' : m < 60 ? `il y a ${m} min` : `il y a ${Math.round(m / 60)} h`;
}

function accountPanel() {
  if (!cloud.configured()) {
    return '<div class="panel"><h3>☁️ Compte et synchronisation</h3><p class="small muted">Bientôt disponible : le serveur n’est pas encore branché.</p></div>';
  }
  const u = cloud.user();
  if (!u) {
    return `<div class="panel account">
      <h3>☁️ Ton compte</h3>
      <p class="small muted">Connecte-toi pour retrouver ta progression et ton agenda sur ton téléphone <b>et</b> ton PC, et recevoir les rappels même quand l’appli est fermée.</p>
      <form class="auth-form" data-auth novalidate>
        <label>E-mail<input type="email" name="email" autocomplete="email" required></label>
        <label>Mot de passe<input type="password" name="password" autocomplete="current-password" minlength="8" required></label>
        <div class="row-btns">
          <button class="btn primary grow" data-mode="in">Se connecter</button>
          <button class="btn ghost grow" data-mode="up">Créer un compte</button>
        </div>
        <button type="button" class="linkish" data-forgot>Mot de passe oublié ?</button>
      </form>
    </div>`;
  }
  const st = cloud.syncStatus();
  const line = st.state === 'syncing' ? '🔄 Synchronisation…'
    : st.state === 'error' ? `<span class="ko-txt">⚠️ ${esc(st.error)}</span>`
    : st.at ? `<span class="ok-txt">✅ Synchronisé ${ago(st.at)}</span>` : '';
  return `<div class="panel account">
    <h3>☁️ Ton compte</h3>
    <p class="small">Connecté : <b>${esc(u.email || '')}</b></p>
    <p class="small" data-sync-line>${line}</p>
    <div class="row-btns">
      <button class="btn ghost" data-sync>Synchroniser maintenant</button>
      <button class="btn ghost" data-logout>Se déconnecter</button>
    </div>
  </div>`;
}

function notifPanel() {
  const st = store.get();
  const perm = notify.permission();
  let body;
  if (notify.isIOS() && !notify.isStandalone()) {
    body = '<p class="small">Sur iPhone, les notifications ne marchent qu’une fois l’application <b>installée sur l’écran d’accueil</b> (voir plus bas), puis ouverte depuis son icône.</p>';
  } else if (notify.serverPush()) {
    body = `<p class="small ok-txt">✅ Rappels activés sur cet appareil, même quand l’appli est fermée.</p>
      <div class="row-btns"><button class="btn ghost" data-test-push>Envoyer une notification de test</button><button class="btn ghost" data-disable-push>Désactiver ici</button></div>`;
  } else if (perm === 'denied') {
    body = '<p class="small ko-txt">Bloquées. Réautorise-les dans les réglages du téléphone ou du navigateur.</p>';
  } else if (cloud.configured() && cloud.user() && notify.pushSupported()) {
    body = '<button class="btn primary" data-enable-push>Activer les rappels sur cet appareil</button><p class="small muted">À faire une fois sur chaque appareil (téléphone, PC).</p>';
  } else if (perm === 'unsupported') {
    body = '<p class="small">Ce navigateur ne gère pas les notifications.</p>';
  } else {
    body = `${cloud.configured() ? '<p class="small muted">Connecte-toi à ton compte (en haut) pour recevoir les rappels même quand l’appli est fermée.</p>' : ''}
      ${perm === 'granted' && st.settings.notify
        ? '<p class="small ok-txt">Rappels locaux activés (appli ouverte).</p><button class="btn ghost" data-test-notif>Tester</button>'
        : '<button class="btn ghost" data-enable-notif>Activer les rappels quand l’appli est ouverte</button>'}`;
  }
  return `<div class="panel">
    <h3>🔔 Rappels</h3>
    ${body}
    <label class="field">Rappel quotidien pour apprendre (si tu n’as encore rien fait ce jour-là)
      <input type="time" data-study value="${st.settings.studyReminder || ''}">
    </label>
    <p class="small muted">Les rappels des événements se règlent dans l’Agenda, événement par événement. Tu peux aussi les envoyer dans le calendrier du téléphone avec « Ajouter à mon calendrier ».</p>
  </div>`;
}

function wireAccount() {
  const f = view.querySelector('[data-auth]');
  if (f) {
    let mode = 'in';
    f.querySelectorAll('[data-mode]').forEach((b) => b.addEventListener('click', () => { mode = b.dataset.mode; }));
    const setBusy = (busy) => f.querySelectorAll('button').forEach((b) => { b.disabled = busy; });
    f.addEventListener('submit', async (e) => {
      e.preventDefault();
      const email = f.elements.email.value.trim();
      const password = f.elements.password.value;
      if (!email || !password) { toast('Remplis l’e-mail et le mot de passe'); return; }
      if (mode === 'up' && password.length < 8) { toast('Mot de passe : 8 caractères minimum'); return; }
      setBusy(true);
      try {
        if (mode === 'up') {
          const r = await cloud.signUp(email, password);
          if (r === 'confirm') {
            toast('Compte créé ! Ouvre l’e-mail reçu pour confirmer ton adresse, puis connecte-toi ici.');
            setBusy(false);
            return;
          }
        } else {
          await cloud.signIn(email, password);
        }
        toast('Connecté ✅');
        await cloud.syncNow();
        renderProfile();
      } catch (err) {
        toast(err.message);
        setBusy(false);
      }
    });
    f.querySelector('[data-forgot]').addEventListener('click', async () => {
      const email = f.elements.email.value.trim();
      if (!email) { toast('Écris d’abord ton e-mail'); return; }
      try { await cloud.resetPassword(email); toast('E-mail de réinitialisation envoyé'); } catch (err) { toast(err.message); }
    });
  }
  view.querySelector('[data-sync]')?.addEventListener('click', async () => { await cloud.syncNow(); renderProfile(); });
  view.querySelector('[data-logout]')?.addEventListener('click', async () => {
    if (!confirm('Te déconnecter ? Tes données restent sur cet appareil et dans ton compte.')) return;
    if (notify.serverPush()) await notify.disablePush().catch(() => {});
    await cloud.signOut();
    toast('Déconnecté');
    renderProfile();
  });
}
function renderProfile() {
  const st = store.get();
  const lessons = lessonsDoneAll();
  const days = Object.values(st.activity).filter((a) => a.minutes > 0 || a.xp > 0).length;
  const week = [6, 5, 4, 3, 2, 1, 0].map((i) => {
    const d = addDays(new Date(), -i);
    return { label: ['D', 'L', 'M', 'M', 'J', 'V', 'S'][d.getDay()], min: st.activity[dayKey(d)]?.minutes || 0 };
  });
  const maxMin = Math.max(DAILY_GOAL_MIN, ...week.map((w) => w.min));
  view.innerHTML = `
    <section class="intro"><h2>Ton profil</h2></section>
    ${accountPanel()}
    <div class="stats-grid four">
      <div class="stat"><b>${st.xp}</b><small>XP</small></div>
      <div class="stat"><b>${store.streak()}</b><small>jours de suite</small></div>
      <div class="stat"><b>${lessons}</b><small>leçons</small></div>
      <div class="stat"><b>${days}</b><small>jours actifs</small></div>
    </div>

    <div class="panel">
      <h3>Tes 7 derniers jours</h3>
      <div class="week-chart">
        ${week.map((w) => `<div class="wc-col"><div class="wc-bar ${w.min >= DAILY_GOAL_MIN ? 'goal' : ''}" style="height:${Math.max(3, (w.min / maxMin) * 100)}%" title="${Math.round(w.min)} min"></div><span>${w.label}</span></div>`).join('')}
      </div>
      <p class="small muted">En minutes d’apprentissage. Les barres pleines ont atteint l’objectif de ${DAILY_GOAL_MIN} min.</p>
    </div>

    <div class="panel">
      <h3>Badges</h3>
      <div class="badges">${badges().map(([e, n, d, ok]) => `<div class="badge ${ok ? 'on' : ''}" title="${d}"><span>${e}</span><b>${n}</b><small>${d}</small></div>`).join('')}</div>
    </div>

${notifPanel()}

    <div class="panel">
      <h3>📱 Installer sur iPhone</h3>
      <ol class="small steps">
        <li>Ouvre ce site dans <b>Safari</b>.</li>
        <li>Touche le bouton <b>Partager</b> (le carré avec une flèche vers le haut).</li>
        <li>Choisis <b>« Sur l’écran d’accueil »</b>, puis <b>Ajouter</b>.</li>
        <li>Ouvre l’app depuis la nouvelle icône, puis active les notifications ici.</li>
      </ol>
      <p class="small muted">Sur PC (Chrome ou Edge) : clique sur l’icône d’installation à droite de la barre d’adresse.</p>
    </div>

    <div class="panel">
      <h3>💾 Sauvegarde manuelle</h3>
      <p class="small muted">Un fichier de secours de toutes tes données, à garder ou à importer sur un autre appareil.</p>
      <div class="row-btns">
        <button class="btn ghost" data-export>Exporter mes données</button>
        <label class="btn ghost">Importer<input type="file" accept="application/json,.json" data-import hidden></label>
      </div>
    </div>

    <div class="panel danger">
      <button class="btn danger-ghost" data-reset>Tout réinitialiser</button>
    </div>
    <p class="center small muted">${APP_NAME} · version 2</p>`;

  wireAccount();
  view.querySelector('[data-enable-push]')?.addEventListener('click', async (e) => {
    e.target.disabled = true;
    try { await notify.enablePush(); toast('Rappels activés sur cet appareil 🔔'); } catch (err) { toast(err.message); }
    renderProfile();
  });
  view.querySelector('[data-disable-push]')?.addEventListener('click', async () => {
    await notify.disablePush(); toast('Rappels désactivés sur cet appareil'); renderProfile();
  });
  view.querySelector('[data-test-push]')?.addEventListener('click', async (e) => {
    e.target.disabled = true;
    try {
      const r = await cloud.callFunction('send-reminders', { test: true });
      toast(r.sent ? 'Notification envoyée : elle arrive dans quelques secondes' : 'Aucun appareil abonné trouvé');
    } catch (err) { toast(err.message); }
    e.target.disabled = false;
  });
  view.querySelector('[data-enable-notif]')?.addEventListener('click', async () => {
    const r = await notify.enable();
    toast(r === 'granted' ? 'Notifications activées' : 'Notifications non autorisées');
    renderProfile();
  });
  view.querySelector('[data-test-notif]')?.addEventListener('click', () => notify.show('Test réussi ✅', 'Les notifications fonctionnent sur cet appareil.', './#/profil'));
  view.querySelector('[data-study]').addEventListener('change', (e) => {
    store.update((x) => { x.settings.studyReminder = e.target.value; });
    toast(e.target.value ? `Rappel réglé à ${e.target.value}` : 'Rappel désactivé');
  });
  view.querySelector('[data-export]').addEventListener('click', () => {
    const blob = new Blob([store.exportJSON()], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `sauvegarde-${dayKey()}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 5000);
  });
  view.querySelector('[data-import]').addEventListener('change', async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (!confirm('Remplacer les données de cet appareil par celles du fichier ?')) return;
    try { store.importJSON(await file.text()); toast('Données importées'); renderProfile(); } catch { toast('Fichier invalide'); }
  });
  view.querySelector('[data-reset]').addEventListener('click', () => {
    if (confirm('Effacer toute ta progression et ton agenda sur cet appareil ? C’est irréversible.')) {
      store.resetAll(); toast('Tout a été réinitialisé'); renderProfile();
    }
  });
}

// ---------- Navigation ----------
let currentRoute = '';

function route() {
  flushTimer();
  const parts = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean).map(decodeURIComponent);
  const [r = '', a, b, c] = parts;
  currentRoute = r;
  if (isLearning(r)) learnStart = Date.now();

  let theme = 'home', title = APP_NAME, back = '', tab = r || 'home';
  if (['sujet', 'module', 'lecon', 'quiz'].includes(r) && getSubject(a)?.available) localStorage.setItem('lastSubject', a);
  const subjTheme = (sid) => getSubject(sid)?.theme || 'home';
  view.onclick = null;

  switch (r) {
    case '': renderHome(); break;
    case 'decouvrir': title = 'Découvrir'; tab = 'home'; if (a === 'recherche') focusSearch = true; renderDiscover(); break;
    case 'parcours': title = 'Parcours'; renderParcours(view); break;
    case 'sujet': theme = subjTheme(a); title = getSubject(a)?.title || ''; back = '#/parcours'; tab = 'parcours'; renderSubject(view, a); break;
    case 'module': theme = subjTheme(a); title = getSubject(a)?.title || ''; back = `#/sujet/${a}`; tab = 'parcours'; renderModule(view, a, b); break;
    case 'lecon': theme = subjTheme(a); tab = 'parcours'; renderLesson(view, a, b); break;
    case 'quiz': theme = subjTheme(a); tab = 'parcours'; renderQuiz(view, a, b, c); break;
    case 'revisions': title = 'Révisions'; renderReviews(view); break;
    case 'revision': tab = 'revisions'; renderReviewSession(view, a); break;
    case 'agenda': theme = 'agenda'; title = 'Agenda'; renderAgenda(view, a, b && /^\d{4}-\d{2}-\d{2}$/.test(b) ? b : dayKey()); break;
    case 'profil': title = 'Profil'; renderProfile(); break;
    case 'sons': theme = 'auto'; title = 'Le labo des sons'; back = '#/sujet/auto'; tab = 'parcours'; renderSoundLab(view); break;
    case 'atelier': theme = 'auto'; title = 'L’atelier'; back = a ? '#/atelier' : '#/sujet/auto'; tab = 'parcours'; renderAtelier(view, a, b); break;
    case 'simulation': theme = 'soc'; title = 'Simulation d’attaque'; back = '#/sujet/cyberdef'; tab = 'parcours'; renderSimulation(view); break;
    case 'outil':
      tab = 'parcours';
      if (a === 'cyber') { theme = 'cyber'; title = 'Boîte à outils'; back = '#/sujet/cyber'; renderToolCyber(view, b || 'lien'); }
      else { theme = 'auto'; title = 'Fiches moteurs'; back = '#/sujet/auto'; renderToolMoteurs(view); }
      break;
    default: location.hash = '#/'; return;
  }

  document.documentElement.dataset.theme = theme;
  document.body.classList.toggle('focus', isLearning(r));
  document.body.classList.toggle('is-home', r === '');
  document.body.classList.toggle('is-wide', r === 'decouvrir');
  $('#topTitle').textContent = title;
  const bb = $('#backBtn');
  bb.hidden = !back;
  bb.onclick = () => { location.hash = back; };
  $$('#tabbar a').forEach((el) => el.classList.toggle('active', el.dataset.tab === tab));
  const meta = document.querySelector('meta[name="theme-color"]');
  meta.content = getComputedStyle(document.documentElement).getPropertyValue('--bg').trim() || '#0f0e1a';
  renderTopStats();
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', route);

// Après une synchronisation, on met à jour l'écran (sauf en pleine leçon, quiz ou formulaire).
window.addEventListener('store-change', (e) => {
  if (e.detail?.fromSync && !isLearning(currentRoute) && document.querySelector('#modal').hidden
    && !view.querySelector('[data-auth]')) route();
});
window.addEventListener('cloud-status', () => {
  if (currentRoute === 'profil' && view.querySelector('[data-sync-line]')) renderProfile();
});

(async () => {
  if (await cloud.consumeHashTokens()) toast('Adresse confirmée : tu es connecté ✅');
  route();
  notify.startScheduler();
  cloud.startSync();
})();

if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('sw.js').catch((e) => console.warn('Service worker non enregistré', e));
}
