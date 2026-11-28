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
    <span class="chip" title="Jours d’affilée">🔥 ${store.streak()}</span>
    <span class="chip" title="Points d’expérience">⭐ ${store.get().xp}</span>`;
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

function renderHome() {
  const min = store.minutesToday();
  const s = lastSubject();
  const next = nextStep(s);
  const due = store.dueReviews().length;
  const today = occurrencesOn(dayKey()).filter((o) => !o.done);
  const facts = allFacts();
  const fact = facts[Math.floor(Math.random() * facts.length)];
  const streak = store.streak();

  view.innerHTML = `
    <section class="greet">
      <h2>${greeting()} 👋</h2>
      <p class="muted">${longDate(new Date()).replace(/^./, (c) => c.toUpperCase())}</p>
    </section>

    <section class="today-card">
      ${ring(min / DAILY_GOAL_MIN, Math.floor(min), 'min')}
      <div>
        <b>${min >= DAILY_GOAL_MIN ? 'Objectif du jour atteint 🎯' : `Objectif du jour : ${DAILY_GOAL_MIN} min`}</b>
        <p class="muted small">${min >= DAILY_GOAL_MIN ? 'Tu peux continuer autant que tu veux.' : 'Un repère, pas une limite : apprends à ton rythme.'}</p>
        <p class="small">🔥 ${streak ? `${plural(streak, 'jour', 'jours')} de suite` : 'Commence une série aujourd’hui !'}</p>
      </div>
    </section>

    ${next ? `<a class="continue-card" data-theme="${s.theme}" href="${next.href}">
      <span class="cc-emoji">${s.emoji}</span>
      <span class="cc-text"><small>Continuer · ${s.title}</small><b>${next.label}</b><em>${next.sub}</em></span>
      <span class="cc-play">▶</span>
    </a>` : ''}

    ${due ? `<a class="quiz-card" href="#/revision/due"><span class="qc-emoji">🔁</span><span><b>${plural(due, 'question', 'questions')} à réviser</b><small>Quelques minutes pour ne rien oublier</small></span><span class="chev">›</span></a>` : ''}

    <div class="section-head"><h3>Aujourd’hui dans ton agenda</h3><a href="#/agenda/jour/${dayKey()}">Tout voir</a></div>
    ${today.length ? `<div class="mini-ev">${today.slice(0, 4).map(({ ev }) => `
      <a href="#/agenda/jour/${dayKey()}" style="--cat:${(CATEGORIES[ev.category] || CATEGORIES.other).color}">
        <span class="t">${ev.time || 'Journée'}</span><span>${esc(ev.title)}</span>
      </a>`).join('')}</div>`
      : `<a class="empty-card" href="#/agenda/jour/${dayKey()}">Rien de prévu. <b>Planifier ma journée →</b></a>`}

    ${fact ? `<div class="section-head"><h3>Le savais-tu ?</h3></div>
    <a class="callout fact as-link" href="#/lecon/${fact.sid}/${fact.lid}"><div class="prose">${fact.text}</div><small class="muted">Extrait de « ${fact.module} »</small></a>` : ''}

    <div class="section-head"><h3>Tes parcours</h3><a href="#/parcours">Tout voir</a></div>
    <div class="subject-mini">
      ${SUBJECTS.map((x) => {
        const p = x.available ? subjectProgress(x) : null;
        return `<a href="${x.available ? `#/sujet/${x.id}` : '#/parcours'}" data-theme="${x.theme}" class="${x.available ? '' : 'locked'}">
          <span>${x.emoji}</span><b>${x.title}</b><small>${p ? `${Math.round(p.pct * 100)} %` : 'Bientôt'}</small>
        </a>`;
      }).join('')}
    </div>`;
}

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

function renderProfile() {
  const st = store.get();
  const lessons = lessonsDoneAll();
  const days = Object.values(st.activity).filter((a) => a.minutes > 0 || a.xp > 0).length;
  const week = [6, 5, 4, 3, 2, 1, 0].map((i) => {
    const d = addDays(new Date(), -i);
    return { label: ['D', 'L', 'M', 'M', 'J', 'V', 'S'][d.getDay()], min: st.activity[dayKey(d)]?.minutes || 0 };
  });
  const maxMin = Math.max(DAILY_GOAL_MIN, ...week.map((w) => w.min));
  const perm = notify.permission();
  const ios = notify.isIOS();

  view.innerHTML = `
    <section class="intro"><h2>Ton profil</h2></section>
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

    <div class="panel">
      <h3>🔔 Notifications</h3>
      ${perm === 'unsupported' ? `<p class="small">${ios && !notify.isStandalone()
        ? 'Sur iPhone, les notifications ne marchent qu’une fois l’application installée sur l’écran d’accueil (voir plus bas).'
        : 'Ce navigateur ne gère pas les notifications.'}</p>`
      : perm === 'granted' && st.settings.notify ? `<p class="small ok-txt">Activées sur cet appareil.</p><button class="btn ghost" data-test-notif>Envoyer une notification de test</button>`
      : perm === 'denied' ? '<p class="small ko-txt">Bloquées. Réautorise-les dans les réglages du navigateur ou du téléphone.</p>'
      : '<button class="btn primary" data-enable-notif>Activer les notifications</button>'}
      <label class="field">Rappel quotidien pour apprendre
        <input type="time" data-study value="${st.settings.studyReminder || ''}">
      </label>
      <p class="small muted">Pour l’instant, les rappels partent quand l’application est ouverte. Sur iPhone, une app web en arrière-plan est mise en pause. Pour être sûr d’être prévenu, utilise <b>« Ajouter à mon calendrier »</b> dans l’Agenda : le calendrier de l’iPhone gérera les alarmes. Les vrais rappels « app fermée » arriveront avec la synchronisation.</p>
    </div>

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
      <h3>☁️ Synchronisation téléphone ⇄ PC</h3>
      <p class="small">Bientôt : connexion à ton compte pour retrouver la même progression et le même agenda partout. En attendant, tu peux transférer tes données avec une sauvegarde :</p>
      <div class="row-btns">
        <button class="btn ghost" data-export>Exporter mes données</button>
        <label class="btn ghost">Importer<input type="file" accept="application/json,.json" data-import hidden></label>
      </div>
    </div>

    <div class="panel danger">
      <button class="btn danger-ghost" data-reset>Tout réinitialiser</button>
    </div>
    <p class="center small muted">${APP_NAME} · version 1</p>`;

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
    case 'parcours': title = 'Parcours'; renderParcours(view); break;
    case 'sujet': theme = subjTheme(a); title = getSubject(a)?.title || ''; back = '#/parcours'; tab = 'parcours'; renderSubject(view, a); break;
    case 'module': theme = subjTheme(a); title = getSubject(a)?.title || ''; back = `#/sujet/${a}`; tab = 'parcours'; renderModule(view, a, b); break;
    case 'lecon': theme = subjTheme(a); tab = 'parcours'; renderLesson(view, a, b); break;
    case 'quiz': theme = subjTheme(a); tab = 'parcours'; renderQuiz(view, a, b, c); break;
    case 'revisions': title = 'Révisions'; renderReviews(view); break;
    case 'revision': tab = 'revisions'; renderReviewSession(view, a); break;
    case 'agenda': theme = 'agenda'; title = 'Agenda'; renderAgenda(view, a, b && /^\d{4}-\d{2}-\d{2}$/.test(b) ? b : dayKey()); break;
    case 'profil': title = 'Profil'; renderProfile(); break;
    default: location.hash = '#/'; return;
  }

  document.documentElement.dataset.theme = theme;
  document.body.classList.toggle('focus', isLearning(r));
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
route();
notify.startScheduler();

if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('sw.js').catch((e) => console.warn('Service worker non enregistré', e));
}
