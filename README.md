# Révi5 — Révisions 6e, 5e, 4e, 3e et Mode Daron

Application web de révision **100 % statique** (HTML/CSS/JS vanilla, zéro dépendance), utilisable sur téléphone, déployée sur GitHub Pages :

**https://locationscime-stack.github.io/CharlesEtduc/**

## Niveaux

L'application contient cinq programmes, sélectionnables sous le logo (le sélecteur mémorise le choix) :

### Niveau 6e
Français (sujet et verbe, types de phrases), maths (nombres décimaux, fractions), anglais (to be, présent simple), SVT (le vivant, chaînes alimentaires), histoire-géo (Grèce et Rome antiques). Un module par matière (fiche + cours + QCM + champs à trous). Modules progresschool.fr : français, maths, histoire-géo, anglais, SVT, physique-chimie et EMC, soit 7 matières (fiche + 5 QCM + 5 champs à trous par module).

### Niveau 5e
Maths (triangles, unités, angles ; géométrie : droites, notations, constructions, inégalité triangulaire, calculs d’angles), français (discours direct/indirect, passé simple/imparfait), anglais (Thanksgiving), espagnol (couleurs, présent), SVT (volcans, séismes, tectonique des plaques ; phénomènes géologiques : séisme du Myanmar, échelles Richter et MSK, deux types d’éruptions, répartition mondiale). Modules progresschool.fr : français, maths, histoire-géo, anglais, SVT, physique-chimie, EMC, espagnol et technologie, soit 9 matières (fiche + 5 QCM + 5 champs à trous par module).

### Niveau 4e
Maths (théorème de Pythagore, puissances, fractions), français (propositions subordonnées, figures de style), anglais (London, comparatifs/superlatifs), espagnol (familia, ciudad), SVT (système digestif), histoire-géo (Révolution française). Modules progresschool.fr : français, maths, histoire-géo, anglais, SVT, physique-chimie, EMC, espagnol et technologie, soit 9 matières (fiche + 5 QCM + 5 champs à trous par module).

### Niveau 3e
Français (argumentation, connecteurs logiques), maths (Thalès, trigonométrie), anglais (past simple vs present perfect), SVT (génétique, immunité), histoire-géo (les deux guerres mondiales). Un module par matière (fiche + cours + QCM + champs à trous). Modules progresschool.fr : français, maths, histoire-géo, anglais, SVT, physique-chimie, EMC, espagnol et technologie, soit 9 matières (fiche + 5 QCM + 5 champs à trous par module).

### Mode Daron (masqué)
Maths financières (intérêts simples/composés, règle de 72, emprunts, TAEG, budget, TVA, inflation), histoire de l'économie (révolutions industrielles, crises de 1929 à 2008, histoire de la monnaie, RGPD et données perso), philosophie (Socrate, Platon, Aristote, stoïciens, Kant, Spinoza, Sartre). Le bouton n'apparaît que si le mode est actif.

## Codes

- **R5-6667** : code parental unique (créer/supprimer un profil, valider le temps de jeu).
- **R5-6677** : code unique pour accéder au Mode Daron (5 taps sur le logo) ; il ne sert à rien d'autre.

## Fonctionnalités

