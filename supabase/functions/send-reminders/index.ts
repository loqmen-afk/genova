// Fonction serveur Genova : envoie les rappels de l'agenda et le rappel quotidien d'apprentissage
// par notification push. Elle est appelée chaque minute par pg_cron.
// Avec { "test": true } et le jeton d'un utilisateur connecté : envoie une notification de test
// à tous ses appareils.
import webpush from 'npm:web-push@3.6.7';
import { createClient } from 'npm:@supabase/supabase-js@2';

const SUPABASE_URL = Deno.env.get('SUPABASE_URL')!;
const SERVICE_KEY = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
const db = createClient(SUPABASE_URL, SERVICE_KEY, { auth: { persistSession: false } });

webpush.setVapidDetails(
  Deno.env.get('VAPID_SUBJECT') || 'https://loqmen-afk.github.io/genova/',
  Deno.env.get('VAPID_PUBLIC_KEY')!,
  Deno.env.get('VAPID_PRIVATE_KEY')!,
);

const cors = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};
const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...cors, 'Content-Type': 'application/json' } });

// ---------- Dates « murales » dans le fuseau de l'utilisateur ----------
const pad = (n: number) => String(n).padStart(2, '0');
type Parts = { y: number; m: number; d: number; h: number; mi: number };

function localNow(tz: string): Parts {
  const f = new Intl.DateTimeFormat('en-GB', {
    timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
  });
  const p = Object.fromEntries(f.formatToParts(new Date()).map((x) => [x.type, x.value]));
  return { y: +p.year, m: +p.month, d: +p.day, h: +p.hour, mi: +p.minute };
}
// Minutes « murales » depuis 1970 : permet de comparer des heures locales sans se soucier du fuseau.
const wall = (key: string, time: string) => {
  const [y, m, d] = key.split('-').map(Number);
  const [h, mi] = time.split(':').map(Number);
  return Date.UTC(y, m - 1, d, h, mi) / 60000;
};
const keyOf = (y: number, m: number, d: number) => `${y}-${pad(m)}-${pad(d)}`;
const addDaysKey = (key: string, n: number) => {
  const [y, m, d] = key.split('-').map(Number);
  const t = new Date(Date.UTC(y, m - 1, d + n));
  return keyOf(t.getUTCFullYear(), t.getUTCMonth() + 1, t.getUTCDate());
};
const weekday = (key: string) => { const [y, m, d] = key.split('-').map(Number); return new Date(Date.UTC(y, m - 1, d)).getUTCDay(); };
const dayOfMonth = (key: string) => Number(key.split('-')[2]);

// Même logique de répétition que l'appli (app/js/agenda.js).
// deno-lint-ignore no-explicit-any
function occursOn(ev: any, key: string): boolean {
  if (key < ev.date) return false;
  if (ev.until && key > ev.until) return false;
  if (ev.exdates?.includes(key)) return false;
  switch (ev.repeat) {
    case 'daily': return true;
    case 'weekdays': { const w = weekday(key); return w >= 1 && w <= 5; }
    case 'weekly': return (ev.days?.length ? ev.days : [weekday(ev.date)]).includes(weekday(key));
    case 'monthly': return dayOfMonth(key) === dayOfMonth(ev.date);
    default: return key === ev.date;
  }
}

type Reminder = { key: string; title: string; body: string; url: string };

