// Agenda : événements ponctuels ou récurrents, vues jour / semaine / mois, export vers le calendrier du téléphone.
import * as store from './store.js';
import { dayKey, parseDay, addDays, pad } from './store.js';
import { APP_NAME } from './config.js';
import { esc, openModal, closeModal, toast } from './ui.js';

export const CATEGORIES = {
  learn: { label: 'Apprentissage', color: '#a78bfa' },
  work: { label: 'Travail', color: '#60a5fa' },
  sport: { label: 'Sport', color: '#34d399' },
  perso: { label: 'Perso', color: '#f472b6' },
  other: { label: 'Autre', color: '#94a3b8' },
};

const DAYS_SHORT = ['Dim', 'Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam'];
const DAYS_LONG = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'];
const MONTHS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
const MONTHS_SHORT = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'];
const ORDER = [1, 2, 3, 4, 5, 6, 0]; // la semaine commence le lundi

export const longDate = (d) => `${DAYS_LONG[d.getDay()]} ${d.getDate()} ${MONTHS[d.getMonth()]}`;
const startOfWeek = (d) => addDays(d, -((d.getDay() + 6) % 7));
const uid = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36);

// ---------- Récurrence ----------
export function occursOn(ev, key) {
  if (key < ev.date) return false;
  if (ev.until && key > ev.until) return false;
  if (ev.exdates?.includes(key)) return false;
  const d = parseDay(key);
  switch (ev.repeat) {
    case 'daily': return true;
    case 'weekdays': return d.getDay() >= 1 && d.getDay() <= 5;
    case 'weekly': return (ev.days?.length ? ev.days : [parseDay(ev.date).getDay()]).includes(d.getDay());
    case 'monthly': return d.getDate() === parseDay(ev.date).getDate();
    default: return key === ev.date;
  }
}

export function occurrencesOn(key) {
  return store.get().events
    .filter((ev) => occursOn(ev, key))
    .map((ev) => ({ ev, date: key, done: !!store.get().eventDone[`${ev.id}|${key}`] }))
    .sort((a, b) => (a.ev.time || '00:00').localeCompare(b.ev.time || '00:00'));
}

const repeatLabel = (ev) => ({
  daily: 'Tous les jours',
  weekdays: 'Du lundi au vendredi',
  weekly: `Chaque ${(ev.days?.length ? ev.days : [parseDay(ev.date).getDay()]).sort((a, b) => ORDER.indexOf(a) - ORDER.indexOf(b)).map((d) => DAYS_LONG[d]).join(', ')}`,
  monthly: `Chaque mois, le ${parseDay(ev.date).getDate()}`,
}[ev.repeat] || '');

const endTime = (ev) => {
  if (!ev.time) return '';
  const [h, m] = ev.time.split(':').map(Number);
  const t = h * 60 + m + (ev.duration || 0);
  return `${pad(Math.floor(t / 60) % 24)}:${pad(t % 60)}`;
};

// ---------- Rendu ----------
function itemHTML({ ev, date, done }) {
  const cat = CATEGORIES[ev.category] || CATEGORIES.other;
  return `<div class="ev ${done ? 'done' : ''}" style="--cat:${cat.color}">
    <button class="ev-check" data-toggle="${ev.id}|${date}" aria-label="${done ? 'Marquer comme à faire' : 'Marquer comme fait'}">${done ? '✓' : ''}</button>
    <button class="ev-body" data-edit="${ev.id}" data-date="${date}">
      <span class="ev-time">${ev.time ? `${ev.time}${ev.duration ? ` – ${endTime(ev)}` : ''}` : 'Journée'}</span>
      <span class="ev-title">${esc(ev.title)}</span>
      <span class="ev-meta">${cat.label}${ev.repeat !== 'none' ? ' · 🔁' : ''}${ev.reminder >= 0 ? ' · 🔔' : ''}</span>
    </button>
    ${ev.category === 'learn' ? '<a class="ev-go" href="#/parcours" aria-label="Ouvrir mes parcours">▶</a>' : ''}
  </div>`;
}

