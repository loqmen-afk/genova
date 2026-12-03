// Parcours, leçons, quiz et révisions.
import {
  SUBJECTS, getSubject, findModule, findLesson, allLessons, mainModules, questionIndex, lessonMinutes,
} from '../content/index.js';
import * as store from './store.js';
import { XP, PASS_PCT } from './config.js';
import { esc, shuffle, sample, celebrate, plural } from './ui.js';
import { claimDaily, DAILY_XP } from './daily.js';
import { mountAssembly } from './assembly.js';
import { KITS } from '../content/kits.js';
import { STAGES } from '../content/atelier.js';
import * as snd from './sound.js';

// ---------- Fin de leçon : « Vérifie que tu as compris » + vidéos ----------
const YT = { auto: 'mécanique auto', moto: 'mécanique moto', belgique: 'politique belge', geo: 'géopolitique', eco: 'économie', info: 'informatique', reseau: 'réseau internet', cyber: 'cybersécurité', cyberdef: 'sécurité site web', adab: '' };
const STOP = new Set('avec dans pour plus moins sans sont cette leur leurs quel quelle quels quelles comment pourquoi entre aussi tout tous toute toutes elle elles mais donc alors chaque très peut font fait faire être avoir quand ainsi'.split(' '));
const norm = (t) => String(t).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/<[^>]+>/g, ' ');
const words = (t) => new Set(norm(t).split(/[^a-z0-9]+/).filter((w) => w.length > 3 && !STOP.has(w)));
function lessonExtras(s, m, lesson) {
  if (lesson.cards.some((c) => c.t === 'kit' || c.t === 'atelier')) return [];
  const extra = [];
  const text = lesson.title + ' ' + lesson.cards.map((c) => [c.h, c.b, c.q, c.a, c.cap, (c.pairs || []).flat().join(' '), (c.items || []).join(' ')].filter(Boolean).join(' ')).join(' ');
  const W = words(text);
  const asked = new Set(lesson.cards.map((c) => c.q).filter(Boolean));
  const picks = (m.quiz || [])
    .filter((q) => q.a && q.w && !asked.has(q.q))
    .map((q) => ({ q, sc: [...words(`${q.q} ${q.a}`)].filter((w) => W.has(w)).length }))
    .filter((x) => x.sc >= 2)
    .sort((a, b) => b.sc - a.sc)
    .slice(0, 2);
  picks.forEach((x, i) => extra.push({ t: 'check', tag: i ? '✅ Encore une pour être sûr' : '✅ Vérifie que tu as compris', q: x.q.q, a: x.q.a, w: x.q.w, x: x.q.x }));
  if (!lesson.cards.some((c) => c.t === 'video' || c.t === 'sound')) {
    const title = lesson.title.replace(/[^\p{L}\p{N}\s'’:,-]/gu, '').trim();
    const k = YT[s.id] ?? '';
    extra.push({ t: 'video', h: '📺 Pour aller plus loin en vidéo', b: 'Une courte vidéo sur le sujet de la leçon, pour bien fixer ce que tu viens d’apprendre.',
      items: [[`${title} : expliqué simplement`, `${title} ${k} expliqué simplement`], [`${title} : en schémas ou en animation`, `${title} ${k} animation schéma`]] });
  }
  return extra;
}

// ---------- Calculs de progression ----------
export function moduleState(s, m) {
  const total = m.lessons.length;
  const done = m.lessons.filter((l) => store.lessonDone(s.id, l.id)).length;
  const quiz = store.quizResult(s.id, m.id);
  return { total, done, quiz, complete: done === total, mastered: !!quiz && quiz.best >= PASS_PCT };
}

export function subjectProgress(s) {
  const ls = allLessons(s);
  const done = ls.filter((x) => store.lessonDone(s.id, x.lesson.id)).length;
  return { done, total: ls.length, pct: ls.length ? done / ls.length : 0 };
}

// L'étape conseillée : prochaine leçon, puis quiz du module, puis bilan, puis examen, puis bonus.
export function nextStep(s) {
  const modStep = (m) => {
    for (const l of m.lessons) {
      if (!store.lessonDone(s.id, l.id)) return { href: `#/lecon/${s.id}/${l.id}`, label: l.title, sub: `${m.emoji} ${m.title}` };
    }
    if (!store.quizResult(s.id, m.id)) return { href: `#/quiz/${s.id}/module/${m.id}`, label: `Quiz : ${m.title}`, sub: 'Teste ce que tu viens d’apprendre' };
    return null;
  };
  for (const part of s.parts) {
    for (const mid of part.modules) { const st = modStep(findModule(s, mid)); if (st) return st; }
    if (!store.quizResult(s.id, part.bilan.id)) return { href: `#/quiz/${s.id}/bilan/${part.id}`, label: part.bilan.title, sub: part.title };
  }
  if (!store.quizResult(s.id, 'examen')) return { href: `#/quiz/${s.id}/examen/final`, label: 'Examen final', sub: `${s.finalExam.count} questions sur tout le parcours` };
  for (const m of s.modules.filter((x) => x.bonus)) { const st = modStep(m); if (st) return st; }
  return null;
}

const OFFSETS = [0, 46, 70, 46, 0, -46, -70, -46];

// Tire n questions en piochant à tour de rôle dans chaque module,
// pour qu'un gros module (ex : 54 capitales africaines) n'écrase pas les autres.
function balancedSample(groups, n) {
  const pools = shuffle(groups.map((g) => shuffle(g)).filter((g) => g.length));
  const out = [];
  while (out.length < n && pools.some((p) => p.length)) {
    for (const p of pools) { if (p.length && out.length < n) out.push(p.pop()); }
  }
  return shuffle(out);
}

const quizSize = (m) => m.quizCount ? Math.min(m.quizCount, m.quiz.length) : m.quiz.length;

// ---------- Liste des parcours ----------
export function renderParcours(view) {
  view.innerHTML = `
    <section class="intro">
      <h2>Tes parcours</h2>
      <p class="muted">Chaque parcours avance pas à pas : des leçons courtes, un quiz à la fin de chaque module, des bilans, puis un examen final.</p>
    </section>
    <div class="subject-list">
      ${SUBJECTS.map((s) => {
        if (!s.available) {
          return `<div class="subject-card locked" data-theme="${s.theme}">
            <div class="subject-emoji">${s.emoji}</div>
            <div class="subject-body"><h3>${s.title}</h3><p>${s.tagline}</p><span class="pill">Bientôt disponible</span></div>
          </div>`;
        }
        const p = subjectProgress(s);
        return `<a class="subject-card" data-theme="${s.theme}" href="#/sujet/${s.id}">
          <div class="subject-emoji">${s.emoji}</div>
          <div class="subject-body">
            <h3>${s.title}</h3><p>${s.tagline}</p>
            <div class="progress"><span style="width:${Math.round(p.pct * 100)}%"></span></div>
            <small class="muted">${p.done} / ${p.total} leçons · ${s.modules.length} modules</small>
          </div>
        </a>`;
      }).join('')}
    </div>`;
}

// ---------- Chemin d'un parcours ----------
export function renderSubject(view, sid) {
  const s = getSubject(sid);
  if (!s?.available) { view.innerHTML = '<p class="empty">Ce parcours arrive bientôt.</p>'; return; }
  const p = subjectProgress(s);
  const next = nextStep(s);
  let k = 0;

  const nodeHTML = (href, emoji, title, meta, cls) =>
    `<a class="node ${cls}" href="${href}" style="--x:${OFFSETS[k++ % OFFSETS.length]}px">
      <span class="node-bubble">${emoji}</span>
      <span class="node-text"><b>${title}</b><small>${meta}</small></span>
    </a>`;

  const moduleNode = (m) => {
    const st = moduleState(s, m);
    const cls = st.mastered ? 'mastered' : st.done > 0 ? 'started' : '';
    const isNext = next && (next.href.includes(`/${m.id}`) || m.lessons.some((l) => next.href.endsWith(`/${l.id}`)));
    const quiz = st.quiz ? ` · quiz ${st.quiz.best}%` : '';
    return nodeHTML(`#/module/${s.id}/${m.id}`, st.mastered ? '⭐' : m.emoji, m.title, `${st.done}/${st.total} leçons${quiz}`, `${cls}${isNext ? ' current' : ''}`);
  };

  const quizNode = (href, emoji, title, res, metaDefault, isNext) => nodeHTML(
    href, res && res.best >= PASS_PCT ? '🏆' : emoji, title,
    res ? `Meilleur score : ${res.best}%` : metaDefault,
    `quiz-node ${res && res.best >= PASS_PCT ? 'mastered' : ''}${isNext ? ' current' : ''}`
  );

  view.innerHTML = `
    <section class="hero">
      <div class="hero-emoji">${s.emoji}</div>
      <h2>${s.title}</h2>
      <p class="muted">${s.tagline}</p>
      <div class="progress big"><span style="width:${Math.round(p.pct * 100)}%"></span></div>
      <small class="muted">${p.done} / ${p.total} leçons terminées · ${s.updated}</small>
      ${next ? `<a class="btn primary block" href="${next.href}">▶ Continuer : ${next.label}</a>` : '<p class="done-msg">🎓 Parcours terminé ! Les révisions t’aideront à tout garder en mémoire.</p>'}
      ${[].concat(s.tool || []).map((t) => `<a class="btn ghost block" href="${t.href}">${t.label}</a>`).join('')}
    </section>
    ${s.parts.map((part) => `
      <h3 class="part-title">${part.title}</h3>
      <div class="path">
        ${part.modules.map((mid) => moduleNode(findModule(s, mid))).join('')}
        ${quizNode(`#/quiz/${s.id}/bilan/${part.id}`, '🏁', part.bilan.title, store.quizResult(s.id, part.bilan.id), `${part.bilan.count} questions au hasard`, next?.href.endsWith(`/bilan/${part.id}`))}
      </div>`).join('')}
    <h3 class="part-title">La ligne d’arrivée</h3>
    <div class="path">
      ${quizNode(`#/quiz/${s.id}/examen/final`, '🎓', 'Examen final', store.quizResult(s.id, 'examen'), `${s.finalExam.count} questions sur tout le parcours`, next?.href.includes('/examen/'))}
      ${s.modules.filter((m) => m.bonus).map(moduleNode).join('')}
    </div>`;
}

// ---------- Page d'un module ----------
export function renderModule(view, sid, mid) {
  const s = getSubject(sid);
  const m = s && findModule(s, mid);
  if (!m) { view.innerHTML = '<p class="empty">Module introuvable.</p>'; return; }
  const st = moduleState(s, m);
  view.innerHTML = `
    <section class="hero small">
      <div class="hero-emoji">${m.emoji}</div>
      <h2>${m.title}</h2>
      <p class="muted">${m.summary}</p>
      <div class="progress"><span style="width:${Math.round((st.done / st.total) * 100)}%"></span></div>
    </section>
    <ol class="lesson-list">
      ${m.lessons.map((l, i) => {
        const done = store.lessonDone(s.id, l.id);
        return `<li><a href="#/lecon/${s.id}/${l.id}" class="${done ? 'done' : ''}">
          <span class="num">${done ? '✓' : i + 1}</span>
          <span class="l-title">${l.title}</span>
          <span class="l-min">${lessonMinutes(l)} min</span>
        </a></li>`;
      }).join('')}
    </ol>
    <a class="quiz-card" href="#/quiz/${s.id}/module/${m.id}">
      <span class="qc-emoji">${st.mastered ? '🏆' : '❓'}</span>
      <span><b>Quiz du module</b><small>${m.quizCount ? `${quizSize(m)} questions au hasard parmi ${m.quiz.length}` : `${m.quiz.length} questions`}${st.quiz ? ` · meilleur score ${st.quiz.best}%` : ''}</small></span>
      <span class="chev">›</span>
    </a>
    ${!st.complete ? '<p class="muted center small">Conseil : fais les leçons avant le quiz, mais tu es libre de le tenter quand tu veux.</p>' : ''}`;
}

// ---------- Cartes de leçon ----------
function cardHTML(c) {
  switch (c.t) {
    case 'text': return `${c.h ? `<h3>${c.h}</h3>` : ''}<div class="prose">${c.b}</div>`;
    case 'html': return `${c.h ? `<h3>${c.h}</h3>` : ''}${c.b}`;
    case 'key': return `<div class="callout key"><div class="callout-head">📌 À retenir</div><div class="prose">${c.b}</div></div>`;
    case 'fact': return `<div class="callout fact"><div class="callout-head">💡 Le savais-tu ?</div><div class="prose">${c.b}</div></div>`;
    case 'fr': return `<div class="callout france">
        <div class="callout-head"><span class="fr-flag" aria-hidden="true"></span>Et en France ?</div>
        <div class="prose">${c.b}</div>
        <small class="fr-note">Comparaison uniquement : ceci décrit la France, pas la Belgique.</small>
      </div>`;
    case 'check': return `<div class="check" data-check>
        <div class="check-tag">${c.tag || 'Petite question'}</div>
        <h3>${c.q}</h3>
        <div class="options">${optionsFor(c).map((o) => `<button class="opt" data-opt="${esc(o)}">${o}</button>`).join('')}</div>
        <div class="feedback" hidden></div>
      </div>`;
    case 'svg': return `${c.h ? `<h3>${c.h}</h3>` : ''}<figure class="schema-fig">${c.svg}${c.cap ? `<figcaption>${c.cap}</figcaption>` : ''}</figure>${c.b ? `<div class="prose">${c.b}</div>` : ''}`;
    case 'video': return `<h3>${c.h || '🎥 En vidéo'}</h3>${c.b ? `<p class="small muted">${c.b}</p>` : ''}<div class="video-grid">${c.items.map(([label, query]) =>
        `<a class="video-card" href="https://www.youtube.com/results?search_query=${encodeURIComponent(query)}" target="_blank" rel="noopener"><span class="vc-play">▶</span><span>${label}</span></a>`).join('')}</div>
        <p class="small muted">Liens de recherche YouTube : choisis la vidéo d’une chaîne sérieuse (formateur, garagiste, constructeur).</p>`;
    case 'tool': return `<h3>${c.h}</h3><div class="prose">${c.b}</div><a class="btn primary block" href="${c.href}">${c.label || 'Ouvrir l’outil'}</a>`;
    case 'sound': return snd.soundCardHTML(c);
    case 'soundquiz': return snd.soundQuizHTML(c);
    case 'kit': return '<div data-asm></div>';
    case 'atelier': return '<div data-asm></div>';
    case 'order': return `<div class="exo" data-order>
        <div class="check-tag">🧩 Remets dans l’ordre</div>
        <h3>${c.q}</h3>
        <ol class="order-slots"></ol>
        <div class="order-pool">${shuffle(c.items.map((t, n) => [t, n])).map(([t, n]) => `<button class="chip-btn" data-n="${n}">${t}</button>`).join('')}</div>
        <button class="linkish" data-reset hidden>↺ Recommencer</button>
        <div class="feedback" hidden></div>
      </div>`;
    case 'match': return `<div class="exo" data-match>
        <div class="check-tag">🔗 Relie les paires</div>
        <h3>${c.q || 'Associe chaque élément à sa définition'}</h3>
        <div class="match-grid">
          <div class="match-col">${shuffle(c.pairs.map((p, n) => [p[0], n])).map(([t, n]) => `<button class="chip-btn" data-l="${n}">${t}</button>`).join('')}</div>
          <div class="match-col">${shuffle(c.pairs.map((p, n) => [p[1], n])).map(([t, n]) => `<button class="chip-btn" data-r="${n}">${t}</button>`).join('')}</div>
        </div>
        <div class="feedback" hidden></div>
      </div>`;
    case 'spot': {
      const total = c.parts.filter((p) => p[1]).length;
      const head = c.kind === 'email'
        ? `<div class="msg-head">${c.from ? `<b>De :</b> ${c.from}<br>` : ''}<b>Objet :</b> ${c.subject || ''}</div>`
        : `<div class="msg-head ${c.kind}"><b>${c.from}</b>${c.kind === 'sms' ? '<small> · SMS</small>' : c.kind === 'whatsapp' ? '<small> · WhatsApp</small>' : c.kind === 'log' ? '<small> · journal du serveur</small>' : ''}</div>`;
      return `<div class="exo" data-spot>
        <div class="check-tag">${c.kind === 'log' ? '🔎 Trouve l’attaque' : '🕵️ Démasque l’arnaque'}</div>
        <h3>${c.h || `Touche les ${total} indices suspects`}</h3>
        <p class="small muted">${c.kind === 'log' ? 'Exercice : journal fictif (adresses IP de documentation).' : 'Exercice : message frauduleux fictif, à but pédagogique.'}</p>
        <div class="msg msg-${c.kind}">${head}<div class="msg-body">${c.parts.map((p, n) => `<span class="spot-seg" data-i="${n}">${p[0]}</span>`).join('')}</div></div>
        <p class="spot-count small"><b data-found>0</b> / ${total} indices trouvés</p>
        <ol class="spot-list small"></ol>
        <button class="linkish" data-reveal hidden>Afficher les indices restants</button>
        <div class="feedback" hidden></div>
      </div>`;
    }
    default: return '';
  }
}

// Exercice « démasque l'arnaque » : toucher chaque passage suspect du message.
function wireSpot(root, c, onDone) {
  const total = c.parts.filter((p) => p[1]).length;
  const list = root.querySelector('.spot-list');
  const fb = root.querySelector('.feedback');
  const reveal = root.querySelector('[data-reveal]');
  let found = 0, errors = 0, done = false;
  const mark = (seg) => {
    const p = c.parts[seg.dataset.i];
    seg.classList.add('found');
    found++;
    root.querySelector('[data-found]').textContent = found;
    list.insertAdjacentHTML('beforeend', `<li><b>${p[0].replace(/<[^>]+>/g, '').trim().slice(0, 60)}</b> : ${p[1]}</li>`);
  };
  const finish = () => {
    done = true;
    reveal.hidden = true;
    fb.hidden = false;
    fb.className = `feedback ${errors <= 1 ? 'ok' : 'ko'}`;
    fb.innerHTML = `<b>${errors === 0 ? 'Œil de lynx : sans erreur !' : `Terminé (${errors} touche${errors > 1 ? 's' : ''} sur un passage normal)`}</b>${c.x ? `<p>${c.x}</p>` : ''}`;
    onDone(errors <= 1);
  };
  root.querySelector('.msg-body').addEventListener('click', (e) => {
    const seg = e.target.closest('.spot-seg');
    if (!seg || done || seg.classList.contains('found')) return;
    if (c.parts[seg.dataset.i][1]) {
      mark(seg);
      if (found === total) finish();
    } else {
      errors++;
      seg.classList.add('miss');
      setTimeout(() => seg.classList.remove('miss'), 500);
      if (errors >= 3) reveal.hidden = false;
    }
  });
  reveal.addEventListener('click', () => {
    root.querySelectorAll('.spot-seg').forEach((seg) => { if (c.parts[seg.dataset.i][1] && !seg.classList.contains('found')) mark(seg); });
    finish();
  });
}

// Exercice « remettre dans l'ordre » : on touche les éléments dans le bon ordre.
function wireOrder(root, c, onDone) {
  const slots = root.querySelector('.order-slots');
  const fb = root.querySelector('.feedback');
  const reset = root.querySelector('[data-reset]');
  let picked = [];
  root.querySelector('.order-pool').addEventListener('click', (e) => {
    const b = e.target.closest('[data-n]');
    if (!b || b.disabled || root.classList.contains('done')) return;
    b.disabled = true;
    picked.push(Number(b.dataset.n));
    slots.insertAdjacentHTML('beforeend', `<li>${c.items[b.dataset.n]}</li>`);
    reset.hidden = false;
    if (picked.length === c.items.length) {
      const ok = picked.every((n, k) => n === k);
      root.classList.add('done');
      reset.hidden = true;
      slots.classList.add(ok ? 'right' : 'wrong');
      fb.hidden = false;
      fb.className = `feedback ${ok ? 'ok' : 'ko'}`;
      fb.innerHTML = ok ? `<b>Parfait !</b>${c.x ? `<p>${c.x}</p>` : ''}`
        : `<b>Le bon ordre :</b><ol class="small">${c.items.map((t) => `<li>${t}</li>`).join('')}</ol>${c.x ? `<p>${c.x}</p>` : ''}`;
      onDone(ok);
    }
  });
  reset.addEventListener('click', () => {
    picked = [];
    slots.innerHTML = '';
    reset.hidden = true;
    root.querySelectorAll('[data-n]').forEach((b) => { b.disabled = false; });
  });
}

// Exercice « relier les paires » : on touche un élément à gauche puis sa correspondance à droite.
function wireMatch(root, c, onDone) {
  const fb = root.querySelector('.feedback');
  let sel = null, found = 0, errors = 0;
  root.addEventListener('click', (e) => {
    const b = e.target.closest('[data-l],[data-r]');
    if (!b || b.disabled) return;
    if ('l' in b.dataset) {
      root.querySelectorAll('[data-l]').forEach((x) => x.classList.remove('sel'));
      sel = b; b.classList.add('sel');
      return;
    }
    if (!sel) return;
    if (sel.dataset.l === b.dataset.r) {
      [sel, b].forEach((x) => { x.disabled = true; x.classList.remove('sel'); x.classList.add('right'); });
      sel = null; found++;
      if (found === c.pairs.length) {
        fb.hidden = false;
        fb.className = `feedback ${errors ? 'ko' : 'ok'}`;
        fb.innerHTML = `<b>${errors ? `Terminé, avec ${errors} erreur${errors > 1 ? 's' : ''}` : 'Sans faute !'}</b>${c.x ? `<p>${c.x}</p>` : ''}`;
        onDone(!errors);
      }
    } else {
      errors++;
      b.classList.add('wrong');
      setTimeout(() => b.classList.remove('wrong'), 450);
    }
  });
}

function optionsFor(q) {
  const all = [q.a, ...q.w];
  const tf = all.length === 2 && all.every((o) => o === 'Vrai' || o === 'Faux');
  return tf ? ['Vrai', 'Faux'] : shuffle(all);
}

// Gère le clic sur une réponse ; renvoie true si la réponse est juste.
function wireOptions(root, q, onAnswer) {
  const box = root.querySelector('.options');
  const fb = root.querySelector('.feedback');
  box.addEventListener('click', (e) => {
    const btn = e.target.closest('.opt');
    if (!btn || box.classList.contains('answered')) return;
    box.classList.add('answered');
    const ok = btn.dataset.opt === q.a;
    btn.classList.add(ok ? 'right' : 'wrong');
    if (!ok) box.querySelectorAll('.opt').forEach((b) => { if (b.dataset.opt === q.a) b.classList.add('right'); });
    fb.hidden = false;
    fb.className = `feedback ${ok ? 'ok' : 'ko'}`;
    fb.innerHTML = `<b>${ok ? 'Bien joué !' : `Réponse : ${q.a}`}</b>${q.x ? `<p>${q.x}</p>` : ''}`;
    onAnswer(ok, btn.textContent);
  });
}

// ---------- Lecteur de leçon ----------
export function renderLesson(view, sid, lid) {
  const s = getSubject(sid);
  const found = s && findLesson(s, lid);
  if (!found) { view.innerHTML = '<p class="empty">Leçon introuvable.</p>'; return; }
  const { module: m, lesson, index } = found;
  const cards = [...lesson.cards, ...lessonExtras(s, m, lesson)];
  let i = 0;

  const draw = () => {
    const c = cards[i];
    const needsAnswer = ['check', 'order', 'match', 'spot', 'kit', 'atelier', 'soundquiz'].includes(c.t);
    snd.stop();
    view.innerHTML = `
      <div class="player">
        <div class="player-top">
          <a class="icon-btn" href="#/module/${s.id}/${m.id}" aria-label="Quitter la leçon">✕</a>
          <div class="progress thin"><span style="width:${(i / cards.length) * 100}%"></span></div>
          <span class="muted small">${i + 1}/${cards.length}</span>
        </div>
        <p class="player-kicker">${m.emoji} ${m.title} · Leçon ${index + 1}</p>
        <h2 class="player-title">${lesson.title}</h2>
        <article class="lesson-card card-${c.t}">${cardHTML(c)}</article>
        <div class="player-foot">
          ${i > 0 ? '<button class="btn ghost" data-prev>←</button>' : ''}
          <button class="btn primary grow" data-next ${needsAnswer ? 'disabled' : ''}>${i === cards.length - 1 ? 'Terminer la leçon' : 'Continuer'}</button>
        </div>
      </div>`;
    const next = view.querySelector('[data-next]');
    const unlock = () => { next.disabled = false; next.focus(); };
    if (c.t === 'check') wireOptions(view.querySelector('[data-check]'), c, unlock);
    if (c.t === 'order') wireOrder(view.querySelector('[data-order]'), c, unlock);
    if (c.t === 'match') wireMatch(view.querySelector('[data-match]'), c, unlock);
    if (c.t === 'spot') wireSpot(view.querySelector('[data-spot]'), c, unlock);
    if (c.t === 'sound') snd.wireSound(view.querySelector('[data-snd]'));
    if (c.t === 'soundquiz') snd.wireSoundQuiz(view.querySelector('[data-sndq]'), c, unlock);
    if (c.t === 'kit') mountAssembly(view.querySelector('[data-asm]'), KITS[c.kit], 'kit', unlock);
    if (c.t === 'atelier') mountAssembly(view.querySelector('[data-asm]'), STAGES[c.stage], 'stage', unlock);
    next.addEventListener('click', () => { if (i < cards.length - 1) { i++; draw(); window.scrollTo(0, 0); } else finish(); });
    view.querySelector('[data-prev]')?.addEventListener('click', () => { i--; draw(); });
  };

  const finish = () => {
    const defi = claimDaily(s.id, lesson.id);
    const first = store.markLesson(s.id, lesson.id);
    const nextLesson = m.lessons[index + 1];
    celebrate();
    view.innerHTML = `
      <div class="result">
        <div class="result-emoji">🎉</div>
        <h2>Leçon terminée !</h2>
        <p class="muted">${lesson.title}</p>
        <div class="result-stats">
          ${first ? `<span class="stat-chip">+${XP.lesson} XP</span>` : '<span class="stat-chip">Déjà vue : bonne révision !</span>'}
          ${defi ? `<span class="stat-chip">🎯 Défi du jour : +${DAILY_XP} XP</span>` : ''}
          <span class="stat-chip">🔥 ${plural(store.streak(), 'jour', 'jours')} de suite</span>
        </div>
        <div class="result-actions">
          ${nextLesson
            ? `<a class="btn primary block" href="#/lecon/${s.id}/${nextLesson.id}">Leçon suivante : ${nextLesson.title}</a>`
            : `<a class="btn primary block" href="#/quiz/${s.id}/module/${m.id}">Passer le quiz du module</a>`}
          <a class="btn ghost block" href="#/sujet/${s.id}">Retour au parcours</a>
        </div>
      </div>`;
  };

  draw();
}

// ---------- Lecteur de quiz (modules, bilans, examen, révisions) ----------
function runQuiz(view, { title, list, exitHref, review = false, onFinish, redraw }) {
  if (!list.length) {
    view.innerHTML = `<div class="result"><div class="result-emoji">✨</div><h2>Rien à réviser</h2><p class="muted">Tout est à jour pour aujourd’hui.</p><a class="btn primary block" href="${exitHref}">Retour</a></div>`;
    return;
  }
  let i = 0, correct = 0;
  const mistakes = [];

  const draw = () => {
    const q = list[i];
    view.innerHTML = `
      <div class="player">
        <div class="player-top">
          <a class="icon-btn" href="${exitHref}" aria-label="Quitter le quiz">✕</a>
          <div class="progress thin"><span style="width:${(i / list.length) * 100}%"></span></div>
          <span class="muted small">${i + 1}/${list.length}</span>
        </div>
        <p class="player-kicker">${title}</p>
        <article class="lesson-card card-check">
          <div class="check" data-check>
            <h3>${q.q}</h3>
            <div class="options">${optionsFor(q).map((o) => `<button class="opt" data-opt="${esc(o)}">${o}</button>`).join('')}</div>
            <div class="feedback" hidden></div>
          </div>
        </article>
        <div class="player-foot"><button class="btn primary grow" data-next disabled>${i === list.length - 1 ? 'Voir mon score' : 'Question suivante'}</button></div>
      </div>`;
    const next = view.querySelector('[data-next]');
    wireOptions(view.querySelector('[data-check]'), q, (ok, given) => {
      if (ok) correct++; else mistakes.push({ q, given });
      store.recordAnswer(q.key, ok, review);
      next.disabled = false;
      next.focus();
    });
    next.addEventListener('click', () => { if (i < list.length - 1) { i++; draw(); window.scrollTo(0, 0); } else finish(); });
  };

  const finish = () => {
    const pct = Math.round((correct / list.length) * 100);
    const gained = review ? correct * XP.review : correct * XP.correct + (pct === 100 ? XP.perfect : 0);
    if (gained) store.addXP(gained);
    onFinish?.(pct);
    if (pct >= PASS_PCT) celebrate();
    const msg = pct === 100 ? 'Sans faute, impressionnant !' : pct >= PASS_PCT ? 'Réussi, belle maîtrise !' : pct >= 40 ? 'Pas mal ! Revois les points ratés et retente.' : 'C’est en se trompant qu’on apprend. Les questions ratées reviendront en révision.';
    view.innerHTML = `
      <div class="result">
        <div class="result-emoji">${pct >= PASS_PCT ? '🏆' : '📚'}</div>
        <h2>${correct} / ${list.length}</h2>
        <p class="score-pct">${pct}%</p>
        <p class="muted">${msg}</p>
        <div class="result-stats"><span class="stat-chip">+${gained} XP</span><span class="stat-chip">🔥 ${plural(store.streak(), 'jour', 'jours')}</span></div>
        ${mistakes.length ? `<h3 class="left">À revoir</h3><ul class="mistakes">${mistakes.map(({ q, given }) => `
          <li><b>${q.q}</b><span class="ko-txt">Ta réponse : ${given}</span><span class="ok-txt">Bonne réponse : ${q.a}</span>${q.x ? `<small>${q.x}</small>` : ''}</li>`).join('')}</ul>` : ''}
        <div class="result-actions">
          <button class="btn primary block" data-retry>Recommencer</button>
          <a class="btn ghost block" href="${exitHref}">Retour</a>
        </div>
      </div>`;
    view.querySelector('[data-retry]').addEventListener('click', () => {
      list = redraw ? redraw() : shuffle(list); i = 0; correct = 0; mistakes.length = 0; draw();
    });
  };

  draw();
}

export function renderQuiz(view, sid, kind, id) {
  const s = getSubject(sid);
  if (!s?.available) { view.innerHTML = '<p class="empty">Quiz introuvable.</p>'; return; }
  const idx = questionIndex();
  const qs = (m) => m.quiz.map((q) => idx.get(`${s.id}:${q.id}`));
  let title, list, qid;
  if (kind === 'module') {
    const m = findModule(s, id);
    title = `Quiz · ${m.title}`; list = sample(qs(m), quizSize(m)); qid = m.id;
  } else if (kind === 'bilan') {
    const part = s.parts.find((p) => p.id === id);
    title = part.bilan.title;
    list = balancedSample(part.modules.map((mid) => qs(findModule(s, mid))), part.bilan.count);
    qid = part.bilan.id;
  } else {
    title = 'Examen final';
    list = balancedSample(mainModules(s).map(qs), s.finalExam.count);
    qid = 'examen';
  }
  runQuiz(view, {
    title, list,
    redraw: kind === 'module' && findModule(s, id).quizCount ? () => sample(qs(findModule(s, id)), quizSize(findModule(s, id))) : null,
    exitHref: kind === 'module' ? `#/module/${s.id}/${id}` : `#/sujet/${s.id}`,
    onFinish: (pct) => store.recordQuiz(s.id, qid, pct),
  });
}

