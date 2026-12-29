# Mini-boutique (React + TypeScript)

La mini-boutique de l'atelier 1, refaite avec React : catalogue, recherche, filtre par catégorie et panier.

## Lancer le projet

    npm install
    npm run dev

## Comparaison avec l'atelier 1

### 1. Combien de fois écrivais-je `afficherPanier()` ou `afficherCatalogue()` ?

Dans l'atelier 1, j'écrivais ces appels **[N] fois** : après chaque ajout au panier, chaque retrait, chaque changement de recherche ou de catégorie, et au démarrage. Il suffisait d'en oublier un seul pour que l'écran ne corresponde plus aux données.

Dans l'atelier 2, je les écris **0 fois**. Je modifie seulement l'état avec `setPanier`, `setRecherche` ou `setCategorie`, et React réaffiche tout seul ce qui a changé.

### 2. Quels fichiers sont identiques dans les deux ateliers ? Pourquoi ?

`types.ts`, `catalogue.ts`, `outils.ts` et `panier.ts`. Ils ne contiennent que des données et des calculs en TypeScript pur, sans `document` ni `createElement`. Seul l'affichage change : le DOM est remplacé par des composants React. La logique, elle, reste la même.

### 3. Un avantage et une difficulté de React

**Avantage :** je décris ce que l'écran doit montrer, et je n'ai plus à penser à le réafficher. L'écran est toujours cohérent avec les données (le total, le compteur et les produits affichés sont calculés, pas stockés).

**Difficulté :** comprendre où placer l'état et comment faire remonter les actions. L'état du panier est dans `App`, et le bouton est deux niveaux plus bas, donc il faut faire passer des fonctions en props (`onAjouter`, `onRetirer`). Il faut aussi toujours donner une nouvelle valeur à l'état au lieu de modifier l'ancienne.
