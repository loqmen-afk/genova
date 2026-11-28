// Notifications.
// - Avec un compte connecté et le push activé : c'est le serveur (Supabase) qui envoie les rappels,
//   même quand l'application est fermée, y compris sur iPhone (appli installée, iOS 16.4+).
// - Sinon : rappels locaux, envoyés seulement quand l'application est ouverte.
import * as store from './store.js';
import { dayKey, addDays } from './store.js';
import { occurrencesOn } from './agenda.js';
import { VAPID_PUBLIC_KEY } from './config.js';
import * as cloud from './cloud.js';

export const pushSupported = () => 'PushManager' in window && 'serviceWorker' in navigator && !!VAPID_PUBLIC_KEY;
// Le serveur gère-t-il les rappels pour cet appareil ?
export const serverPush = () => !!store.get().settings.push && !!cloud.user() && permission() === 'granted';

function b64ToBytes(b64) {
  const pad = '='.repeat((4 - (b64.length % 4)) % 4);
  const raw = atob((b64 + pad).replace(/-/g, '+').replace(/_/g, '/'));
  return Uint8Array.from(raw, (c) => c.charCodeAt(0));
}

// Active les rappels envoyés par le serveur sur cet appareil.
export async function enablePush() {
  if (!pushSupported()) throw new Error('Cet appareil ne gère pas les notifications push. Sur iPhone : installe d’abord l’appli sur l’écran d’accueil.');
  if (!cloud.user()) throw new Error('Connecte-toi d’abord à ton compte.');
  const res = await Notification.requestPermission();
  if (res !== 'granted') throw new Error('Notifications refusées. Autorise-les dans les réglages du téléphone ou du navigateur.');
  const reg = await navigator.serviceWorker.ready;
  let sub = await reg.pushManager.getSubscription();
  if (!sub) sub = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: b64ToBytes(VAPID_PUBLIC_KEY) });
  await cloud.saveSubscription(sub);
  store.update((s) => { s.settings.notify = true; s.settings.push = true; });
  await cloud.syncNow();
}

export async function disablePush() {
  try {
    const reg = await navigator.serviceWorker.ready;
    const sub = await reg.pushManager.getSubscription();
    if (sub) {
      if (cloud.user()) await cloud.deleteSubscription(sub.endpoint).catch(() => {});
      await sub.unsubscribe();
    }
  } finally {
    store.update((s) => { s.settings.push = false; });
  }
}

export const supported = () => 'Notification' in window && 'serviceWorker' in navigator;
export const permission = () => (supported() ? Notification.permission : 'unsupported');

export const isIOS = () => /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
export const isStandalone = () => window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;

export async function enable() {
  if (!supported()) return 'unsupported';
  const res = await Notification.requestPermission();
  store.update((s) => { s.settings.notify = res === 'granted'; });
  if (res === 'granted') check();
  return res;
}

export async function show(title, body, url = './#/agenda') {
  if (permission() !== 'granted') return false;
  try {
    const reg = await navigator.serviceWorker.ready;
    await reg.showNotification(title, { body, icon: 'icons/icon-192.png', badge: 'icons/icon-192.png', data: { url }, tag: title + body });
  } catch {
    new Notification(title, { body, icon: 'icons/icon-192.png' });
  }
  return true;
}

function check() {
  const s = store.get();
  if (!s.settings.notify || permission() !== 'granted' || serverPush()) return;
  const now = Date.now();
  const toSend = [];

  for (const k of [dayKey(), dayKey(addDays(new Date(), 1))]) {
    for (const { ev, date, done } of occurrencesOn(k)) {
      if (done || ev.reminder < 0) continue;
      const [h, m] = (ev.time || '09:00').split(':').map(Number);
      const [y, mo, d] = date.split('-').map(Number);
      const start = new Date(y, mo - 1, d, h, m).getTime();
      const fireAt = start - ev.reminder * 60000;
      const key = `${ev.id}|${date}`;
      if (now >= fireAt && now - fireAt < 30 * 60000 && !s.notified[key]) {
        const when = ev.reminder === 0 ? 'Maintenant' : ev.reminder >= 1440 ? 'Demain' : `Dans ${ev.reminder} min`;
        toSend.push({ key, title: ev.title, body: `${when}${ev.time ? ` · ${ev.time}` : ''}` });
      }
    }
  }

  // Rappel quotidien d'apprentissage, s'il est réglé et que rien n'a encore été appris aujourd'hui.
  const sr = s.settings.studyReminder;
  if (sr && !store.activeToday()) {
    const [h, m] = sr.split(':').map(Number);
    const t = new Date(); t.setHours(h, m, 0, 0);
    const key = `study|${dayKey()}`;
    if (now >= t.getTime() && now - t.getTime() < 2 * 3600000 && !s.notified[key]) {
      toSend.push({ key, title: 'C’est l’heure d’apprendre 📚', body: 'Une petite leçon pour garder ta série ?', url: './#/' });
    }
  }

  if (!toSend.length) return;
  store.update((st) => {
    for (const n of toSend) st.notified[n.key] = now;
    // Nettoyage des anciens rappels (plus de 3 jours)
    for (const [k, t] of Object.entries(st.notified)) if (now - t > 3 * 86400000) delete st.notified[k];
  });
  toSend.forEach((n) => show(n.title, n.body, n.url));
}

export function startScheduler() {
  check();
  setInterval(check, 30000);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) check(); });
}