// ---------- Révisions ----------
export function renderReviews(view) {
  const due = store.dueReviews();
  const all = Object.values(store.get().review);
  const learning = all.filter((r) => r.box <= 1).length;
  const almost = all.length - learning;
  view.innerHTML = `
    <section class="intro">
      <h2>Révisions</h2>
      <p class="muted">Les questions que tu rates reviennent ici, de plus en plus espacées (le jour même, puis 1, 3, 7 et 14 jours plus tard), jusqu’à ce qu’elles soient bien ancrées.</p>
    </section>
    <div class="review-box">
      <div class="big-num">${due.length}</div>
      <p>${due.length ? 'question(s) à revoir aujourd’hui' : 'Aucune question en attente aujourd’hui'}</p>
      ${due.length ? `<a class="btn primary block" href="#/revision/due">Commencer la révision</a>` : ''}
    </div>
    <div class="stats-grid">
      <div class="stat"><b>${learning}</b><small>en apprentissage</small></div>
      <div class="stat"><b>${almost}</b><small>presque acquises</small></div>
    </div>
    <a class="quiz-card" href="#/revision/libre">
      <span class="qc-emoji">🎲</span>
      <span><b>Révision libre</b><small>10 questions au hasard parmi ce que tu as déjà étudié</small></span>
      <span class="chev">›</span>
    </a>`;
}

export function renderReviewSession(view, mode) {
  const idx = questionIndex();
  let list;
  if (mode === 'due') {
    list = shuffle(store.dueReviews().map((k) => idx.get(k)).filter(Boolean)).slice(0, 15);
  } else {
    // Questions des modules dont au moins une leçon est faite (sinon tout).
    const pool = [];
    for (const s of SUBJECTS.filter((x) => x.available)) {
      for (const m of s.modules) {
        if (m.lessons.some((l) => store.lessonDone(s.id, l.id))) pool.push(...m.quiz.map((q) => idx.get(`${s.id}:${q.id}`)));
      }
    }
    list = sample(pool.length ? pool : [...idx.values()], 10);
  }
  runQuiz(view, { title: mode === 'due' ? 'Révision du jour' : 'Révision libre', list, exitHref: '#/revisions', review: true });
}
