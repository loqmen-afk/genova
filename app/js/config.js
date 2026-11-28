// Réglages généraux de l'application.
// Pour renommer l'application : changer APP_NAME ici, puis "name"/"short_name" dans
// manifest.webmanifest et les balises <title> / apple-mobile-web-app-title de index.html.
export const APP_NAME = 'Genova';

// Objectif quotidien conseillé (en minutes). Ce n'est qu'un repère : rien n'est bloqué au-delà.
export const DAILY_GOAL_MIN = 15;

// Points d'expérience
export const XP = {
  lesson: 10,       // leçon terminée
  correct: 2,       // bonne réponse en quiz
  perfect: 5,       // bonus quiz sans faute
  review: 1,        // bonne réponse en révision
};

// Répétition espacée : délai (en jours) avant de revoir une question selon sa "boîte".
// Une question ratée revient le jour même ; après la dernière boîte, elle est considérée acquise.
export const REVIEW_DELAYS = [0, 1, 3, 7, 14];

// Seuil (en %) pour considérer un quiz réussi.
export const PASS_PCT = 70;