- **Profils** : plusieurs profils sur le même appareil, code d'accès par profil, code parental requis pour créer/supprimer un profil (R5-6667).
- **Points** : chaque bonne réponse rapporte 1 Révi point (le bonus du jour en vaut 2), 1 Révi point = 1 minute de jeu gagnée, plafond 120 min. Note globale sur 20 plafonnée. Progression par matière.
- **Exercice du jour** : un QCM par matin (rotation automatique), +2 points bonus une fois par jour, pool distinct par niveau.
- **Fiches-résumés** : chaque module a sa fiche (2-3 phrases) et son cours détaillé repliable.
- **Skin battle pass** : bannière SAISON 1, badges NOUVELLE QUÊTE, cartes 3D, barre de progression type XP, fond d'écran illustré pour les modes 5e/4e.
- **Niveaux d'expérience** (style Pokémon) : 1 Révi point = 1 XP, courbe cubique, 12 niveaux et 10 rangs (Œuf, Jeune, Bronze, Argent, Or, Cristal, Élite, Champion, Maître, Légende), barre d'XP sur l'accueil et écran de level-up animé. Les médailles suivent les mêmes seuils.
- **Calendrier de l'Avent** (décembre) : une fenêtre par jour (bascule 7h, heure de Paris), question du jour thématisée, +2 points bonus, compteur de quêtes réussies.
- **Questions figées** : une seule tentative par question — réussie ou ratée, elle se verrouille (réponse correcte affichée en vert, explication révélée) ; les points ne sont pas récupérables en réessayant. S'applique aux QCM, champs à trous, traductions et à la question du jour.
- **Variantes acceptées** : champs à trous tolérants (« 0.01 » = « 0,01 », « esta » = « está », articles anglais optionnels : « turkey » accepté pour « a turkey »).
- **Auto-refresh** : à chaque ouverture, l'app vérifie en arrière-plan si une nouvelle version est déployée et se recharge automatiquement (un contrôle par session, garde-fou anti-boucle).
- **Confidentialité (RGPD)** : page « Confidentialité » (lien discret en pied de page), aucune donnée collectée (tout en localStorage de l'appareil), bouton « Tout effacer », code parental haché (empreinte, jamais en clair).
- **Barre de navigation basse** : Profil — Révi Créatif 📸 — Certificat 🎓 — Accueil ; sélecteur de niveaux (6e/5e/4e/3e) sous le logo.
- **Utiliser mon temps** : depuis le Certificat d'Études, conversion des Révi points en minutes de jeu — première utilisation : 20 min, ensuite par tranches de 10 min ; chaque validation demande le code parent (R5-6667). Les Révi points restent acquis pour le niveau, seules les minutes utilisées disparaissent.
- **Certificat d'Études** : diplôme de l'Académie Révi5 affichant le nom du profil, la date, les Révi points, le rang et niveau atteints, le temps de jeu gagné et le nombre d'Easter Eggs trouvés.
- **Révi Créatif (📸)** : photographie une page de cours, l'API vision Mistral génère une fiche de révision + 5 QCM + 5 champs à trous dans la matière « Mes Révis » ; si l'IA renvoie le cours sans exercices, une seconde passe les génère automatiquement à partir de la fiche. Clé API saisie une fois par un parent (vérifiée en direct), stockée uniquement sur l'appareil ; visible uniquement avec un profil connecté ; révis cloisonnées par profil ; suppression d'un profil purge ses données (RGPD).
- **Easter Egg** : question bonus maths en plein écran (même style que le passage de niveau), points comptés double (+2 Révi points). Déclenchement aléatoire après 60 questions validées, puis de plus en plus rare (50 % à 60 actions, plancher 2 %). Pool limité à 2 questions, une seule tentative chacune.
- **Easter Egg** (mise à jour) : question bonus maths surprise, une seule tentative par question puis elle disparaît ; bandeau 🐣 masqué une fois toutes les questions jouées. (La série spéciale française 7h00–19h30 a été supprimée en v3.18.) Signalé sur l’accueil par un badge 🐣 au style Saison 2 (dégradé magenta/violet, texte jaune, liseré vert, halo animé) avec un lien d’accès direct (chaque question ne rapporte des points qu’une fois). À partir de 7h00, un badge 🎁 au même style signale la fenêtre du calendrier de l’Avent avec un lien d’accès.
- **Suivi par module** : chaque module affiche une pastille « x/y » sur la page matière — grise (rien fait), violette (entamé), verte « tout est fait ! » (complet).
- **Réponses tolérantes** : la normalisation ignore les différences d'article (le/la/l'/un...), la casse, la ponctuation et les accents ; « clés » = « clefs », « cm » = « centimètres ».
- **Tâches planifiées** : pool quotidien vérifié chaque matin à 7h (Europe/Paris) ; 2-4 exercices ajoutés chaque lundi à 7h.

