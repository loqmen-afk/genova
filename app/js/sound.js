// Labo des sons : bruits de moteur synthétisés en direct (Web Audio), sans aucun enregistrement.
// Chaque moteur est recréé à partir de sa physique : nombre de cylindres, intervalles d'allumage,
// résonance de l'échappement, claquement du diesel, sifflement du turbo, cognement de bielle…
import { shuffle } from './ui.js';

// angles : instants d'explosion sur un cycle complet (720° de vilebrequin)
// amp : force relative de chaque explosion (le V8 « crossplane » doit son glouglou à ces écarts)
export const ENGINES = {
  i4: { name: '4 cylindres essence', emoji: '🚗', idle: 850, max: 6500, angles: [0, 180, 360, 540], f: 115, tau: .006, crack: .35, lp: 2400,
    desc: 'Une explosion tous les demi-tours : son régulier et doux, qui monte haut dans les tours. Golf TSI, A3, Mini.' },
  diesel: { name: '4 cylindres diesel', emoji: '🛢️', idle: 800, max: 4500, angles: [0, 180, 360, 540], f: 62, tau: .009, crack: .15, clatter: .9, lp: 1900,
    desc: 'Le « claquement » sec vient de l’auto-inflammation : le gazole s’enflamme d’un coup sous la compression. Plus grave, il tourne moins vite.' },
  v6: { name: 'V6 essence', emoji: '🏎️', idle: 750, max: 6800, angles: [0, 120, 240, 360, 480, 600], f: 98, tau: .008, crack: .3, lp: 2700,
    desc: 'Six explosions par cycle : plus rond et plus « plein » qu’un 4 cylindres. Audi 3.0 TFSI, BMW 6 en ligne (même rythme).' },
  v8: { name: 'V8 (vilebrequin crossplane)', emoji: '🔥', idle: 650, max: 6500, angles: [0, 90, 180, 270, 360, 450, 540, 630],
    amp: [1, .62, 1, .95, .6, 1, .66, .58], f: 74, tau: .013, crack: .25, lp: 1700, gain: 1.15,
    desc: 'Le fameux glouglou : chaque rangée de cylindres n’explose pas à intervalles réguliers, l’échappement reçoit des coups inégaux. Audi RS6, BMW M5.' },
  twin: { name: 'Bicylindre moto 270°', emoji: '🏍️', idle: 1300, max: 9500, angles: [0, 270], f: 86, tau: .012, crack: .3, lp: 2300,
    desc: 'Deux explosions décalées de 270° puis 450° : un rythme « boiteux » qui imite un V-twin. C’est le moteur CP2 de la Ténéré 700.' },
  mono: { name: 'Monocylindre', emoji: '🛵', idle: 1500, max: 8500, angles: [0], f: 70, tau: .016, crack: .35, lp: 2000,
    desc: 'Une seule explosion tous les deux tours : le « pop-pop » des motos d’enduro et des tondeuses.' },
  boxer: { name: 'Bicylindre à plat (boxer)', emoji: '🏍️', idle: 1050, max: 8000, angles: [0, 360], f: 64, tau: .014, crack: .25, lp: 1800,
    desc: 'Deux cylindres face à face, une explosion par tour : un son grave et régulier. BMW R 1250 GS.' },
  i4moto: { name: '4 cylindres moto sportive', emoji: '🏁', idle: 1300, max: 14000, angles: [0, 180, 360, 540], f: 150, tau: .004, crack: .4, lp: 3400,
    desc: 'Un 4 cylindres léger qui tourne au-delà de 14 000 tr/min : il « hurle » dans les tours. Sportives et roadsters japonais.' },
  turbo: { name: '4 cylindres turbo', emoji: '🌀', idle: 850, max: 6500, angles: [0, 180, 360, 540], f: 108, tau: .006, crack: .3, lp: 2000, whistle: true,
    desc: 'Le même 4 cylindres, avec le sifflement aigu du turbo qui monte avec le régime (jusqu’à 200 000 tr/min pour la turbine).' },
  bielle: { name: 'Bruit de bielle (panne)', emoji: '⚠️', idle: 850, max: 5000, angles: [0, 180, 360, 540], f: 110, tau: .006, crack: .3, lp: 2600, knock: .7,
    desc: 'Un cognement métallique grave à chaque tour, qui s’amplifie quand on accélère : coussinets usés, faute d’huile. Arrêt immédiat !' },
  bougie: { name: 'Étincelle de bougie', emoji: '⚡', spark: true, idle: 600, max: 3000,
    desc: 'Le claquement sec de l’étincelle (20 000 à 40 000 volts) qui saute entre les électrodes, comme quand on teste une bougie hors du moteur.' },
};

