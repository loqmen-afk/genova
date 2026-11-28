// Notifications.
// Version actuelle : les rappels partent quand l'application est ouverte (ou en arrière-plan sur PC).
// Sur iPhone, une application web en arrière-plan est mise en pause : pour des rappels garantis
// même app fermée, il faudra l'envoi "push" depuis le serveur (étape Supabase), ou exporter
// l'agenda vers le calendrier de l'iPhone (.ics) qui gère lui-même les alarmes.
import * as store from './store.js';
import { dayKey, addDays } from './store.js';
import { occurrencesOn } from './agenda.js';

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
  if (!s.settings.notify || permission() !== 'granted') return;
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
