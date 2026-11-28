// Petits outils d'interface partagés.

export const $ = (sel, root = document) => root.querySelector(sel);
export const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

// Échappe le texte saisi par l'utilisateur avant de l'insérer dans la page.
export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => (
  { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
));

export function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export const sample = (arr, n) => shuffle(arr).slice(0, n);

let toastTimer;
export function toast(msg) {
  const el = $('#toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
}

export function openModal(html, onMount) {
  const m = $('#modal');
  m.innerHTML = `<div class="modal-backdrop" data-close></div><div class="modal-card" role="dialog" aria-modal="true">${html}</div>`;
  m.hidden = false;
  document.body.classList.add('no-scroll');
  m.querySelectorAll('[data-close]').forEach((b) => b.addEventListener('click', closeModal));
  onMount?.(m.querySelector('.modal-card'));
}

export function closeModal() {
  const m = $('#modal');
  m.hidden = true;
  m.innerHTML = '';
  document.body.classList.remove('no-scroll');
}

// Anneau de progression (SVG)
export function ring(pct, label, sub = '') {
  const r = 34, c = 2 * Math.PI * r, p = Math.max(0, Math.min(1, pct));
  return `<div class="ring">
    <svg viewBox="0 0 80 80" aria-hidden="true">
      <circle cx="40" cy="40" r="${r}" class="ring-bg"/>
      <circle cx="40" cy="40" r="${r}" class="ring-fg" stroke-dasharray="${c}" stroke-dashoffset="${c * (1 - p)}"/>
    </svg>
    <div class="ring-label"><b>${label}</b>${sub ? `<small>${sub}</small>` : ''}</div>
  </div>`;
}

// Petite explosion de confettis pour célébrer une réussite.
export function celebrate() {
  const wrap = document.createElement('div');
  wrap.className = 'confetti';
  const colors = ['var(--accent)', 'var(--accent2)', '#fff', '#a3e635'];
  for (let i = 0; i < 40; i++) {
    const s = document.createElement('i');
    s.style.left = Math.random() * 100 + '%';
    s.style.background = colors[i % colors.length];
    s.style.animationDelay = Math.random() * 0.3 + 's';
    s.style.transform = `rotate(${Math.random() * 360}deg)`;
    wrap.appendChild(s);
  }
  document.body.appendChild(wrap);
  setTimeout(() => wrap.remove(), 2200);
}

export const plural = (n, one, many) => `${n} ${n > 1 ? many : one}`;