// deno-lint-ignore no-explicit-any
function dueReminders(data: any): Reminder[] {
  const tz = data?.settings?.tz || 'Europe/Brussels';
  let n: Parts;
  try { n = localNow(tz); } catch { n = localNow('Europe/Brussels'); }
  const today = keyOf(n.y, n.m, n.d);
  const nowMin = wall(today, `${pad(n.h)}:${pad(n.mi)}`);
  const out: Reminder[] = [];

  for (const key of [today, addDaysKey(today, 1)]) {
    for (const ev of data?.events || []) {
      if (typeof ev?.reminder !== 'number' || ev.reminder < 0 || !occursOn(ev, key)) continue;
      if (data?.eventDone?.[`${ev.id}|${key}`]) continue;
      const fire = wall(key, ev.time || '09:00') - ev.reminder;
      // Fenêtre de 15 min : rattrape une minute manquée, sans doublon grâce à sent_reminders.
      if (nowMin >= fire && nowMin - fire < 15) {
        const when = ev.reminder === 0 ? 'Maintenant' : ev.reminder >= 1440 ? 'Demain' : ev.reminder >= 60 ? `Dans ${ev.reminder / 60} h` : `Dans ${ev.reminder} min`;
        out.push({
          key: `ev|${ev.id}|${key}|${ev.reminder}`,
          title: String(ev.title || 'Rappel').slice(0, 80),
          body: `${when}${ev.time ? ` · ${ev.time}` : ''}`,
          url: `./#/agenda/jour/${key}`,
        });
      }
    }
  }

  const sr = data?.settings?.studyReminder;
  const act = data?.activity?.[today];
  if (sr && !(act && (act.minutes > 0 || act.xp > 0))) {
    const fire = wall(today, sr);
    if (nowMin >= fire && nowMin - fire < 60) {
      out.push({ key: `study|${today}`, title: 'C’est l’heure d’apprendre 📚', body: 'Une petite leçon pour garder ta série ?', url: './#/' });
    }
  }
  return out;
}

// deno-lint-ignore no-explicit-any
async function sendTo(sub: any, payload: Reminder): Promise<boolean> {
  try {
    await webpush.sendNotification(
      { endpoint: sub.endpoint, keys: { p256dh: sub.p256dh, auth: sub.auth } },
      JSON.stringify({ title: payload.title, body: payload.body, url: payload.url }),
      { TTL: 3600, urgency: 'high' },
    );
    return true;
  } catch (e) {
    // deno-lint-ignore no-explicit-any
    const code = (e as any)?.statusCode;
    if (code === 404 || code === 410) await db.from('push_subscriptions').delete().eq('id', sub.id); // appareil désabonné
    else console.error('push', code, (e as Error).message);
    return false;
  }
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors });
  const body = await req.json().catch(() => ({}));

  // --- Notification de test pour l'utilisateur connecté ---
  if (body?.test) {
    const token = (req.headers.get('Authorization') || '').replace(/^Bearer\s+/i, '');
    const { data: u, error } = await db.auth.getUser(token);
    if (error || !u?.user) return json({ error: 'Connecte-toi pour envoyer un test.' }, 401);
    const { data: subs } = await db.from('push_subscriptions').select('*').eq('user_id', u.user.id);
    let sent = 0;
    for (const s of subs || []) {
      if (await sendTo(s, { key: 'test', title: 'Test réussi ✅', body: 'Les rappels Genova arrivent bien sur cet appareil.', url: './#/profil' })) sent++;
    }
    return json({ sent });
  }

  // --- Tournée des rappels (appelée chaque minute) ---
  const { data: subs, error: e1 } = await db.from('push_subscriptions').select('*');
  if (e1) return json({ error: e1.message }, 500);
  if (!subs?.length) return json({ users: 0, sent: 0 });

  const userIds = [...new Set(subs.map((s) => s.user_id))];
  const { data: states, error: e2 } = await db.from('user_state').select('user_id, data').in('user_id', userIds);
  if (e2) return json({ error: e2.message }, 500);

  let sent = 0;
  for (const st of states || []) {
    for (const r of dueReminders(st.data)) {
      // L'insertion échoue si ce rappel a déjà été envoyé : c'est notre verrou anti-doublon.
      const { error } = await db.from('sent_reminders').insert({ user_id: st.user_id, key: r.key });
      if (error) continue;
      for (const s of subs.filter((x) => x.user_id === st.user_id)) if (await sendTo(s, r)) sent++;
    }
  }
  await db.from('sent_reminders').delete().lt('sent_at', new Date(Date.now() - 3 * 86400000).toISOString());
  return json({ users: states?.length || 0, sent });
});
