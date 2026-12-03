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
  ['Science sans conscience n’est que ruine de l’âme.', 'François Rabelais'],
  ['L’éducation est l’arme la plus puissante pour changer le monde.', 'Nelson Mandela'],
  ['Apprendre sans réfléchir est vain ; réfléchir sans apprendre est dangereux.', 'Confucius'],
  ['Ce que l’on conçoit bien s’énonce clairement, et les mots pour le dire arrivent aisément.', 'Nicolas Boileau'],
  ['Rien ne sert de courir ; il faut partir à point.', 'Jean de La Fontaine'],
  ['Patience et longueur de temps font plus que force ni que rage.', 'Jean de La Fontaine'],
  ['Investir dans le savoir rapporte les meilleurs intérêts.', 'Attribué à Benjamin Franklin'],
  ['Je sais que je ne sais rien.', 'Socrate, rapporté par Platon'],
  ['Et dis : « Ô mon Seigneur, accroît mes connaissances. »', 'Coran, sourate Tâ-Hâ (20:114)'],
  ['Quiconque emprunte un chemin à la recherche d’une science, Allah lui facilite un chemin vers le Paradis.', 'Hadith rapporté par Muslim'],
  ['Lis ! Au nom de ton Seigneur qui a créé.', 'Coran, sourate Al-‘Alaq (96:1)'],
  ['Un voyage de mille lieues commence toujours par un premier pas.', 'Lao Tseu'],
  ['Il n’y a pas de vent favorable pour celui qui ne sait pas où il va.', 'Sénèque'],
  ['Ce n’est pas parce que les choses sont difficiles que nous n’osons pas ; c’est parce que nous n’osons pas qu’elles sont difficiles.', 'Sénèque'],
  ['Vis comme si tu devais mourir demain. Apprends comme si tu devais vivre toujours.', 'Attribué à Gandhi'],
  ['Je ne perds jamais : soit je gagne, soit j’apprends.', 'Attribué à Nelson Mandela'],
  ['Celui qui déplace une montagne commence par déplacer de petites pierres.', 'Attribué à Confucius'],
  ['La lecture est à l’esprit ce que l’exercice est au corps.', 'Joseph Addison'],
  ['Ce que nous savons est une goutte d’eau ; ce que nous ignorons est un océan.', 'Attribué à Isaac Newton'],
  ['La simplicité est la sophistication suprême.', 'Attribué à Léonard de Vinci'],
  ['La patience est amère, mais son fruit est doux.', 'Attribué à Jean-Jacques Rousseau'],
  ['La meilleure façon de prédire l’avenir, c’est de le créer.', 'Attribué à Peter Drucker'],
  ['Le génie, c’est 1 % d’inspiration et 99 % de transpiration.', 'Attribué à Thomas Edison'],
  ['Le doute est le commencement de la sagesse.', 'Attribué à Aristote'],
  ['Les racines de l’éducation sont amères, mais ses fruits sont doux.', 'Attribué à Aristote'],
  ['Vingt fois sur le métier remettez votre ouvrage.', 'Nicolas Boileau'],
  ['Qui veut voyager loin ménage sa monture.', 'Jean Racine'],
  ['L’expérience est le nom que chacun donne à ses erreurs.', 'Oscar Wilde'],
  ['Il faut toujours viser la lune, car même en cas d’échec, on atterrit dans les étoiles.', 'Attribué à Oscar Wilde'],
  ['Choisis un travail que tu aimes, et tu n’auras pas à travailler un seul jour de ta vie.', 'Attribué à Confucius'],
];
const hash = (s) => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 11);
// Une citation différente chaque jour (on avance d'une case par jour, puis on recommence).
export function quoteOfDay() {
  const d = new Date();
  const day = Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000);
  return QUOTES[(day * 7) % QUOTES.length];
}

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
