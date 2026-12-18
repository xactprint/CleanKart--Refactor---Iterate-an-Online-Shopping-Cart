# Historique des itérations

Ce document décrit l'évolution pédagogique du système. Il peut aussi servir de journal de commits Git.

## V1 — Programmation procédurale (état initial)

- Un tableau global contient les articles du panier.
- Une fonction mélange ajout, calcul et affichage.
- Les noms sont peu explicites.
- La validation est absente.
- Le calcul de remise est directement intégré à la logique du panier.

**Code smells :** variables globales, fonction trop longue, responsabilités multiples, couplage fort, validation absente.

## V2 — Module Pattern

- Les données du panier deviennent privées.
- Les opérations sont exposées par une API publique.
- L'état interne n'est plus directement modifiable depuis l'extérieur.

**Bénéfice :** encapsulation et réduction du couplage.

## V3 — Clean Code et refactoring

- Les noms deviennent explicites.
- Les fonctions ont une responsabilité précise.
- Les calculs sont isolés.
- Les entrées sont validées.
- Le code mort est supprimé.

**Bénéfice :** lisibilité, testabilité et facilité de maintenance.

## V4 — Strategy

- Le calcul de remise est délégué à un objet stratégie.
- Plusieurs politiques peuvent être utilisées sans modifier le panier.
- Une stratégie sans remise, une remise en pourcentage et une remise fixe sont fournies.

**Bénéfice :** le comportement varie sans multiplier les conditions dans le panier.

## V5 — Observer

- Un sujet publie les changements de prix.
- Des observateurs peuvent s'abonner et se désabonner.
- Une notification est envoyée lorsqu'un prix diminue.

**Bénéfice :** le suivi des prix est indépendant du code qui reçoit les notifications.

## V6 — Builder

- La construction d'un produit complexe est progressive.
- Les champs obligatoires sont vérifiés au moment de la construction.
- Les valeurs facultatives sont définies avec des méthodes dédiées.

**Bénéfice :** création d'objets plus lisible et moins fragile.

## V7 — Intégration et tests

- Le panier utilise les stratégies de remise.
- Les produits sont construits avec le Builder.
- Le suivi des prix utilise Observer.
- Les tests automatisés vérifient les principaux comportements.
