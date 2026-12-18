# Shopping Cart System

Projet pédagogique JavaScript : transformer progressivement un panier d'achat volontairement mal conçu en une application modulaire, testable et maintenable.

## Objectifs pédagogiques

- Identifier les *Code Smells* : duplication, fonctions trop longues, variables mal nommées, couplage fort et code mort.
- Appliquer le refactoring par petites étapes.
- Comprendre le Module Pattern.
- Intégrer trois Design Patterns :
  - **Strategy** : choisir une stratégie de remise.
  - **Observer** : notifier les abonnés lorsqu'un prix diminue.
  - **Builder** : construire des produits avec plusieurs propriétés.
- Vérifier le comportement avec des tests automatisés.

## Prérequis

- Node.js 20 ou supérieur.
- Un terminal (PowerShell, Windows Terminal, macOS Terminal ou Linux).

Aucune dépendance externe n'est nécessaire.

## Installation et exécution

Dans le dossier du projet :

```bash
npm test
npm start
```

Pour observer les premières étapes indépendamment :

```bash
npm run demo:v1
npm run demo:v2
npm run demo:v3
```

## Parcours pédagogique

| Étape | Fichier | Ce qu'il faut observer |
|---|---|---|
| V1 | `src/iterations/v1-procedural.js` | Code volontairement désorganisé et mauvaises pratiques |
| V2 | `src/iterations/v2-module.js` | Encapsulation avec le Module Pattern |
| V3 | `src/iterations/v3-clean-code.js` | Nommage, petites fonctions et responsabilités séparées |
| V4 | `src/patterns/discount-strategies.js` | Strategy pour calculer les remises |
| V5 | `src/patterns/price-observer.js` | Observer pour les changements de prix |
| V6 | `src/patterns/product-builder.js` | Builder pour créer des produits |
| V7 | `src/index.js` | Assemblage de la solution finale |

## Structure du projet

```text
shopping-cart-system/
├── README.md
├── RAPPORT_FINAL.md
├── HISTORIQUE_ITERATIONS.md
├── package.json
├── src/
│   ├── index.js
│   ├── iterations/
│   │   ├── v1-procedural.js
│   │   ├── v2-module.js
│   │   └── v3-clean-code.js
│   ├── models/
│   │   └── product.js
│   ├── patterns/
│   │   ├── discount-strategies.js
│   │   ├── price-observer.js
│   │   └── product-builder.js
│   └── services/
│       └── shopping-cart.js
└── test/
    ├── discount-strategies.test.js
    ├── product-builder.test.js
    ├── price-observer.test.js
    └── shopping-cart.test.js
```

## Scénario fonctionnel

La démonstration finale :
1. construit deux produits avec le Builder ;
2. ajoute ces produits au panier ;
3. applique une stratégie de remise ;
4. calcule le total ;
5. simule une baisse de prix ;
6. notifie automatiquement les abonnés.

## Conseils pour le travail

Ne sautez pas directement à la version finale. Exécutez chaque version, lisez les commentaires, repérez les problèmes, puis comparez-la à l'étape suivante. Après chaque modification, lancez `npm test`.

Les fichiers V1 à V3 sont des étapes pédagogiques. Les versions V4 à V7 constituent la conception finale modulaire.
