// Niveaux, défi du jour, citation du jour et recherche de leçons.
import * as store from './store.js';
import { dayKey } from './store.js';
import { SUBJECTS, allLessons, findLesson } from '../content/index.js';
import { toast } from './ui.js';

// ---------- Niveaux : 1 000 XP par niveau ----------
export const XP_PER_LEVEL = 1000;
export function level(xp = store.get().xp) {
  const lv = Math.floor(xp / XP_PER_LEVEL) + 1;
  const inLevel = xp % XP_PER_LEVEL;
  const nextReward = Math.ceil((lv + 1) / 5) * 5; // une récompense tous les 5 niveaux
  return { lv, inLevel, pct: inLevel / XP_PER_LEVEL, nextReward };
}

export const REWARDS = { 5: '🥉 Badge Bronze', 10: '🪖 Casque d’or', 15: '🥈 Badge Argent', 20: '🏅 Badge Or', 25: '💎 Badge Diamant', 30: '👑 Couronne du savoir' };
export const rewardName = (lv) => REWARDS[lv] || `🏆 Trophée niveau ${lv}`;

// ---------- Citation du jour ----------
const QUOTES = [
  ['La connaissance est une richesse qui ne s’épuise jamais.', 'Proverbe'],
  ['L’éducation est l’arme la plus puissante pour changer le monde.', 'Nelson Mandela'],
  ['Apprendre sans réfléchir est vain ; réfléchir sans apprendre est dangereux.', 'Confucius'],
  ['Le savoir est le seul bien qui grandit quand on le partage.', 'Proverbe'],
  ['Petit à petit, l’oiseau fait son nid.', 'Proverbe'],
  ['La patience est la clé de la réussite.', 'Proverbe arabe'],
  ['Investir dans le savoir rapporte les meilleurs intérêts.', 'Attribué à Benjamin Franklin'],
  ['Celui qui pose une question a l’air bête cinq minutes ; celui qui n’en pose pas le reste toute sa vie.', 'Proverbe chinois'],
];
const hash = (s) => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 11);
export const quoteOfDay = () => QUOTES[hash(dayKey()) % QUOTES.length];

// ---------- Défi du jour : une leçon pas encore faite, la même toute la journée ----------
export const DAILY_XP = 100;
export function dailyChallenge() {
  const st = store.get();
  const k = dayKey();
  // Le choix du jour est mémorisé : il ne change pas si tu fais d'autres leçons entre-temps.
  if (st.daily?.day !== k) {
    const pool = [];
    for (const s of SUBJECTS.filter((x) => x.available)) {
      for (const { lesson } of allLessons(s)) if (!store.lessonDone(s.id, lesson.id)) pool.push(`${s.id}/${lesson.id}`);
    }
    if (!pool.length) return null;
    st.daily = { day: k, key: pool[hash(k + 'defi') % pool.length] };
  }
  const [sid, lid] = st.daily.key.split('/');
  const s = SUBJECTS.find((x) => x.id === sid);
  const f = s && findLesson(s, lid);
  if (!f) { st.daily = null; return null; }
  return { s, module: f.module, lesson: f.lesson, href: `#/lecon/${sid}/${lid}`, claimed: st.dailyClaimed === k };
}

// À appeler quand une leçon est terminée : donne le bonus si c'est le défi du jour.
export function claimDaily(sid, lid) {
  const d = dailyChallenge();
  if (!d || d.claimed || d.s.id !== sid || d.lesson.id !== lid) return false;
  store.update((st) => { st.dailyClaimed = dayKey(); });
  store.addXP(DAILY_XP);
  toast(`🎯 Défi du jour réussi : +${DAILY_XP} XP`);
  return true;
}

// ---------- À explorer : un parcours pas encore commencé ----------
export function toExplore() {
  const list = SUBJECTS.filter((s) => s.available && !allLessons(s).some((x) => store.lessonDone(s.id, x.lesson.id)));
  const pool = list.length ? list : SUBJECTS.filter((s) => s.available);
  return pool[hash(dayKey() + 'explore') % pool.length];
}

// ---------- Recherche dans toutes les leçons ----------
const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/<[^>]+>/g, ' ');
let INDEX = null;
function buildIndex() {
  INDEX = [];
  for (const s of SUBJECTS.filter((x) => x.available)) {
    INDEX.push({ kind: 'Parcours', title: s.title, sub: s.tagline, href: `#/sujet/${s.id}`, emoji: s.emoji, text: norm(`${s.title} ${s.tagline}`) });
    for (const m of s.modules) {
      INDEX.push({ kind: 'Module', title: m.title, sub: s.title, href: `#/module/${s.id}/${m.id}`, emoji: m.emoji, text: norm(`${m.title} ${m.summary}`) });
      for (const l of m.lessons) {
        const body = l.cards.map((c) => [c.h, c.b, c.q].filter(Boolean).join(' ')).join(' ');
        INDEX.push({ kind: 'Leçon', title: l.title, sub: `${s.title} · ${m.title}`, href: `#/lecon/${s.id}/${l.id}`, emoji: m.emoji, text: norm(`${l.title} ${l.title} ${body}`) });
      }
    }
  }
  INDEX.push({ kind: 'Outil', title: 'Fiches moteurs', sub: 'Mécanique automobile', href: '#/outil/moteurs', emoji: '🔎', text: norm('fiches moteurs code moteur fiabilite tsi tdi bmw audi golf') });
  INDEX.push({ kind: 'Outil', title: 'Analyseur de lien', sub: 'Cybersécurité', href: '#/outil/cyber/lien', emoji: '🔗', text: norm('analyser lien url phishing arnaque domaine') });
  INDEX.push({ kind: 'Outil', title: 'Testeur de mot de passe', sub: 'Cybersécurité', href: '#/outil/cyber/mdp', emoji: '🔑', text: norm('mot de passe tester generer phrase de passe') });
  INDEX.push({ kind: 'Outil', title: 'Simulation d’attaque', sub: 'Cyber défense', href: '#/simulation', emoji: '🚨', text: norm('simulation attaque defendre site incident') });
}

export function search(q) {
  if (!INDEX) buildIndex();
  const words = norm(q).split(/\s+/).filter((w) => w.length > 1);
  if (!words.length) return [];
  return INDEX
    .map((it) => {
      let score = 0;
      for (const w of words) {
        if (!it.text.includes(w)) return null;
        score += norm(it.title).includes(w) ? 5 : 1;
      }
      if (it.kind !== 'Leçon') score += 2;
      return { ...it, score };
    })
    .filter(Boolean)
    .sort((a, b) => b.score - a.score)
    .slice(0, 8);
}
