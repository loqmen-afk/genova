// Exercices d'assemblage : « Monte-le » (kits) et « Atelier moteur » (étapes).
import { shuffle, sample, celebrate } from './ui.js';
import { KITS, kitList } from '../content/kits.js';
import { STAGES, stageList } from '../content/atelier.js';

const SVGNS = 'http://www.w3.org/2000/svg';

// ---------- Dessins ----------
function sceneSVG(A, kind) {
  const layers = kind === 'kit'
    ? A.parts.map((p) => `<g data-l="${p.id}" class="lay">${p.svg}</g>`).join('') + (A.anim ? `<g data-l="__anim" class="lay">${A.anim}</g>` : '')
    : A.order.map((id) => `<g data-l="${id}" class="lay">${A.layers[id]}</g>`).join('');
  return `<svg viewBox="0 0 ${A.w} ${A.h}" role="img" aria-label="${A.title}" xmlns="${SVGNS}">${A.base || ''}${layers}<g data-fx></g></svg>`;
}
const partSVG = (A, kind, id) => {
  const info = kind === 'kit' ? A.parts.find((p) => p.id === id) : A.partsInfo[id];
  const art = kind === 'kit' ? info.svg : A.layers[id];
  return `<svg viewBox="${info.box.join(' ')}" aria-hidden="true">${art}</svg>`;
};
const info = (A, kind, id) => (kind === 'kit' ? A.parts.find((p) => p.id === id) : A.partsInfo[id]);