let ctx = null, cur = null;
const audio = () => (ctx ||= new (window.AudioContext || window.webkitAudioContext)());

// Fabrique ~1,5 s de son pour un moteur à un régime donné
function render(E, rpm) {
  const ac = audio(), sr = ac.sampleRate;
  const cycle = 120 / rpm;                       // un cycle = 2 tours
  const n = Math.max(2, Math.ceil(1.6 / cycle));
  const len = Math.round(n * cycle * sr);
  const buf = ac.createBuffer(1, len, sr);
  const d = buf.getChannelData(0);
  const add = (t0, amp, f, tau, noise, clat) => {
    const start = Math.round(t0 * sr), span = Math.round(tau * 6 * sr);
    for (let i = 0; i < span; i++) {
      const t = i / sr, k = (start + i) % len;
      const env = Math.exp(-t / tau);
      let v = Math.sin(2 * Math.PI * f * t) * env;                         // coup sourd de l'échappement
      v += (Math.random() * 2 - 1) * noise * Math.exp(-t / (tau * .3));   // souffle de l'explosion
      if (clat) v += Math.sin(2 * Math.PI * 3100 * t) * clat * Math.exp(-t / .0012); // claquement diesel
      d[k] += v * amp;
    }
  };
  if (E.spark) {
    // Claquements secs d'étincelle, à intervalle presque régulier
    const every = 60 / rpm * 2;
    for (let t = 0; t < len / sr; t += every * (0.9 + Math.random() * .2)) {
      const start = Math.round(t * sr);
      for (let i = 0; i < sr * .004; i++) {
        const k = (start + i) % len, tt = i / sr;
        d[k] += ((Math.random() * 2 - 1) * Math.exp(-tt / .0006) + Math.sin(2 * Math.PI * 5200 * tt) * .4 * Math.exp(-tt / .0015)) * .9;
      }
    }
    return buf;
  }
  for (let c = 0; c < n; c++) {
    E.angles.forEach((a, j) => {
      const jitter = (Math.random() - .5) * .04 * (cycle / E.angles.length);
      const amp = (E.amp ? E.amp[j] : 1) * (0.85 + Math.random() * .3);
      add(c * cycle + (a / 720) * cycle + jitter, amp, E.f * (0.97 + Math.random() * .06), E.tau, E.crack, E.clatter ? E.clatter * (0.8 + Math.random() * .4) : 0);
    });
    if (E.knock) {
      for (const rev of [0, 360]) {
        const start = Math.round((c * cycle + (rev / 720) * cycle + cycle * .08) * sr);
        for (let i = 0; i < sr * .03; i++) {
          const t = i / sr, k = (start + i) % len;
          d[k] += (Math.sin(2 * Math.PI * 1750 * t) + .5 * Math.sin(2 * Math.PI * 2630 * t)) * E.knock * Math.exp(-t / .006);
        }
      }
    }
  }
  // normalisation
  let peak = 0; for (let i = 0; i < len; i++) peak = Math.max(peak, Math.abs(d[i]));
  if (peak) for (let i = 0; i < len; i++) d[i] /= peak;
  return buf;
}

function shaper(ac) {
  const ws = ac.createWaveShaper(), curve = new Float32Array(1024);
  for (let i = 0; i < 1024; i++) { const x = i / 512 - 1; curve[i] = Math.tanh(2.2 * x); }
  ws.curve = curve; return ws;
}

export function stop() {
  if (!cur) return;
  const { src, gain, osc, ac } = cur;
  gain.gain.setTargetAtTime(0, ac.currentTime, .05);
  setTimeout(() => { try { src.stop(); osc?.stop(); } catch { /* déjà arrêté */ } }, 200);
  cur.onStop?.();
  cur = null;
}

