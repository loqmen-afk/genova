// Données de l'utilisateur, enregistrées sur l'appareil (localStorage).
// Tout passe par ce module : il suffira de lui ajouter la synchronisation Supabase
// pour que le téléphone et le PC partagent les mêmes données.
import { REVIEW_DELAYS, XP } from './config.js';

const KEY = 'app-data-v1';

const blank = () => ({
  version: 1,
  xp: 0,
  activity: {},       // { 'AAAA-MM-JJ': { minutes, xp } }
  progress: {},       // { sujet: { lessons: { id: date }, quizzes: { id: { best, last, attempts } } } }
  review: {},         // { 'sujet:question': { box, due, wrong } }
  events: [],         // agenda
  eventDone: {},      // { 'idEvenement|AAAA-MM-JJ': true }
  notified: {},       // rappels déjà envoyés
  settings: { notify: false, push: false, defaultReminder: 10, studyReminder: '' },
  agendaAt: 0,        // dernière modification de l'agenda (pour la synchronisation)
  updatedAt: 0,
});

let state = load();

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return blank();
    return { ...blank(), ...JSON.parse(raw) };
  } catch {
    return blank();
  }
}

function save() {
  state.updatedAt = Date.now();
  localStorage.setItem(KEY, JSON.stringify(state));
  window.dispatchEvent(new CustomEvent('store-change', { detail: { fromSync: false } }));
}

// Remplace les données par la version fusionnée venant du serveur (sans relancer d'envoi).
export function replace(data) {
  state = { ...blank(), ...data };
  localStorage.setItem(KEY, JSON.stringify(state));
  window.dispatchEvent(new CustomEvent('store-change', { detail: { fromSync: true } }));
}

export const get = () => state;
export function update(fn) { fn(state); save(); }

// ---------- Dates ----------
export const pad = (n) => String(n).padStart(2, '0');
export const dayKey = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
export const parseDay = (k) => { const [y, m, d] = k.split('-').map(Number); return new Date(y, m - 1, d); };
export const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };

// ---------- Activité, XP, série ----------
function todayAct() {
  const k = dayKey();
  state.activity[k] ||= { minutes: 0, xp: 0 };
  return state.activity[k];
}

export function addXP(n) {
  update((s) => { s.xp += n; todayAct().xp += n; });
}

export function addMinutes(min) {
  if (min <= 0) return;
  update(() => { todayAct().minutes = Math.round((todayAct().minutes + min) * 10) / 10; });
}

export const minutesToday = () => (state.activity[dayKey()]?.minutes) || 0;

const active = (k) => { const a = state.activity[k]; return a && (a.minutes > 0 || a.xp > 0); };

export function streak() {
  let d = new Date();
  if (!active(dayKey(d))) d = addDays(d, -1); // la série n'est pas perdue tant que la journée n'est pas finie
  let n = 0;
  while (active(dayKey(d))) { n++; d = addDays(d, -1); }
  return n;
}

export const activeToday = () => active(dayKey());

// ---------- Progression ----------
function subj(sid) {
  state.progress[sid] ||= { lessons: {}, quizzes: {} };
  return state.progress[sid];
}

export const lessonDone = (sid, lid) => !!state.progress[sid]?.lessons[lid];
export const quizResult = (sid, qid) => state.progress[sid]?.quizzes[qid] || null;

export function markLesson(sid, lid) {
  const first = !lessonDone(sid, lid);
  update(() => { subj(sid).lessons[lid] = dayKey(); });
  if (first) addXP(XP.lesson);
  return first;
}

export function recordQuiz(sid, qid, pct) {
  update(() => {
    const q = subj(sid).quizzes[qid] ||= { best: 0, last: 0, attempts: 0 };
    q.best = Math.max(q.best, pct);
    q.last = pct;
    q.attempts++;
  });
}

// ---------- Répétition espacée ----------
export function recordAnswer(key, correct, inReview = false) {
  update((s) => {
    const r = s.review[key];
    if (!correct) {
      s.review[key] = { box: 0, due: dayKey(), wrong: (r?.wrong || 0) + 1 };
    } else if (r) {
      // On ne fait avancer la question qu'une fois par jour, pendant les révisions.
      if (inReview || r.due <= dayKey()) {
        const box = r.box + 1;
        if (box >= REVIEW_DELAYS.length) delete s.review[key];
        else s.review[key] = { ...r, box, due: dayKey(addDays(new Date(), REVIEW_DELAYS[box])) };
      }
    }
  });
}

export const dueReviews = () =>
  Object.entries(state.review).filter(([, r]) => r.due <= dayKey()).map(([k]) => k);

// ---------- Sauvegarde / restauration ----------
export const exportJSON = () => JSON.stringify(state, null, 2);

export function importJSON(text) {
  const data = JSON.parse(text);
  if (typeof data !== 'object' || data.version !== 1) throw new Error('Fichier non reconnu');
  state = { ...blank(), ...data };
  save();
}

export function resetAll() {
  state = blank();
  save();
}