## Utilisation

### En ligne
Ouvrir https://locationscime-stack.github.io/CharlesEtduc/ sur un téléphone ou un ordinateur.

### En local (wifi)
Mini serveur Node **sans aucune dépendance** :

```bash
npm install
npm start
```

Le serveur affiche dans le terminal toutes les adresses accessibles :
- local : http://localhost:8080
- wifi : http://IP_DE_L_ORDINATEUR:8080

Sur le téléphone connecté au même réseau wifi, ouvrir l'adresse wifi affichée.

## Structure

- `server.js` + `package.json` : serveur statique Node (npm start)
- `index.html` : page d'accueil et navigation (sélecteur 5e/4e/Daron)
- `css/style.css` : style mobile-first + skin battle pass + fond d'écran
- `js/data.js` : contenus niveau 5e
- `js/data4.js` : contenus niveau 4e
- `js/data6.js` : contenus niveau 6e
- `js/data3.js` : contenus niveau 3e
- `js/data_cm2.js` : contenus niveau CM2
- `js/data_daron.js` : contenus Mode Daron
- `js/app.js` : logique, profils, points, exercices
- `js/backgrounds.js` : fonds d'écran aléatoires (change à chaque chargement)
- `logo.svg` : logo éclair · `logo-robot.svg` : logo robot (barre supérieure et favicon)

## Historique des versions

### v1.0 — Fondations (5e)
- Application 5e : français (discours direct/indirect, passé simple/imparfait), modules maths/anglais/espagnol/SVT.
- Profils multiples avec code parental, points, note globale, serveur Node sans dépendance, déploiement GitHub Pages.

### v1.1 — Contenu 5e enrichi
- Modules triangles, unités, angles, couleurs, présent, Thanksgiving, volcans.
- Entraîneur de conjugaison libre, système de fiches-résumés.

### v1.2 — Gamification
- Exercice du jour avec bonus +2 (pool de 10 QCM, rotation quotidienne).
- Code parental actualisé (R5-6667).
- Tâches planifiées : vérification quotidienne 7h, enrichissement hebdomadaire (lundi 7h).

### v1.3 — Fiches simplifiées
- Fiches-résumés raccourcies (2-3 phrases par leçon), cours détaillé toujours accessible.

### v1.4 — Codes compatibles
- L'ancien code parental R5-8742 accepté à côté de R5-6667 (code retiré depuis, voir v3.11).

### v1.5 — Identité visuelle
- Illustration robot intégrée comme logo circulaire (barre supérieure + favicon).

### v2.0 — Niveau 4e
- Programme complet 4e : 10 modules toutes matières, y compris histoire-géo (Révolution française). Modules progresschool.fr : français, maths, histoire-géo, anglais, SVT, physique-chimie, EMC, espagnol et technologie, soit 9 matières (fiche + 5 QCM + 5 champs à trous par module).
- Sélecteur de niveau 5e/4e mémorisé, exercice du jour et bonus distincts par niveau.

### v2.1 — Mode Daron
- Troisième programme : maths financières, histoire de l'économie, philosophie (8 modules).
- Bouton Daron masqué par défaut, visible uniquement quand le mode est actif.

### v3.0 — Skin SAISON 1
- Refonte visuelle inspirée des menus de jeu : bannière SAISON 1, badge NOUVELLE QUÊTE, cartes à relief, boutons 3D, onglets pills, barre de progression XP.
- Fond d'écran illustré pour les modes 5e et 4e (voile clair, cartes translucides), mode Daron inchangé.

### v3.1 — Champs à trous et questions figées
- Réparation des 3 items sans marqueur `{...}` (familia, ciudad, antiquité), champs pleine largeur, variantes de réponse acceptées.
- Verrouillage des questions dès la première réponse (réussite ou erreur), points non récupérables.

