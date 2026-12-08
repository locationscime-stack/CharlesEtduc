# Révi5

Application de révision niveau 5e (collège, France) : **maths, français, anglais, espagnol, SVT, histoire-géo**.

## Modules disponibles

### Français
1. **Discours direct et indirect** : cours complet (règles de transformation, concordance des temps, indicateurs de temps et de lieu) + exercices interactifs dans les deux sens (direct vers indirect, indirect vers direct).
2. **Passé simple / imparfait** : cours (quand utiliser quel temps, terminaisons, tableaux de conjugaison) + 3 séries d'exercices : choisir le bon temps, conjuguer dans un texte, entraîneur de conjugaison libre.

Les autres matières sont des pages d'accueil prêtes à recevoir leurs modules.

## Utilisation avec npm (serveur local)

Le dépôt inclut un mini serveur Node **sans aucune dépendance** (aucun package à installer, mais la commande npm install reste valable pour initialiser).

\`\`\`bash
npm install
npm start
\`\`\`

Le serveur affiche dans le terminal toutes les adresses accessibles :
- local : http://localhost:8080
- wifi : http://IP_DE_L_ORDINATEUR:8080

Sur le téléphone connecté au **même réseau wifi**, ouvrir l'adresse wifi affichée. C'est tout.

Autres options : ouvrir directement index.html dans un navigateur, ou passer le dépôt public et activer GitHub Pages.

## Structure

- server.js + package.json : serveur statique Node (npm install puis npm start)
- index.html : page d'accueil et navigation
- css/style.css : style mobile-first
- js/data.js : contenus (cours, exercices, conjugaisons)
- js/app.js : logique et exercices interactifs
- logo.svg : logo Révi5

## Ajouter un module

Tout le contenu est dans js/data.js : ajouter une entrée dans modules/ et lessons/ pour créer un nouveau cours-exercices.