// ---------- Moteur de l'exercice ----------
export function mountAssembly(root, A, kind, onDone = () => {}) {
  root.innerHTML = `
    <div class="asm ${kind === 'kit' ? 'is-kit' : 'is-stage'}">
      <div class="asm-top"><span class="asm-badge">${kind === 'kit' ? '🧩 Monte-le' : '🛠️ Atelier moteur'}</span><span class="asm-count"></span></div>
      <h3 class="asm-title">${A.emoji} ${A.title}</h3>
      <p class="asm-do"></p>
      <figure class="schema-fig asm-fig">${sceneSVG(A, kind)}</figure>
      <div class="asm-panel"></div>
      <div class="feedback" hidden></div>
      <button class="btn primary block asm-next" hidden>Continuer</button>
    </div>`;
  const box = root.querySelector('.asm');
  const svg = box.querySelector('svg');
  const fx = svg.querySelector('[data-fx]');
  const $do = box.querySelector('.asm-do');
  const panel = box.querySelector('.asm-panel');
  const fb = box.querySelector('.feedback');
  const nextBtn = box.querySelector('.asm-next');
  const count = box.querySelector('.asm-count');
  const L = (id) => svg.querySelector(`[data-l="${id}"]`);
  const show = (id, drop = true) => { const g = L(id); if (g) { g.classList.add('on'); if (drop) { g.classList.remove('drop'); void g.getBBox; g.classList.add('drop'); } } };
  const hide = (id) => L(id)?.classList.remove('on');
  const say = (ok, html) => { fb.hidden = false; fb.className = `feedback ${ok ? 'ok' : 'ko'}`; fb.innerHTML = html; };
  const quiet = () => { fb.hidden = true; };
  let errors = 0, good = 0;

  // Les phases de l'exercice
  const phases = kind === 'kit'
    ? [{ ph: 'learn' }, { ph: 'stack' }, ...shuffle(A.parts).map((p) => ({ ph: 'role', p })), { ph: 'outro' }]
    : [{ ph: 'intro' }, ...A.steps.map((s) => ({ ph: 'step', s })), { ph: 'outro' }];
  let k = 0;

  const next = (label = 'Continuer') => { nextBtn.hidden = false; nextBtn.textContent = label; nextBtn.focus({ preventScroll: true }); };
  nextBtn.addEventListener('click', () => { k++; run(); box.scrollIntoView({ behavior: 'smooth', block: 'start' }); });

  const placedStage = new Set(A.pre || []);
  const stagePlaceIds = kind === 'stage' ? A.steps.filter((s) => s.t === 'place').map((s) => s.part) : [];

  function tray(ids, onPick) {
    panel.innerHTML = `<div class="asm-tray">${ids.map((id) => {
      const inf = info(A, kind, id);
      return `<button class="asm-piece" data-id="${id}">${partSVG(A, kind, id)}<span>${inf.name}</span></button>`;
    }).join('')}</div>`;
    panel.querySelector('.asm-tray').addEventListener('click', (e) => {
      const b = e.target.closest('.asm-piece');
      if (b && !b.disabled) onPick(b.dataset.id, b);
    });
  }
  const wrongBtn = (b) => { b.classList.remove('wrong'); void b.offsetWidth; b.classList.add('wrong'); };

  function run() {
    const P = phases[k];
    nextBtn.hidden = true; quiet(); panel.innerHTML = '';
    svg.classList.remove('hl');
    svg.querySelectorAll('.sel').forEach((g) => g.classList.remove('sel'));
    const stepsTotal = kind === 'kit' ? 0 : A.steps.length;
    count.textContent = P.ph === 'step' ? `Étape ${k}/${stepsTotal}` : '';

    // ----- KIT : découverte
    if (P.ph === 'learn') {
      A.parts.forEach((p) => show(p.id, false));
      $do.innerHTML = `${A.intro} <b>Touche une pièce</b> pour la repérer sur le dessin.`;
      panel.innerHTML = `<div class="asm-cards">${A.parts.map((p) => `
        <button class="asm-card" data-id="${p.id}">${partSVG(A, kind, p.id)}
          <span class="asm-card-t"><b>${p.name}</b><em>${p.role}</em><small>${p.how}</small></span></button>`).join('')}</div>`;
      panel.querySelector('.asm-cards').addEventListener('click', (e) => {
        const c = e.target.closest('.asm-card'); if (!c) return;
        const already = c.classList.contains('sel');
        panel.querySelectorAll('.asm-card').forEach((x) => x.classList.remove('sel'));
        svg.querySelectorAll('.lay.sel').forEach((g) => g.classList.remove('sel'));
        svg.classList.toggle('hl', !already);
        if (!already) { c.classList.add('sel'); L(c.dataset.id).classList.add('sel'); }
      });
      next('J’ai compris : je monte la pièce →');
    }

    // ----- KIT : empilage
    if (P.ph === 'stack') {
      A.parts.forEach((p) => hide(p.id));
      box.classList.add('ghost');
      let g = 0, streak = 0;
      const left = () => A.stack[g].filter((id) => !L(id).classList.contains('on'));
      $do.innerHTML = `<b>Assemble la pièce</b> : touche les composants dans l’ordre de montage. La silhouette grise montre où ils vont.`;
      tray(shuffle(A.parts.map((p) => p.id)), (id, b) => {
        if (left().includes(id)) {
          streak = 0; b.disabled = true; b.classList.add('placed');
          show(id);
          const p = info(A, kind, id);
          say(true, `<b>✓ ${p.name}</b><p>${p.role}.</p>`);
          panel.querySelectorAll('.asm-piece.hint').forEach((x) => x.classList.remove('hint'));
          if (!left().length) g++;
          if (g >= A.stack.length) {
            box.classList.remove('ghost');
            celebrate();
            say(true, `<b>🎉 Pièce assemblée !</b><p>${errors ? `${errors} erreur${errors > 1 ? 's' : ''} de montage.` : 'Sans aucune erreur, bravo !'}</p>`);
            next('Continuer : à quoi sert chaque pièce ? →');
          }
        } else {
          errors++; streak++; wrongBtn(b);
          say(false, `<b>Pas encore !</b><p>${A.rule}</p>`);
          if (streak >= 2) panel.querySelector(`.asm-piece[data-id="${left()[0]}"]`)?.classList.add('hint');
        }
      });
    }

    // ----- KIT : à quoi sert chaque pièce ?
    if (P.ph === 'role') {
      const p = P.p;
      A.parts.forEach((x) => show(x.id, false));
      svg.classList.add('hl'); L(p.id).classList.add('sel');
      const n = phases.filter((x) => x.ph === 'role').indexOf(P) + 1;
      count.textContent = `Question ${n}/${A.parts.length}`;
      $do.innerHTML = `À quoi sert : <b>${p.name}</b> ?`;
      const opts = shuffle([p.role, ...sample(A.parts.filter((x) => x.id !== p.id).map((x) => x.role), 2)]);
      panel.innerHTML = `<div class="options">${opts.map((o) => `<button class="opt" data-o="${encodeURIComponent(o)}">${o}</button>`).join('')}</div>`;
      panel.querySelector('.options').addEventListener('click', (e) => {
        const b = e.target.closest('.opt'); if (!b || panel.querySelector('.opt.right')) return;
        const ok = decodeURIComponent(b.dataset.o) === p.role;
        if (ok) good++;
        panel.querySelectorAll('.opt').forEach((x) => { x.disabled = true; if (decodeURIComponent(x.dataset.o) === p.role) x.classList.add('right'); });
        if (!ok) b.classList.add('wrong');
        say(ok, `<b>${ok ? 'Exact !' : `Non : ${p.role.toLowerCase()}.`}</b><p>${p.how}</p>`);
        next();
      });
    }

    // ----- ATELIER : introduction
    if (P.ph === 'intro') {
      (A.pre || []).forEach((id) => show(id, false));
      // Les poulies démarrent décalées : c'est à toi de les caler
      A.steps.filter((s) => s.t === 'align').forEach((s) => {
        const g = L(s.layer)?.querySelector('[data-rot]');
        if (g) { g.dataset.a = s.start; g.style.transform = `rotate(${s.start}deg)`; }
      });
      $do.innerHTML = A.intro;
      next('Commencer l’atelier →');
    }

    // ----- ATELIER : une étape
    if (P.ph === 'step') {
      const s = P.s;
      (s.show || []).forEach((id) => show(id, false));
      (s.hide || []).forEach(hide);
      $do.innerHTML = s.do || s.q || '';
      const done = (extra = '') => { say(true, `<b>✓ Bien joué</b>${s.x ? `<p>${s.x}</p>` : ''}${extra}`); next(k === phases.length - 2 ? 'Voir le bilan →' : 'Étape suivante →'); };

      if (s.t === 'place') {
        const ids = shuffle([...stagePlaceIds.filter((id) => !placedStage.has(id)), ...(A.distract || []).filter((id) => A.partsInfo[id])]);
        let streak = 0;
        tray([...new Set(ids)], (id, b) => {
          if (id === s.part) {
            placedStage.add(id); b.disabled = true; show(id);
            panel.innerHTML = '';
            done();
          } else {
            errors++; streak++; wrongBtn(b);
            say(false, `<b>Pas cette pièce.</b><p>${s.hint || ''}</p>`);
            if (streak >= 2) panel.querySelector(`.asm-piece[data-id="${s.part}"]`)?.classList.add('hint');
          }
        });
      }

      if (s.t === 'tap') {
        if (s.reveal) show(s.reveal, false);
        fx.innerHTML = s.spots.map(([x, y], i) => `<g class="spot" data-s="${i}" transform="translate(${x} ${y})"><circle r="13" class="spot-hit"/><circle r="8" class="spot-ring"/><circle r="3" class="spot-dot"/></g>`).join('');
        let left = s.spots.length;
        fx.onclick = (e) => {
          const sp = e.target.closest('.spot'); if (!sp || sp.classList.contains('done')) return;
          sp.classList.add('done');
          if (s.reveal) svg.querySelector(`[data-l="${s.reveal}"] [data-k="${sp.dataset.s}"]`)?.classList.add('on', 'drop');
          if (--left === 0) { fx.onclick = null; setTimeout(() => { fx.innerHTML = ''; }, 500); done(); }
        };
      }

      if (s.t === 'bolts') {
        const host = s.show?.length ? L(s.show[0]) : fx;
        let grp = svg.querySelector(`[data-bolts="${s.key || k}"]`);
        if (!grp) {
          grp = document.createElementNS(SVGNS, 'g');
          grp.setAttribute('data-bolts', s.key || k);
          grp.innerHTML = s.bolts.map(([x, y], i) => `<g class="bolt" data-b="${i}" data-rot="0" transform="translate(${x} ${y})"><circle r="12" class="bolt-hit"/><circle r="7.5" class="bolt-head"/><path d="M-4.5 0 H4.5" class="bolt-mark"/><text class="bolt-n" y="-12" text-anchor="middle"></text></g>`).join('');
          host.appendChild(grp);
        }
        grp.querySelectorAll('.bolt').forEach((b) => { b.classList.remove('done', 'hint', 'miss'); b.querySelector('.bolt-n').textContent = ''; });
        $do.innerHTML = `${s.do} <span class="asm-pass">${s.pass}</span>`;
        let ptr = 0, streak = 0;
        grp.onclick = (e) => {
          const b = e.target.closest('.bolt'); if (!b || b.classList.contains('done') || ptr >= s.order.length) return;
          if (Number(b.dataset.b) === s.order[ptr]) {
            streak = 0;
            const rot = Number(b.dataset.rot) + 90; b.dataset.rot = rot;
            b.querySelector('.bolt-mark').style.transform = `rotate(${rot}deg)`;
            b.classList.add('done'); b.querySelector('.bolt-n').textContent = ++ptr;
            grp.querySelectorAll('.bolt.hint').forEach((x) => x.classList.remove('hint'));
            quiet();
            if (ptr === s.order.length) { grp.onclick = null; done(); }
          } else {
            errors++; streak++;
            b.classList.remove('miss'); void b.getBBox(); b.classList.add('miss');
            say(false, `<b>Pas celle-ci.</b><p>${s.hint}</p>`);
            if (streak >= 2) grp.querySelector(`.bolt[data-b="${s.order[ptr]}"]`).classList.add('hint');
          }
        };
      }

      if (s.t === 'choice') {
        const opts = shuffle([s.a, ...s.w]);
        panel.innerHTML = `<div class="options">${opts.map((o) => `<button class="opt" data-o="${encodeURIComponent(o)}">${o}</button>`).join('')}</div>`;
        panel.querySelector('.options').addEventListener('click', (e) => {
          const b = e.target.closest('.opt'); if (!b || panel.querySelector('.opt.right')) return;
          const ok = decodeURIComponent(b.dataset.o) === s.a;
          if (!ok) { errors++; b.classList.add('wrong'); }
          panel.querySelectorAll('.opt').forEach((x) => { x.disabled = true; if (decodeURIComponent(x.dataset.o) === s.a) x.classList.add('right'); });
          if (ok) done(); else { say(false, `<b>Non : ${s.a.charAt(0).toLowerCase()}${s.a.slice(1)}.</b>${s.x ? `<p>${s.x}</p>` : ''}`); next(); }
        });
      }

      if (s.t === 'align') {
        const g = L(s.layer).querySelector('[data-rot]');
        let a = Number(g.dataset.a ?? s.start);
        const apply = () => { g.dataset.a = a; g.style.transform = `rotate(${a}deg)`; };
        apply();
        panel.innerHTML = `<div class="asm-rot"><button class="btn ghost" data-r="-30">⟲ Tourner</button><button class="btn ghost" data-r="30">Tourner ⟳</button></div>`;
        panel.querySelector('.asm-rot').addEventListener('click', (e) => {
          const b = e.target.closest('[data-r]'); if (!b) return;
          a += Number(b.dataset.r); apply();
          if (((a % 360) + 360) % 360 === s.target) { panel.querySelectorAll('button').forEach((x) => { x.disabled = true; }); done(); }
        });
      }

      if (s.t === 'turn') {
        panel.innerHTML = '<button class="btn ghost block" data-turn>↻ Faire 2 tours de vilebrequin</button>';
        panel.querySelector('[data-turn]').addEventListener('click', (e) => {
          e.target.disabled = true;
          for (const [id, deg] of [['crankP', 720], ['camP', 360]]) {
            const g = L(id).querySelector('[data-rot]');
            const a = Number(g.dataset.a || 0) + deg;
            g.dataset.a = a; g.style.transition = 'transform 3s ease-in-out'; g.style.transform = `rotate(${a}deg)`;
          }
          setTimeout(done, 3100);
        });
      }

      if (s.t === 'run') {
        panel.innerHTML = '<button class="btn primary block" data-run>▶ Démarrer le moteur</button>';
        panel.querySelector('[data-run]').addEventListener('click', (e) => {
          e.target.remove();
          show('fire', false); svg.classList.add('running');
          setTimeout(() => { celebrate(); done(); }, 1600);
        });
      }
    }

    // ----- Bilan
    if (P.ph === 'outro') {
      $do.innerHTML = '';
      if (kind === 'kit') { A.parts.forEach((p) => show(p.id, false)); if (A.anim) show('__anim', false); }
      const score = kind === 'kit'
        ? `Montage : ${errors ? `${errors} erreur${errors > 1 ? 's' : ''}` : 'parfait'} · Rôles : ${good}/${A.parts.length}`
        : (errors ? `${errors} erreur${errors > 1 ? 's' : ''} pendant l’atelier` : 'Atelier réussi sans erreur 👏');
      panel.innerHTML = `<div class="asm-outro"><div class="callout-head">${kind === 'kit' ? '⚙️ Comment ça marche' : '✅ Bilan de l’atelier'}</div><div class="prose">${A.outro}</div><p class="asm-score">${score}</p></div>`;
      onDone();
    }
  }
  run();
}

