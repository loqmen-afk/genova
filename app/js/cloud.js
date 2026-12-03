// Compte et synchronisation avec Supabase, sans bibliothèque externe (appels REST directs).
// - Connexion par e-mail + mot de passe (le mot de passe ne passe que vers Supabase).
// - Les données de l'appli sont stockées dans une ligne par utilisateur (table user_state),
//   protégée par des règles d'accès : chacun ne voit que ses propres données.
import { SUPABASE_URL, SUPABASE_KEY } from './config.js';
import * as store from './store.js';

const SKEY = 'cloud-session';
let session = null;
try { session = JSON.parse(localStorage.getItem(SKEY) || 'null'); } catch { session = null; }

export const configured = () => !!(SUPABASE_URL && SUPABASE_KEY);
export const user = () => session?.user || null;

let status = { state: 'idle', at: 0, error: '' };
export const syncStatus = () => status;
const setStatus = (s) => { status = { ...status, ...s }; window.dispatchEvent(new CustomEvent('cloud-status')); };

// ---------- Messages d'erreur en français ----------
function frError(j, fallback) {
  const m = `${j?.error_description || j?.msg || j?.message || j?.error || ''}`.toLowerCase();
  if (m.includes('invalid login')) return 'E-mail ou mot de passe incorrect.';
  if (m.includes('email not confirmed')) return 'Confirme d’abord ton adresse en cliquant sur le lien reçu par e-mail.';
  if (m.includes('already registered') || m.includes('already been registered')) return 'Un compte existe déjà avec cet e-mail : connecte-toi.';
  if (m.includes('password should') || m.includes('weak')) return 'Mot de passe trop faible : au moins 8 caractères, avec lettres et chiffres.';
  if (m.includes('rate limit')) return 'Trop de tentatives ou d’e-mails envoyés : réessaie un peu plus tard.';
  if (m.includes('invalid email') || m.includes('unable to validate email')) return 'Adresse e-mail invalide.';
  if (m.includes('signups not allowed')) return 'Les inscriptions sont fermées sur ce projet.';
  return fallback || 'Une erreur est survenue. Vérifie ta connexion Internet.';
}

async function authCall(path, body, method = 'POST', tokenOverride) {
  const r = await fetch(`${SUPABASE_URL}/auth/v1/${path}`, {
    method,
    headers: { apikey: SUPABASE_KEY, 'Content-Type': 'application/json', ...(tokenOverride ? { Authorization: `Bearer ${tokenOverride}` } : {}) },
    body: body ? JSON.stringify(body) : undefined,
  });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(frError(j));
  return j;
}

function setSession(j) {
  session = {
    access_token: j.access_token,
    refresh_token: j.refresh_token,
    expires_at: Math.floor(Date.now() / 1000) + (j.expires_in || 3600),
    user: { id: j.user?.id || session?.user?.id, email: j.user?.email || session?.user?.email },
  };
  localStorage.setItem(SKEY, JSON.stringify(session));
}

function clearSession() {
  session = null;
  localStorage.removeItem(SKEY);
}

// ---------- Compte ----------
export async function signUp(email, password) {
  const j = await authCall('signup', { email, password });
  if (j.access_token) { setSession(j); return 'connected'; }
  return 'confirm'; // un e-mail de confirmation a été envoyé
}

export async function signIn(email, password) {
  setSession(await authCall('token?grant_type=password', { email, password }));
}

export async function resetPassword(email) {
  await authCall('recover', { email });
}

export async function signOut() {
  const t = session?.access_token;
  clearSession();
  if (t) authCall('logout', null, 'POST', t).catch(() => {});
}

