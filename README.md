# Genova — application d'apprentissage et agenda

Application web installable (PWA) : fonctionne sur iPhone et sur PC, même hors connexion.

## Contenu de la version 1
- **Parcours Politique belge** : 13 modules + 1 bonus « Belgique et France », 42 leçons courtes,
  112 questions de quiz, 3 bilans (10 questions au hasard) et un examen final (20 questions au hasard).
- **Parcours Mécanique automobile** : 11 modules, 33 leçons, 88 questions (moteur, distribution, turbo,
  boîtes, entretien, moteurs VW / BMW / Audi à choisir ou éviter, hybride et électrique).
- **Parcours Mécanique moto** : 7 modules, 21 leçons, 56 questions (architectures, transmission,
  marques japonaises, européennes et américaines, achat d'occasion, nouveautés).
- **Parcours Géopolitique & carte du monde** : 11 modules, 38 leçons, 240 questions (les 194 pays et
  leurs capitales par continent, ONU/OTAN/BRICS, grandes puissances, conflits, ressources).
- **Parcours Économie** : 11 modules, 33 leçons, 88 questions (PIB, monnaie et BCE, inflation et indexation,
  budget et dette, chômage, sécurité sociale, commerce, placements, crises, économie belge).
- **Parcours Informatique : les bases**, **Réseaux et Internet** et **Cybersécurité** (long parcours de 17 modules
  pour débutant : arnaques, mots de passe, 2FA, appareils, sauvegardes, vie privée, Wi-Fi, que faire si piraté).
- **Parcours L'art du débat et du bon comportement** (Coran, Sunna, tafsir résumés, liens vidéo).
- **Encadrés « Et en France ? »** aux couleurs françaises, toujours séparés du contenu belge.
- **Révisions** : les questions ratées reviennent (le jour même, puis 1, 3, 7, 14 jours plus tard).
- **Agenda** : vues jour / semaine / mois, événements récurrents, rappels, export `.ics` vers le calendrier de l'iPhone.
- **Motivation** : XP, série de jours, badges, objectif quotidien de 15 min (sans limite).
- **Thèmes sombres** : un par sujet (Belgique noir-jaune-rouge, auto, géopolitique, économie, agenda).

## Lancer en local (PC)
```powershell
python -m http.server 5173 --directory app
```
Puis ouvrir http://localhost:5173

## Mettre en ligne (pour l'utiliser sur iPhone)
Le dossier `app/` est un site statique : il suffit de le déposer sur un hébergeur gratuit
(Netlify Drop, Vercel, GitHub Pages ou Cloudflare Pages). L'hébergement doit être en HTTPS.

Sur iPhone : Safari → bouton Partager → « Sur l'écran d'accueil ».

## Structure
- `app/content/` : le contenu des parcours (un fichier par sujet, voir le format en tête de `belgique.js`)
- `app/js/` : le code (navigation, leçons/quiz, agenda, notifications, stockage)
- `app/css/styles.css` : le style et les thèmes
- `tools/check-content.mjs` : vérifie le contenu (`node tools/check-content.mjs`)
- `tools/make-icons.mjs` : régénère les icônes

## Prochaines étapes prévues
1. Synchronisation téléphone ⇄ PC et vrais rappels « application fermée » (Supabase + notifications push).
2. Carte du monde interactive (cliquer sur les pays).