### v3.2 — Niveaux d'expérience et RGPD
- Système XP style Pokémon : courbe cubique, 12 niveaux, 10 rangs, barre d'XP, écran de level-up ; médailles alignées sur les seuils XP.
- Module RGPD (Mode Daron) : fiche, 6 QCM, 5 champs à trous.
- Page Confidentialité, réinitialisation des données, PIN haché, auto-refresh sur déploiement, bouton Accueil.

### v3.3 — Easter Egg et barre de navigation basse
- Barre de navigation fixe en bas d'écran : Profil — 5e/4e — Accueil.
- Exercice 3 « Direct ou indirect ? » (variantes de réponse acceptées), clés/clefs équivalents, questions figées sur tous les types d'exercices.
- Easter Egg : question bonus maths doublement payée, aléatoire après 60 actions puis de plus en plus rare.

### v3.4 — Corrections Volcans et suivi par module
- « le foyer » et « cm » acceptés (articles ignorés, variantes d'unité ajoutées).
- Pastille de progression x/y sur chaque module des pages matières.

### v3.5 — Niveaux 6e et 3e, Certificat d'Études
- Deux nouveaux niveaux complets (5 matières chacun), sélecteur remonté sous le logo.
- Certificat d'Études de l'Académie Révi5 : points, rang, temps de jeu, Easter Eggs, nom du profil.
- Barre basse compacte (Profil — Certificat — Accueil), photo du diplôme retirée.

### v3.6 — Révi Créatif et cloisonnement par profil
- Révi Créatif : photo du cours → fiche + exercices générés par l'API vision, matière « Mes Révis » (intègre points, XP, questions figées, suivi).
- « Mes Révis », actions et photos indexées par profil ; suppression d'un profil purge toutes ses données.
- Section « Changer de profil » retirée (bascule non authentifiée, faille entre profils).
- Logo descendu sous la barre de statut, barre de niveaux compacte.

### v3.7 — Révi Créatif : exercices corrigés
- Correction du bug « seul le cours s'affiche » : les exercices générés par l'IA sont convertis au format interne (champs `s`/`q`, réponses en tableau, index numériques, accolades vides `{}` acceptées) à la création ET au chargement — QCM et champs à trous s'affichent, se valident et rapportent des points, y compris pour les modules déjà créés avant le correctif.
- Items invalides filtrés, modèle vision `mistral-medium-latest` vérifié par test réel, clé API validée en direct à l'enregistrement, accès limité aux profils connectés.

### v3.20 — Bouton invité plus visible
- Sur l’écran de création de profil, « Continuer sans profil (mode invité) » devient un bouton au même format que « créer le profil », placé au-dessus de la section Créer un profil (l’ancien lien discret en bas est supprimé).

### v3.19 — Easter Egg : pool réduit à 2 questions
- Le pool de questions bonus maths passe de 10 à 2 ; l’Easter Egg se termine donc après 2 questions jouées par profil.

### v3.18 — Suppression de l’Easter Egg français (7h00–19h30)
- La série spéciale de 5 questions de français et sa plage horaire 7h00–19h30 sont supprimées : l’Easter Egg redevient uniquement la question bonus maths classique (une seule tentative par question, bandeau masqué une fois tout joué).

### v3.17 — Bandeaux et questions jouées disparaissent
- Le bandeau Avent ne s’affiche plus une fois la fenêtre du jour jouée ; le bandeau Easter Egg disparaît une fois toutes les questions jouées.
- Après une réponse (fenêtre Avent ou Easter Egg), la page se rafraîchit automatiquement : bandeaux et questions déjà traitées ne restent pas à l’écran.

### v3.16 — Bandeau 🐣 masqué quand tout est joué
- Le bandeau Easter Egg de l’accueil disparaît dès que toutes les questions (françaises et maths) ont été jouées.
- Hors plage 7h00–19h30 avec des questions françaises restantes, le bandeau reste affiché et le lien rappelle l’horaire.

### v3.15 — Easter Egg : une seule tentative par question
- Chaque question d’Easter Egg (maths et français) ne peut être répondue qu’une seule fois, réussie ou ratée ; elle disparaît ensuite définitivement (suivi par profil).
- Le lien d’accès direct affiche un message quand toutes les questions ont été jouées.

### v3.14 — Bannières accueil au style Saison 2
- Le badge 🐣 Easter Egg et le badge 🎁 Calendrier de l’Avent (visible à partir de 7h00) reprennent la mise en forme de l’annonce Saison 2 : fond dégradé magenta/violet, texte jaune fluo, encadrement vert, halo animé.
- Le lien Avent amène à la fenêtre du jour (message « reviens demain à 7h » si déjà jouée).

### v3.13 — Badge 🐣 sur l’accueil
- L’Easter Egg est signalé sur la page d’accueil par un petit logo 🐣 avec un lien pour y accéder directement (série française dans la plage 7h00–19h30, question bonus sinon).

### v3.12 — Easter Egg spécial français
- Nouvel Easter Egg : 5 questions très difficiles en QCM sur l’imparfait, le passé simple et le discours direct/indirect (concordance des temps, passé antérieur, subjonctif conservé).
- Disponible uniquement de 7h00 à 19h30 ; +2 Révi points par bonne réponse ; chaque question ne rapporte des points qu’une fois.
- Hors plage horaire : Easter Egg maths classique.

### v3.11 — Simplification des codes
- Seuls deux codes restent valables : R5-6667 (code parental : créer un profil, utiliser le temps de jeu) et R5-6677 (Mode Daron). R5-7811 et R5-8742 supprimés.

### v3.8 — Utiliser mon temps et clarification des codes
- Bouton « Utiliser mon temps » sur le Certificat d'Études : première validation de 20 minutes, puis tranches de 10 minutes, code parent demandé à chaque validation (R5-6667).
- Rôle de chaque code clarifié : R5-6667 (code parental unique : profils et temps de jeu), R5-6677 (accès au Mode Daron uniquement, via 5 taps sur le logo).
- Les Révi points restent pour le niveau ; seules les minutes de jeu consommées disparaissent.

### v3.9 — Module 5e « Phénomènes géologiques »
- Nouveau module SVT 5e construit à partir du cours « Des phénomènes géologiques témoins de l’activité de la Terre » : séisme du Myanmar (28 mars 2025), échelles de Richter et MSK (isoséistes), éruptions effusive (Piton de la Fournaise) et explosive (Lewotobi Laki-Laki), répartition mondiale des séismes et des volcans.
- 30 QCM + fiche + cours détaillé.

### v3.11 — Fonds Avengers/licorne temporaires, bandeau « Aveng*rs révisions », Saison 1 au 31/12
- Fonds d'écran : avengers 1-3 + licorne (`js/avbg1-3.js`, `js/avlic.js`, `js/av-bg.js`) ajoutés en permanence à la rotation des fonds d'origine (aucune date limite).
- Bandeau du menu principal : « Aveng*rs révisions » avec compte à rebours, affiché une seule fois (dédoublonné à chaque navigation).
- Saison 1 annoncée pour le 31 décembre 2026 (compte à rebours et alerte du menu recalés sur `S2_RELEASE = 2026-12-31T00:00:00`).

### v3.10 — Module 5e « Géométrie : droites, angles, triangles »
- Nouveau module maths 5e construit à partir du cours complet de géométrie : notations (droite (AB), segment [AB], demi-droite [Ax)), positions de deux droites (sécantes, perpendiculaires, parallèles), constructions à la règle, l’équerre et le compas, mesure et tracé d’angles au rapporteur, types d’angles, inégalité triangulaire, constructions de triangles, triangles particuliers et calculs d’angles.
- 28 QCM + 18 exercices de calcul avec rédaction (angles manquants, inégalité triangulaire, problèmes de synthèse) + fiche + cours détaillé.

## Ajouter un module

Tout le contenu est dans `js/data.js` (5e), `js/data4.js` (4e) et `js/data_daron.js` (Daron) : ajouter une entrée dans `modules`, `fiches`, `lessons` et `generic` (ou `exos`) du niveau concerné.