// ---------- Page « Atelier » (accès libre depuis le parcours mécanique) ----------
export function renderAtelier(view, kind, id) {
  if (kind === 'kit' && KITS[id]) return mountPage(view, KITS[id], 'kit');
  if (kind === 'etape' && STAGES[id]) return mountPage(view, STAGES[id], 'stage');
  view.innerHTML = `
    <section class="hero"><h2>🛠️ L’atelier</h2><p class="muted">Démonte, remonte, serre, cale : apprends la mécanique avec tes mains (virtuelles).</p></section>
    <div class="section-head"><h3>Monte ton moteur, étape par étape</h3></div>
    <div class="atelier-list">${stageList().map((s, i) => `<a class="glass-row" href="#/atelier/etape/${s.id}"><span class="ar-n">${i + 1}</span><span><b>${s.title}</b><small>${s.steps.length} étapes</small></span><span class="chev">›</span></a>`).join('')}</div>
    <div class="section-head"><h3>Monte-le : une pièce, ses composants</h3></div>
    <div class="atelier-list">${kitList().map((k) => `<a class="glass-row" href="#/atelier/kit/${k.id}"><span class="ar-n">${k.emoji}</span><span><b>${k.title}</b><small>${k.parts.length} composants</small></span><span class="chev">›</span></a>`).join('')}</div>`;
}
function mountPage(view, A, kind) {
  view.innerHTML = '<div class="atelier-page"></div><div class="atelier-after" hidden></div>';
  const after = view.querySelector('.atelier-after');
  mountAssembly(view.querySelector('.atelier-page'), A, kind, () => {
    const list = kind === 'kit' ? kitList() : stageList();
    const nx = list[list.indexOf(A) + 1];
    after.hidden = false;
    after.innerHTML = `${nx ? `<a class="btn primary block" href="#/atelier/${kind === 'kit' ? 'kit' : 'etape'}/${nx.id}">Suivant : ${nx.title}</a>` : ''}<a class="btn ghost block" href="#/atelier">Retour à l’atelier</a>`;
  });
}