export function renderAgenda(view, mode = 'semaine', key = dayKey()) {
  const cur = parseDay(key);
  let title, body, prev, next;

  if (mode === 'jour') {
    title = longDate(cur);
    prev = dayKey(addDays(cur, -1)); next = dayKey(addDays(cur, 1));
    const list = occurrencesOn(key);
    body = list.length ? `<div class="ev-list">${list.map(itemHTML).join('')}</div>` : emptyDay(key);
  } else if (mode === 'mois') {
    title = `${MONTHS[cur.getMonth()]} ${cur.getFullYear()}`;
    const first = new Date(cur.getFullYear(), cur.getMonth(), 1);
    prev = dayKey(new Date(cur.getFullYear(), cur.getMonth() - 1, 1));
    next = dayKey(new Date(cur.getFullYear(), cur.getMonth() + 1, 1));
    const start = startOfWeek(first);
    const cells = [];
    for (let i = 0; i < 42; i++) {
      const d = addDays(start, i);
      const k = dayKey(d);
      const occ = occurrencesOn(k);
      cells.push(`<button class="m-cell ${d.getMonth() !== cur.getMonth() ? 'out' : ''} ${k === dayKey() ? 'today' : ''}" data-day="${k}">
        <span class="m-num">${d.getDate()}</span>
        <span class="m-dots">${occ.slice(0, 4).map((o) => `<i style="background:${(CATEGORIES[o.ev.category] || CATEGORIES.other).color}"></i>`).join('')}</span>
        <span class="m-labels">${occ.slice(0, 2).map((o) => `<em>${esc(o.ev.title)}</em>`).join('')}${occ.length > 2 ? `<em>+${occ.length - 2}</em>` : ''}</span>
      </button>`);
      if (i >= 34 && d.getMonth() !== cur.getMonth() && addDays(d, 1).getDay() === 1) break;
    }
    body = `<div class="m-head">${ORDER.map((d) => `<span>${DAYS_SHORT[d]}</span>`).join('')}</div><div class="m-grid">${cells.join('')}</div>`;
  } else {
    mode = 'semaine';
    const s = startOfWeek(cur);
    const e = addDays(s, 6);
    title = s.getMonth() !== e.getMonth()
      ? `${s.getDate()} ${MONTHS_SHORT[s.getMonth()]} – ${e.getDate()} ${MONTHS_SHORT[e.getMonth()]}`
      : `${s.getDate()} – ${e.getDate()} ${MONTHS[e.getMonth()]}`;
    prev = dayKey(addDays(s, -7)); next = dayKey(addDays(s, 7));
    body = `<div class="week">${[0, 1, 2, 3, 4, 5, 6].map((i) => {
      const d = addDays(s, i), k = dayKey(d), occ = occurrencesOn(k);
      return `<section class="w-day ${k === dayKey() ? 'today' : ''}">
        <button class="w-head" data-day="${k}"><b>${DAYS_SHORT[d.getDay()]}</b><span>${d.getDate()}</span></button>
        <div class="w-events">${occ.length ? occ.map(itemHTML).join('') : `<button class="w-add" data-add="${k}">+</button>`}</div>
      </section>`;
    }).join('')}</div>`;
  }

  view.innerHTML = `
    <div class="agenda">
      <div class="seg" role="tablist">
        ${['jour', 'semaine', 'mois'].map((m) => `<a role="tab" class="${m === mode ? 'on' : ''}" href="#/agenda/${m}/${key}">${m[0].toUpperCase() + m.slice(1)}</a>`).join('')}
      </div>
      <div class="ag-nav">
        <a class="icon-btn" href="#/agenda/${mode}/${prev}" aria-label="Précédent">‹</a>
        <h2>${title}</h2>
        <a class="icon-btn" href="#/agenda/${mode}/${next}" aria-label="Suivant">›</a>
      </div>
      ${key !== dayKey() ? `<a class="today-link" href="#/agenda/${mode}/${dayKey()}">Revenir à aujourd’hui</a>` : ''}
      ${body}
      <div class="ag-foot">
        <button class="btn ghost" data-ics>📲 Ajouter à mon calendrier (.ics)</button>
      </div>
      <button class="fab" data-add="${key}" aria-label="Ajouter un événement">+</button>
    </div>`;

  view.onclick = (e) => {
    const t = e.target.closest('[data-toggle],[data-edit],[data-add],[data-day],[data-ics]');
    if (!t) return;
    if (t.dataset.toggle) {
      store.update((s) => { s.agendaAt = Date.now(); if (s.eventDone[t.dataset.toggle]) delete s.eventDone[t.dataset.toggle]; else s.eventDone[t.dataset.toggle] = true; });
      renderAgenda(view, mode, key);
    } else if (t.dataset.edit) {
      editEvent(store.get().events.find((x) => x.id === t.dataset.edit), t.dataset.date, () => renderAgenda(view, mode, key));
    } else if (t.dataset.add) {
      editEvent(null, t.dataset.add, () => renderAgenda(view, mode, key));
    } else if (t.dataset.day) {
      location.hash = `#/agenda/jour/${t.dataset.day}`;
    } else if ('ics' in t.dataset) {
      exportICS();
    }
  };
}

