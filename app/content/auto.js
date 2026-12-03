// Parcours « Mécanique automobile » — cursus complet, illustré, avec exercices et outil Fiches moteurs.
// Structure inspirée des formations de mécanicien polyvalent : organes → systèmes → diagnostic → expertise.
import { MODULES_1 } from './auto-cours1.js';
import { MODULES_2 } from './auto-cours2.js';

export default {
  id: 'auto',
  title: 'Mécanique automobile',
  emoji: '🔧',
  theme: 'auto',
  tagline: 'Le cursus complet, illustré : du piston au diagnostic, puis l’expertise des moteurs VW, Audi, Seat, Skoda, BMW et Mini pour savoir quelle voiture acheter.',
  updated: '20 modules · schémas animés · outil Fiches moteurs · infos 2025',
  tool: [{ href: '#/outil/moteurs', label: '🔎 Ouvrir les fiches moteurs' }, { href: '#/atelier', label: '🛠️ L’atelier : monte ton moteur' }, { href: '#/sons', label: '🔊 Le labo des sons moteur' }],
  finalExam: { count: 25 },
  parts: [
    { id: 'p1', title: 'Partie 1 · Le moteur, organe par organe', modules: ['v1', 'v2', 'v3', 'v4', 'v5', 'v6', 'v7', 'v8'], bilan: { id: 'bilan1', title: 'Bilan 1 · Le moteur', count: 16 } },
    { id: 'p2', title: 'Partie 2 · Transmission et liaison au sol', modules: ['v9', 'v10', 'v11', 'v12'], bilan: { id: 'bilan2', title: 'Bilan 2 · Transmission et liaison au sol', count: 12 } },
    { id: 'p3', title: 'Partie 3 · Électricité et identification', modules: ['v13', 'v14'], bilan: { id: 'bilan3', title: 'Bilan 3 · Diagnostic et identification', count: 10 } },
    { id: 'p4', title: 'Partie 4 · L’expertise des moteurs', modules: ['v15', 'v16', 'v17', 'v18', 'v19'], bilan: { id: 'bilan4', title: 'Bilan 4 · Quel moteur choisir ?', count: 15 } },
    { id: 'p5', title: 'Partie 5 · Acheter comme un pro', modules: ['v20'], bilan: { id: 'bilan5', title: 'Bilan 5 · L’expertise d’achat', count: 8 } },
  ],
  modules: [...MODULES_1, ...MODULES_2],
};