export function play(id, rpm, onStop) {
  stop();
  const E = ENGINES[id], ac = audio();
  if (ac.state === 'suspended') ac.resume();
  rpm = rpm || E.idle;
  const src = ac.createBufferSource();
  src.buffer = render(E, rpm); src.loop = true;
  const lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = E.lp || 6000; lp.Q.value = .7;
  const gain = ac.createGain(); gain.gain.value = 0;
  src.connect(lp); lp.connect(shaper(ac)).connect(gain).connect(ac.destination);
  gain.gain.setTargetAtTime(.32 * (E.gain || 1), ac.currentTime, .05);
  let osc = null, og = null;
  if (E.whistle) {
    osc = ac.createOscillator(); og = ac.createGain();
    osc.type = 'sine'; og.gain.value = 0;
    osc.connect(og).connect(gain); osc.start();
  }
  src.start();
  cur = { id, E, src, gain, lp, osc, og, ac, rpm, base: rpm, onStop };
  setRpm(rpm);
}

// Change le régime : on accélère la lecture tout de suite, puis on recalcule un son propre
let regen = null;
export function setRpm(rpm) {
  if (!cur) return;
  const { E, src, lp, osc, og, ac } = cur;
  cur.rpm = rpm;
  src.playbackRate.setTargetAtTime(rpm / cur.base, ac.currentTime, .06);
  if (E.lp) lp.frequency.setTargetAtTime(E.lp * (0.8 + rpm / E.max), ac.currentTime, .08);
  if (osc) {
    const r = (rpm - E.idle) / (E.max - E.idle);
    osc.frequency.setTargetAtTime(2400 + r * 5200, ac.currentTime, .15);
    og.gain.setTargetAtTime(.02 + r * .1, ac.currentTime, .15);
  }
  clearTimeout(regen);
  regen = setTimeout(() => {
    if (!cur || Math.abs(cur.rpm / cur.base - 1) < .08) return;
    const { id, rpm: r, onStop: os } = cur;
    cur.onStop = null; play(id, r, os);
  }, 350);
}
export const playing = () => cur?.id || null;
export const currentRpm = () => cur?.rpm || 0;

// Coup d'accélérateur : montée puis retombée au ralenti
export function blip() {
  if (!cur) return;
  const { E } = cur, t0 = performance.now(), peak = Math.min(E.max, E.idle * 4.2);
  const step = () => {
    if (!cur) return;
    const t = (performance.now() - t0) / 1000;
    const r = t < .45 ? E.idle + (peak - E.idle) * (t / .45) : Math.max(E.idle, peak - (peak - E.idle) * ((t - .45) / 1.1));
    setRpm(Math.round(r));
    if (t < 1.6) requestAnimationFrame(step);
  };
  step();
}

window.addEventListener('hashchange', stop);
document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); });

// ---------- Carte « Écoute » ----------
const yt = (q) => `https://www.youtube.com/results?search_query=${encodeURIComponent(q)}`;
export function soundCardHTML(c) {
  return `<div class="snd" data-snd>
    ${c.h ? `<h3>${c.h}</h3>` : ''}${c.b ? `<div class="prose">${c.b}</div>` : ''}
    <div class="snd-list">${c.engines.map((id) => { const E = ENGINES[id]; return `
      <button class="snd-btn" data-e="${id}"><span class="snd-ico">${E.emoji}</span><span class="snd-t"><b>${E.name}</b><small>${E.desc}</small></span><span class="snd-play">▶</span></button>`; }).join('')}</div>
    <div class="snd-ctrl" hidden>
      <label class="snd-rpm">Régime <b data-rpm>0</b> tr/min<input type="range" data-slider min="600" max="7000" step="50"></label>
      <button class="btn ghost" data-blip>🦶 Coup d’accélérateur</button>
    </div>
    <p class="small muted snd-note">🔈 Sons recréés par l’application à partir de la physique du moteur. Sur iPhone, désactive le mode silencieux. Pour le vrai son :</p>
    <div class="video-grid">${(c.yt || c.engines.map((id) => [`Vrai son : ${ENGINES[id].name}`, `${ENGINES[id].name} son moteur`])).map(([l, q]) => `<a class="video-card" href="${yt(q)}" target="_blank" rel="noopener"><span class="vc-play">▶</span><span>${l}</span></a>`).join('')}</div>
  </div>`;
}
export function wireSound(root) {
  const ctrl = root.querySelector('.snd-ctrl'), slider = root.querySelector('[data-slider]'), out = root.querySelector('[data-rpm]');
  const reset = () => { root.querySelectorAll('.snd-btn').forEach((b) => b.classList.remove('on')); ctrl.hidden = true; };
  root.querySelector('.snd-list').addEventListener('click', (e) => {
    const b = e.target.closest('.snd-btn'); if (!b) return;
    if (b.classList.contains('on')) { stop(); return; }
    const E = ENGINES[b.dataset.e];
    play(b.dataset.e, E.idle, reset);
    root.querySelectorAll('.snd-btn').forEach((x) => x.classList.toggle('on', x === b));
    ctrl.hidden = false;
    slider.min = E.idle; slider.max = E.max; slider.value = E.idle; out.textContent = E.idle;
    root.querySelector('[data-blip]').hidden = !!E.spark;
  });
  slider.addEventListener('input', () => { setRpm(Number(slider.value)); out.textContent = slider.value; });
  root.querySelector('[data-blip]').addEventListener('click', () => {
    blip();
    const t = setInterval(() => { if (!playing()) return clearInterval(t); slider.value = currentRpm(); out.textContent = currentRpm(); }, 60);
    setTimeout(() => clearInterval(t), 1700);
  });
}