function emptyDay(key) {
  return `<div class="empty-day"><p>Rien de prévu ce jour-là.</p><button class="btn primary" data-add="${key}">+ Ajouter quelque chose</button></div>`;
}

// ---------- Formulaire ----------
export function editEvent(ev, dateKey, onDone) {
  const isNew = !ev;
  const now = new Date();
  ev = ev ? { ...ev } : {
    id: uid(), title: '', category: 'learn', date: dateKey || dayKey(),
    time: `${pad(Math.min(now.getHours() + 1, 23))}:00`, duration: 30,
    repeat: 'none', days: [], until: '', reminder: store.get().settings.defaultReminder ?? 10, notes: '', exdates: [],
  };
  const sel = (v, cur) => (String(v) === String(cur) ? 'selected' : '');
  const startDay = parseDay(ev.date).getDay();
  const days = ev.days?.length ? ev.days : [startDay];

  openModal(`
    <form class="ev-form" novalidate>
      <h2>${isNew ? 'Nouvel événement' : 'Modifier'}</h2>
      <label>Quoi ?<input name="title" required maxlength="80" placeholder="Ex : Leçon de politique belge" value="${esc(ev.title)}"></label>
      <label>Catégorie<select name="category">${Object.entries(CATEGORIES).map(([k, c]) => `<option value="${k}" ${sel(k, ev.category)}>${c.label}</option>`).join('')}</select></label>
      <div class="row2">
        <label>Date<input type="date" name="date" value="${ev.date}" required></label>
        <label>Heure<input type="time" name="time" value="${ev.time}" ${ev.time ? '' : 'disabled'}></label>
      </div>
      <label class="inline"><input type="checkbox" name="allday" ${ev.time ? '' : 'checked'}> Toute la journée</label>
      <label>Durée<select name="duration">${[15, 30, 45, 60, 90, 120, 180].map((m) => `<option value="${m}" ${sel(m, ev.duration)}>${m < 60 ? `${m} min` : m % 60 ? `${Math.floor(m / 60)} h ${m % 60}` : `${m / 60} h`}</option>`).join('')}</select></label>
      <label>Répétition<select name="repeat">
        <option value="none" ${sel('none', ev.repeat)}>Une seule fois</option>
        <option value="daily" ${sel('daily', ev.repeat)}>Tous les jours</option>
        <option value="weekdays" ${sel('weekdays', ev.repeat)}>Du lundi au vendredi</option>
        <option value="weekly" ${sel('weekly', ev.repeat)}>Certains jours de la semaine</option>
        <option value="monthly" ${sel('monthly', ev.repeat)}>Chaque mois</option>
      </select></label>
      <div class="days" ${ev.repeat === 'weekly' ? '' : 'hidden'}>
        ${ORDER.map((d) => `<label class="day-chip"><input type="checkbox" name="days" value="${d}" ${days.includes(d) ? 'checked' : ''}><span>${DAYS_SHORT[d]}</span></label>`).join('')}
      </div>
      <label class="until" ${ev.repeat === 'none' ? 'hidden' : ''}>Jusqu’au (facultatif)<input type="date" name="until" value="${ev.until || ''}"></label>
      <label>Rappel<select name="reminder">
        <option value="-1" ${sel(-1, ev.reminder)}>Aucun</option>
        <option value="0" ${sel(0, ev.reminder)}>À l’heure</option>
        ${[5, 10, 15, 30, 60, 1440].map((m) => `<option value="${m}" ${sel(m, ev.reminder)}>${m === 1440 ? 'La veille' : m === 60 ? '1 h avant' : `${m} min avant`}</option>`).join('')}
      </select></label>
      <label>Notes<textarea name="notes" rows="2" maxlength="500">${esc(ev.notes)}</textarea></label>
      ${!isNew && ev.repeat !== 'none' ? `<p class="small muted">🔁 ${repeatLabel(ev)}</p>` : ''}
      <div class="form-actions">
        <button type="submit" class="btn primary grow">Enregistrer</button>
        <button type="button" class="btn ghost" data-close>Annuler</button>
      </div>
      ${isNew ? '' : `<div class="form-delete">
        ${ev.repeat !== 'none' ? `<button type="button" class="btn danger-ghost" data-del-one>Supprimer ce jour seulement</button>` : ''}
        <button type="button" class="btn danger-ghost" data-del-all>Supprimer${ev.repeat !== 'none' ? ' toute la série' : ''}</button>
      </div>`}
    </form>`, (card) => {
    const f = card.querySelector('form');
    const allday = f.elements.allday, time = f.elements.time, repeat = f.elements.repeat;
    allday.addEventListener('change', () => { time.disabled = allday.checked; if (!allday.checked && !time.value) time.value = '09:00'; });
    repeat.addEventListener('change', () => {
      card.querySelector('.days').hidden = repeat.value !== 'weekly';
      card.querySelector('.until').hidden = repeat.value === 'none';
    });
    f.addEventListener('submit', (e) => {
      e.preventDefault();
      const title = f.elements.title.value.trim();
      if (!title) { f.elements.title.focus(); toast('Donne un nom à ton événement'); return; }
      const checkedDays = [...f.querySelectorAll('input[name="days"]:checked')].map((i) => Number(i.value));
      const updated = {
        ...ev,
        title,
        category: f.elements.category.value,
        date: f.elements.date.value || dayKey(),
        time: allday.checked ? '' : (time.value || '09:00'),
        duration: Number(f.elements.duration.value),
        repeat: repeat.value,
        days: repeat.value === 'weekly' ? (checkedDays.length ? checkedDays : [parseDay(f.elements.date.value).getDay()]) : [],
        until: repeat.value === 'none' ? '' : f.elements.until.value,
        reminder: Number(f.elements.reminder.value),
        notes: f.elements.notes.value.trim(),
      };
      store.update((s) => {
        s.agendaAt = Date.now();
        const i = s.events.findIndex((x) => x.id === updated.id);
        if (i >= 0) s.events[i] = updated; else s.events.push(updated);
        // L'horaire a pu changer : on autorise un nouveau rappel.
        for (const k of Object.keys(s.notified)) if (k.startsWith(updated.id + '|')) delete s.notified[k];
      });
      closeModal();
      toast(isNew ? 'Événement ajouté' : 'Événement modifié');
      onDone?.();
    });
    card.querySelector('[data-del-one]')?.addEventListener('click', () => {
      store.update((s) => { s.agendaAt = Date.now(); const x = s.events.find((y) => y.id === ev.id); x.exdates = [...(x.exdates || []), dateKey]; });
      closeModal(); toast('Supprimé pour ce jour'); onDone?.();
    });
    card.querySelector('[data-del-all]')?.addEventListener('click', () => {
      if (!confirm('Supprimer définitivement cet événement ?')) return;
      store.update((s) => { s.agendaAt = Date.now(); s.events = s.events.filter((y) => y.id !== ev.id); });
      closeModal(); toast('Événement supprimé'); onDone?.();
    });
    if (isNew) f.elements.title.focus();
  });
}

