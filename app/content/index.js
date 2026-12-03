// Catalogue des sujets. Pour ajouter un parcours : créer un fichier comme belgique.js,
// l'importer ici et passer "available" à true.
import belgique from './belgique.js';
import auto from './auto.js';
import moto from './moto.js';
import geo from './geo.js';
import eco from './eco.js';
import adab from './adab.js';
import info from './info.js';
import reseau from './reseau.js';
import cyber from './cyber.js';
import { enrich as enrichCyber } from './cyber-plus.js';
import cyberdef from './cyberdef.js';

export const SUBJECTS = [
  { ...belgique, available: true },
  { ...auto, available: true },
  { ...moto, available: true },
  { ...geo, available: true },
  { ...eco, available: true },
  { ...info, available: true },
  { ...reseau, available: true },
  { ...enrichCyber(cyber), available: true, tool: { href: '#/outil/cyber/lien', label: '🧰 Ouvrir la boîte à outils' }, updated: '18 modules · atelier anti-arnaques · boîte à outils · conseils 2025' },
  { ...cyberdef, available: true },
  { ...adab, available: true },
];

export const getSubject = (id) => SUBJECTS.find((s) => s.id === id);

export const mainModules = (s) => s.modules.filter((m) => !m.bonus);

export function findModule(s, mid) {
  return s.modules.find((m) => m.id === mid);
}

export function findLesson(s, lid) {
  for (const m of s.modules) {
    const i = m.lessons.findIndex((l) => l.id === lid);
    if (i >= 0) return { module: m, lesson: m.lessons[i], index: i };
  }
  return null;
}

// Toutes les leçons d'un sujet, dans l'ordre du parcours.
export const allLessons = (s) => s.modules.flatMap((m) => m.lessons.map((l) => ({ module: m, lesson: l })));

// Index de toutes les questions de quiz : 'sujet:idQuestion' -> question
let qIndex;
export function questionIndex() {
  if (qIndex) return qIndex;
  qIndex = new Map();
  for (const s of SUBJECTS.filter((x) => x.available)) {
    for (const m of s.modules) {
      for (const q of m.quiz) qIndex.set(`${s.id}:${q.id}`, { ...q, key: `${s.id}:${q.id}`, sid: s.id, mid: m.id });
    }
  }
  return qIndex;
}

// Les « Le savais-tu ? » de tous les parcours, pour l'accueil.
export function allFacts() {
  const out = [];
  for (const s of SUBJECTS.filter((x) => x.available)) {
    for (const { module, lesson } of allLessons(s)) {
      for (const c of lesson.cards) if (c.t === 'fact') out.push({ sid: s.id, lid: lesson.id, text: c.b, module: module.title });
    }
  }
  return out;
}

// Durée estimée d'une leçon en minutes.
export const lessonMinutes = (l) => Math.max(2, Math.round(l.cards.length * 0.7));
