// Outil « Fiches moteurs » : filtrer les moteurs et boîtes par marque, type et verdict.
import { ENGINES, VERDICT } from '../content/moteurs.js';
import { esc } from './ui.js';

const GROUPS = [['all', 'Toutes'], ['VAG', 'VW · Audi · Seat · Skoda'], ['BMW', 'BMW · Mini'], ['Autres', 'Autres']];
const TYPES = [['all', 'Tout'], ['Essence', 'Essence'], ['Diesel', 'Diesel'], ['Boîte', 'Boîtes']];
const VERDICTS = [['all', 'Tous'], ['good', '✅ Conseillé'], ['warn', '⚠️ À vérifier'], ['bad', '❌ À éviter']];

const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

export function renderToolMoteurs(view) {
  const f = { group: 'all', type: 'all', verdict: 'all', q: '' };

  const chips = (key, list) => `<div class="row-chips">${list.map(([v, l]) =>
    `<button class="fchip ${f[key] === v ? 'on' : ''}" data-k="${key}" data-v="${v}">${l}</button>`).join('')}</div>`;

  const list = () => {
    const q = norm(f.q);
    const items = ENGINES.filter((e) => (f.group === 'all' || e.group === f.group)
      && (f.type === 'all' || e.type === f.type)
      && (f.verdict === 'all' || e.verdict === f.verdict)
      && (!q || norm(`${e.name} ${e.codes} ${e.models} ${e.years}`).includes(q)));
    if (!items.length) return '<p class="empty">Aucun moteur ne correspond. Essaie un autre filtre ou un code moteur (ex : CAXA, N47, EA888).</p>';
    return items.map((e) => {
      const v = VERDICT[e.verdict];
      return `<details class="engine-card" style="--v:${v.color}">
        <summary>
          <span class="ev">${v.icon}</span>
          <span class="et"><b>${esc(e.name)}</b><small>${e.type} · ${esc(e.years)} · ${esc(e.power)}</small></span>
        </summary>
        <div class="ed">
          <p><b>${v.label}.</b> ${esc(e.tip)}</p>
          <h4>Codes moteur</h4><p class="small">${esc(e.codes)}</p>
          <h4>Modèles concernés</h4><p class="small">${esc(e.models)}</p>
          <h4>Problèmes connus</h4><ul>${e.issues.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
          <h4>À vérifier avant d’acheter</h4><ul>${e.check.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
        </div>
      </details>`;
    }).join('');
  };

  view.innerHTML = `
    <section class="intro">
      <h2>🔎 Fiches moteurs</h2>
      <p class="muted small">${ENGINES.length} moteurs et boîtes : ce qu’il faut savoir avant d’acheter. Le code moteur exact se trouve sur l’étiquette du carnet d’entretien, dans le coffre (roue de secours) ou via le numéro de châssis (VIN) chez un garage.</p>
    </section>
    <div class="tool-filters">
      <input type="search" placeholder="Rechercher : code moteur, modèle (ex. Golf 6, N47, CAXA)…" data-q>
      ${chips('group', GROUPS)}${chips('type', TYPES)}${chips('verdict', VERDICTS)}
    </div>
    <div class="verdict-legend"><span>✅ conseillé</span><span>⚠️ à vérifier avant achat</span><span>❌ à éviter sans preuve de réparation</span></div>
    <div class="engine-list" data-list>${list()}</div>
    <p class="small muted center">Fondé sur les retours d’expérience connus. Chaque voiture reste un cas particulier : l’historique d’entretien compte plus que la réputation.</p>`;

  const listEl = view.querySelector('[data-list]');
  view.querySelector('.tool-filters').addEventListener('click', (e) => {
    const b = e.target.closest('[data-k]');
    if (!b) return;
    f[b.dataset.k] = b.dataset.v;
    view.querySelectorAll(`[data-k="${b.dataset.k}"]`).forEach((x) => x.classList.toggle('on', x === b));
    listEl.innerHTML = list();
  });
  view.querySelector('[data-q]').addEventListener('input', (e) => { f.q = e.target.value; listEl.innerHTML = list(); });
}