// ---------- Export .ics (calendrier iPhone, Google Agenda, Outlook) ----------
const icsText = (s) => String(s).replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/([,;])/g, '\\$1');
const icsDate = (key) => key.replace(/-/g, '');
const icsDateTime = (key, time) => `${icsDate(key)}T${time.replace(':', '')}00`;
const BYDAY = ['SU', 'MO', 'TU', 'WE', 'TH', 'FR', 'SA'];

export function buildICS(events) {
  const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '');
  const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', `PRODID:-//${APP_NAME}//Agenda//FR`, 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH'];
  for (const ev of events) {
    // Le calendrier compte toujours le jour de départ comme une occurrence :
    // on démarre donc au premier jour qui correspond vraiment à la répétition.
    let first = ev.date;
    for (let i = 0; i < 400 && !occursOn({ ...ev, exdates: [] }, first); i++) first = dayKey(addDays(parseDay(first), 1));
    lines.push('BEGIN:VEVENT', `UID:${ev.id}@agenda.local`, `DTSTAMP:${stamp}`, `SUMMARY:${icsText(ev.title)}`);
    if (ev.time) {
      lines.push(`DTSTART:${icsDateTime(first, ev.time)}`);
      const [h, m] = ev.time.split(':').map(Number);
      const end = new Date(parseDay(first).getTime() + (h * 60 + m + (ev.duration || 30)) * 60000);
      lines.push(`DTEND:${icsDateTime(dayKey(end), `${pad(end.getHours())}:${pad(end.getMinutes())}`)}`);
    } else {
      lines.push(`DTSTART;VALUE=DATE:${icsDate(first)}`, `DTEND;VALUE=DATE:${icsDate(dayKey(addDays(parseDay(first), 1)))}`);
    }
    const until = ev.until ? `;UNTIL=${icsDate(ev.until)}T235959` : '';
    const rule = {
      daily: 'FREQ=DAILY',
      weekdays: 'FREQ=WEEKLY;BYDAY=MO,TU,WE,TH,FR',
      weekly: `FREQ=WEEKLY;BYDAY=${(ev.days?.length ? ev.days : [parseDay(ev.date).getDay()]).map((d) => BYDAY[d]).join(',')}`,
      monthly: `FREQ=MONTHLY;BYMONTHDAY=${parseDay(ev.date).getDate()}`,
    }[ev.repeat];
    if (rule) lines.push(`RRULE:${rule}${until}`);
    for (const x of ev.exdates || []) lines.push(ev.time ? `EXDATE:${icsDateTime(x, ev.time)}` : `EXDATE;VALUE=DATE:${icsDate(x)}`);
    if (ev.notes) lines.push(`DESCRIPTION:${icsText(ev.notes)}`);
    lines.push(`CATEGORIES:${icsText((CATEGORIES[ev.category] || CATEGORIES.other).label)}`);
    if (ev.reminder >= 0) lines.push('BEGIN:VALARM', 'ACTION:DISPLAY', `DESCRIPTION:${icsText(ev.title)}`, `TRIGGER:-PT${ev.reminder}M`, 'END:VALARM');
    lines.push('END:VEVENT');
  }
  lines.push('END:VCALENDAR');
  return lines.join('\r\n');
}

export function exportICS() {
  const events = store.get().events;
  if (!events.length) { toast('Ton agenda est vide pour l’instant'); return; }
  const blob = new Blob([buildICS(events)], { type: 'text/calendar;charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'mon-agenda.ics';
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 5000);
  toast('Fichier .ics créé : ouvre-le pour l’ajouter à ton calendrier');
}
