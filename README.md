# Révi5

Application de révision niveau 5e (collège, France) : **maths, français, anglais, espagnol, SVT, histoire-géo**.

## Modules disponibles

### Français
1. **Discours direct et indirect** : cours complet (règles de transformation, concordance des temps, indicateurs de temps et de lieu) + exercices interactifs dans les deux sens (direct vers indirect, indirect vers direct).
2. **Passé simple / imparfait** : cours (quand utiliser quel temps, terminaisons, tableaux de conjugaison) + 3 séries d'exercices : choisir le bon temps, conjuguer dans un texte, entraîneur de conjugaison libre.

Les autres matières sont des pages d'accueil prêtes à recevoir leurs modules.

## Utilisation sur téléphone (réseau wifi commun)

Le site est 100% statique : aucun serveur spécial requis.

### Option A : GitHub Pages (recommandé)
Le dépôt étant privé, GitHub Pages nécessite un plan payant. Pour un accès libre en wifi :
1. Passer le dépôt en **Public** (Settings > General > Danger Zone > Change visibility).
2. Activer **Settings > Pages > Branch: main / root**.
3. Ouvrir https://locationscime-stack.github.io/CharlesEtduc/ sur le téléphone (wifi ou 4G).

### Option B : serveur local sur le wifi de la maison
Sur un ordinateur connecté au même wifi :
```bash
cd CharlesEtduc
python3 -m http.server 8080
```
Puis sur le téléphone : http://ADRESSE_IP_DE_L_ORDINATEUR:8080 (adresse IP visible avec ifconfig ou ipconfig).

### Option C : fichier seul
Ouvrir directement index.html dans le navigateur du téléphone (le fichier peut être envoyé par messagerie ou clé USB).

## Structure

- index.html : page d'accueil et navigation
- css/style.css : style mobile-first
- js/data.js : contenus (cours, exercices, conjugaisons)
- js/app.js : logique et exercices interactifs
- logo.svg : logo Révi5

## Ajouter un module

Tout le contenu est dans js/data.js : ajouter une entrée dans modules/ et lessons/ pour créer un nouveau cours-exercices.