// ---------- Quiz à l'oreille ----------
export function soundQuizHTML(c) {
  return `<div class="exo" data-sndq>
    <div class="check-tag">👂 Reconnais à l’oreille</div>
    <h3>${c.q || 'Quel moteur entends-tu ?'}</h3>
    <button class="btn ghost block snd-mystery" data-listen>▶ Écouter le moteur mystère</button>
    <div class="options" hidden></div>
    <div class="feedback" hidden></div>
  </div>`;
}
export function wireSoundQuiz(root, c, onDone) {
  const answer = c.a, opts = shuffle([answer, ...c.w]);
  const box = root.querySelector('.options'), fb = root.querySelector('.feedback'), listen = root.querySelector('[data-listen]');
  box.innerHTML = opts.map((id) => `<button class="opt" data-e="${id}">${ENGINES[id].emoji} ${ENGINES[id].name}</button>`).join('');
  listen.addEventListener('click', () => {
    if (playing() === answer) { stop(); listen.textContent = '▶ Réécouter'; return; }
    play(answer, ENGINES[answer].idle, () => { listen.textContent = '▶ Réécouter'; });
    setTimeout(() => { if (playing() === answer) blip(); }, 1200);
    listen.textContent = '⏹ Arrêter';
    box.hidden = false;
  });
  box.addEventListener('click', (e) => {
    const b = e.target.closest('.opt'); if (!b || box.querySelector('.right')) return;
    const ok = b.dataset.e === answer;
    box.querySelectorAll('.opt').forEach((x) => { x.disabled = true; if (x.dataset.e === answer) x.classList.add('right'); });
    if (!ok) b.classList.add('wrong');
    fb.hidden = false; fb.className = `feedback ${ok ? 'ok' : 'ko'}`;
    fb.innerHTML = `<b>${ok ? 'Bien entendu !' : `C’était : ${ENGINES[answer].name}.`}</b><p>${c.x || ENGINES[answer].desc}</p>`;
    onDone(ok);
  });
}

// ---------- Page « Labo des sons » ----------
export function renderSoundLab(view) {
  view.innerHTML = `<section class="hero"><h2>🔊 Le labo des sons</h2><p class="muted">Écoute, fais monter le régime, compare. Un bon mécanicien reconnaît un moteur, et une panne, à l’oreille.</p></section>
    <article class="lesson-card">${soundCardHTML({ h: 'Les moteurs de voiture', engines: ['i4', 'diesel', 'turbo', 'v6', 'v8'] })}</article>
    <article class="lesson-card" style="margin-top:12px">${soundCardHTML({ h: 'Les moteurs de moto', engines: ['mono', 'twin', 'boxer', 'i4moto'] })}</article>
    <article class="lesson-card" style="margin-top:12px">${soundCardHTML({ h: 'Les bruits à reconnaître', engines: ['bougie', 'bielle'], yt: [['Bruit de bielle : à quoi ça ressemble', 'bruit de bielle moteur son'], ['Tester une bougie d’allumage (étincelle)', 'tester étincelle bougie allumage']] })}</article>`;
  view.querySelectorAll('[data-snd]').forEach(wireSound);
}