// Lien de confirmation d'e-mail : Supabase renvoie vers l'appli avec les jetons dans l'adresse.
export async function consumeHashTokens() {
  const h = location.hash;
  if (!h.includes('access_token=')) return false;
  const p = new URLSearchParams(h.replace(/^#\/?/, ''));
  const access = p.get('access_token'), refresh = p.get('refresh_token');
  history.replaceState(null, '', location.pathname + '#/profil');
  if (!access || !refresh) return false;
  try {
    const u = await authCall('user', null, 'GET', access);
    setSession({ access_token: access, refresh_token: refresh, expires_in: Number(p.get('expires_in')) || 3600, user: u });
    return true;
  } catch { return false; }
}

async function token() {
  if (!session) return null;
  if (session.expires_at - 60 < Date.now() / 1000) {
    try {
      setSession(await authCall('token?grant_type=refresh_token', { refresh_token: session.refresh_token }));
    } catch (e) {
      // Hors connexion : on garde la session et on réessaiera plus tard.
      if (!navigator.onLine) return null;
      clearSession();
      setStatus({ state: 'error', error: 'Ta session a expiré : reconnecte-toi.' });
      return null;
    }
  }
  return session.access_token;
}

async function rest(path, opts = {}) {
  const t = await token();
  if (!t) throw new Error('Non connecté');
  const r = await fetch(`${SUPABASE_URL}/rest/v1/${path}`, {
    ...opts,
    keepalive: !!opts.keepalive,
    headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${t}`, 'Content-Type': 'application/json', ...(opts.headers || {}) },
  });
  if (!r.ok) throw new Error(frError(await r.json().catch(() => ({})), `Erreur serveur (${r.status})`));
  return r.status === 204 ? null : r.json().catch(() => null);
}

// Appelle la fonction serveur (ex : notification de test).
export async function callFunction(name, body) {
  const t = await token();
  const r = await fetch(`${SUPABASE_URL}/functions/v1/${name}`, {
    method: 'POST',
    headers: { apikey: SUPABASE_KEY, 'Content-Type': 'application/json', ...(t ? { Authorization: `Bearer ${t}` } : {}) },
    body: JSON.stringify(body || {}),
  });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(j.error || `Erreur serveur (${r.status})`);
  return j;
}

// ---------- Notifications push ----------
export async function saveSubscription(sub) {
  const j = sub.toJSON();
  await rest('push_subscriptions?on_conflict=endpoint', {
    method: 'POST',
    headers: { Prefer: 'resolution=merge-duplicates,return=minimal' },
    body: JSON.stringify({ user_id: user().id, endpoint: j.endpoint, p256dh: j.keys.p256dh, auth: j.keys.auth, user_agent: navigator.userAgent.slice(0, 200) }),
  });
}

export async function deleteSubscription(endpoint) {
  await rest(`push_subscriptions?endpoint=eq.${encodeURIComponent(endpoint)}`, { method: 'DELETE' });
}

// ---------- Fusion des données ----------
// Progression, XP et activité ne font que grandir : on garde le meilleur des deux côtés.
// Agenda : la version modifiée le plus récemment gagne. Le reste : la version la plus récente.
export function merge(local, remote) {
  if (!remote) return local;
  const newer = (local.updatedAt || 0) >= (remote.updatedAt || 0) ? local : remote;
  const out = JSON.parse(JSON.stringify(newer));

  out.xp = Math.max(local.xp || 0, remote.xp || 0);

  out.activity = {};
  for (const k of new Set([...Object.keys(local.activity || {}), ...Object.keys(remote.activity || {})])) {
    const a = local.activity?.[k] || {}, b = remote.activity?.[k] || {};
    out.activity[k] = { minutes: Math.max(a.minutes || 0, b.minutes || 0), xp: Math.max(a.xp || 0, b.xp || 0) };
  }

  out.progress = {};
  for (const sid of new Set([...Object.keys(local.progress || {}), ...Object.keys(remote.progress || {})])) {
    const a = local.progress?.[sid] || { lessons: {}, quizzes: {} };
    const b = remote.progress?.[sid] || { lessons: {}, quizzes: {} };
    const lessons = { ...b.lessons, ...a.lessons };
    for (const [id, d] of Object.entries(b.lessons || {})) if (!lessons[id] || d < lessons[id]) lessons[id] = d;
    const quizzes = {};
    for (const qid of new Set([...Object.keys(a.quizzes || {}), ...Object.keys(b.quizzes || {})])) {
      const x = a.quizzes?.[qid], y = b.quizzes?.[qid];
      quizzes[qid] = !x ? y : !y ? x : { best: Math.max(x.best, y.best), last: (newer === local ? x : y).last, attempts: Math.max(x.attempts, y.attempts) };
    }
    out.progress[sid] = { lessons, quizzes };
  }

  const agenda = (local.agendaAt || 0) >= (remote.agendaAt || 0) ? local : remote;
  out.events = agenda.events || [];
  out.eventDone = agenda.eventDone || {};
  out.agendaAt = Math.max(local.agendaAt || 0, remote.agendaAt || 0);

  out.notified = { ...(remote.notified || {}), ...(local.notified || {}) };
  // Défi du jour : s'il a été réussi sur un appareil, il l'est partout (pas de double bonus).
  const claimed = [local.dailyClaimed, remote.dailyClaimed].filter(Boolean).sort().pop();
  if (claimed) out.dailyClaimed = claimed;
  out.updatedAt = Math.max(local.updatedAt || 0, remote.updatedAt || 0);
  return out;
}

// ---------- Synchronisation ----------
let pushTimer = null;
let syncing = null;

async function pushNow(keepalive = false) {
  clearTimeout(pushTimer);
  pushTimer = null;
  if (!user()) return;
  const data = { ...store.get(), settings: { ...store.get().settings, tz: Intl.DateTimeFormat().resolvedOptions().timeZone } };
  await rest('user_state?on_conflict=user_id', {
    method: 'POST',
    keepalive,
    headers: { Prefer: 'resolution=merge-duplicates,return=minimal' },
    body: JSON.stringify({ user_id: user().id, data, updated_at: new Date().toISOString() }),
  });
}

export function syncNow() {
  if (!configured() || !user()) return Promise.resolve();
  if (syncing) return syncing;
  setStatus({ state: 'syncing', error: '' });
  syncing = (async () => {
    try {
      const rows = await rest(`user_state?select=data&user_id=eq.${user().id}`);
      const remote = rows?.[0]?.data || null;
      const merged = merge(store.get(), remote);
      if (JSON.stringify(merged) !== JSON.stringify(store.get())) store.replace(merged);
      await pushNow();
      setStatus({ state: 'ok', at: Date.now(), error: '' });
    } catch (e) {
      setStatus({ state: 'error', error: navigator.onLine ? e.message : 'Hors connexion : la synchronisation reprendra plus tard.' });
    } finally {
      syncing = null;
    }
  })();
  return syncing;
}

export function startSync() {
  if (!configured()) return;
  // Envoi automatique quelques secondes après chaque changement fait sur cet appareil.
  window.addEventListener('store-change', (e) => {
    if (e.detail?.fromSync || !user()) return;
    clearTimeout(pushTimer);
    pushTimer = setTimeout(() => pushNow().then(() => setStatus({ state: 'ok', at: Date.now(), error: '' })).catch(() => {}), 3000);
  });
  // Récupération à l'ouverture, au retour sur l'appli et toutes les 2 minutes.
  document.addEventListener('visibilitychange', () => {
    if (!user()) return;
    if (document.hidden) { if (pushTimer) pushNow(true).catch(() => {}); } else syncNow();
  });
  window.addEventListener('online', () => syncNow());
  setInterval(() => { if (!document.hidden) syncNow(); }, 120000);
  syncNow();
}
