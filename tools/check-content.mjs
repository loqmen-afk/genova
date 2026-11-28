// Vérifie la cohérence du contenu : ids uniques, réponses non dupliquées, parties valides.
import belgique from '../app/content/belgique.js';
import auto from '../app/content/auto.js';
import moto from '../app/content/moto.js';
import geo from '../app/content/geo.js';
import eco from '../app/content/eco.js';
import adab from '../app/content/adab.js';
import info from '../app/content/info.js';
import reseau from '../app/content/reseau.js';
import cyber from '../app/content/cyber.js';
for (const s of [belgique, auto, moto, geo, eco, adab, info, reseau, cyber]) {
const ids = new Set(); let errors = 0, q = 0, l = 0;
const err = (m) => { errors++; console.log('ERREUR', m); };
for (const m of s.modules) {
  for (const les of m.lessons) {
    l++;
    if (ids.has(les.id)) err('id dupliqué ' + les.id); ids.add(les.id);
    for (const c of les.cards) if (c.t === 'check' && (c.w.includes(c.a) || !c.a)) err('check ' + les.id + ' ' + c.q);
  }
  for (const x of m.quiz) {
    q++;
    if (ids.has(x.id)) err('id dupliqué ' + x.id); ids.add(x.id);
    if (!x.a || !x.w?.length || x.w.includes(x.a) || new Set(x.w).size !== x.w.length) err('quiz ' + x.id);
  }
}
for (const p of s.parts) for (const mid of p.modules) if (!s.modules.find((m) => m.id === mid)) err('module manquant ' + mid);
console.log(`${s.title} : ${s.modules.length} modules, ${l} leçons, ${q} questions de quiz, ${errors} erreur(s)`);
}
