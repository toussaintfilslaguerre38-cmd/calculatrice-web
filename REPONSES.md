# Réponses aux questions de réflexion

## Sur la logique technique

**1. Gestion des erreurs : racine carrée d'un nombre négatif**
`Math.sqrt(-4)` renvoie `NaN` (« Not a Number ») sans lever d'erreur. Sans protection, l'écran afficherait « NaN », incompréhensible pour l'utilisateur. Dans mon code, `squareRoot()` teste `value < 0` avant le calcul et affiche sous l'écran : « La racine carrée d'un nombre négatif n'existe pas dans les réels. » Pour aller plus loin, on pourrait proposer le résultat en nombres complexes (√-4 = 2i), colorer le message en rouge accompagné d'une icône (pour ne pas dépendre de la couleur seule), ou afficher la valeur absolue de la racine en option.

**2. Sécurité : pourquoi `eval()` est dangereux**
`eval()` exécute n'importe quelle chaîne comme du code JavaScript, avec les mêmes droits que la page. Si un attaquant parvient à injecter du texte dans l'entrée (champ modifiable, paramètre d'URL, donnée venant d'un serveur), il peut exécuter son propre code : voler des cookies ou jetons de session, modifier la page, envoyer des données à un serveur tiers (faille XSS). De plus, `eval()` empêche le navigateur d'optimiser le code et rend le débogage difficile. Solutions : écrire un petit analyseur d'expressions (parser), utiliser une bibliothèque de calcul (ex. math.js), ou, comme dans ce projet, au minimum valider l'entrée par une liste blanche de caractères (`0-9 + - * / ( ) .`) avant d'évaluer.

**3. DOM : récupérer `display` une seule fois**
Chercher un élément dans le DOM (`getElementById`) coûte du temps à chaque appel. Le faire une fois en haut du fichier et réutiliser la variable : (a) améliore la performance, (b) évite de répéter le code, (c) centralise l'identifiant : si l'id change, une seule ligne est à modifier, (d) rend le code plus lisible. Avec `const`, on garantit aussi qu'on ne réassigne pas la variable par erreur.

## Sur le déploiement

**4. Versionnage**
Chaque `commit` est une photo complète du projet à un instant donné. GitHub conserve tout l'historique : on peut consulter la liste des commits, comparer deux versions (diff), puis revenir à la version d'hier avec `git revert <commit>` (crée un nouveau commit qui annule l'erreur, sans perdre l'historique) ou `git checkout <commit> -- style.css` pour restaurer un seul fichier. Sur GitHub, on peut aussi ouvrir l'ancien commit et copier le fichier. Condition : avoir fait des commits réguliers, avec des messages clairs.

**5. CI/CD (Netlify lié à GitHub)**
À chaque `git push`, Netlify récupère automatiquement le nouveau code et redéploie le site : plus de téléversement manuel, donc moins d'oublis et d'erreurs (fichier manquant, mauvaise version). Autres avantages : l'historique des déploiements permet un retour arrière en un clic, chaque branche ou Pull Request peut avoir une URL de prévisualisation, et la livraison reste cohérente avec le dépôt (une seule source de vérité). Cela fait gagner du temps et facilite le travail en équipe.

**6. Où héberge-t-on les sites dynamiques ?**
Un site statique (HTML/CSS/JS, comme cette calculatrice) peut être servi tel quel par Netlify, GitHub Pages ou Vercel. Un site dynamique, dont les pages dépendent d'un serveur (PHP, Node.js, Python/Django, base de données), a besoin d'un hébergement capable d'exécuter du code côté serveur : hébergement mutualisé (PHP + MySQL), VPS (DigitalOcean, OVH), plateformes cloud (AWS, Google Cloud, Azure) ou PaaS (Render, Railway, Heroku, Vercel/Netlify Functions pour du serverless).

## Sur l'ergonomie (UX)

**7. Accessibilité : contraste**
Oui. Le seuil WCAG AA est de 4,5:1 pour le texte normal. Rapports mesurés :
| Élément | Contraste |
|---|---|
| Résultat vert sur écran noir | 15,3:1 |
| Chiffres (blanc sur indigo) | 13,8:1 |
| Opérateurs (noir sur cyan) | 14,5:1 |
| Fonctions C/Del/RC | 9,4:1 |
| Message d'erreur | 9,5:1 |
| Bouton égal (noir sur magenta) | 6,7:1 |

Tous dépassent le seuil AA, et la plupart atteignent le niveau AAA (7:1). Limite honnête : un thème néon sombre peut gêner certaines personnes sensibles à la lumière ou atteintes d'astigmatisme ; un mode clair serait un bon complément. Le contour de focus visible et les `aria-label` aident aussi la navigation au clavier et les lecteurs d'écran.
