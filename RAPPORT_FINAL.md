# Rapport final — Shopping Cart System

## 1. Présentation

L'objectif de ce projet est de faire évoluer un système de panier d'achat écrit en JavaScript. Le travail ne consiste pas uniquement à ajouter des fonctionnalités : il consiste surtout à améliorer progressivement la conception du code.

## 2. Problèmes identifiés dans la version initiale

La première version présente plusieurs *Code Smells* :

- **Variables globales :** l'état du panier peut être modifié depuis n'importe quelle partie du programme.
- **Nommage imprécis :** certains noms ne décrivent pas clairement leur rôle.
- **Fonction trop longue :** une même fonction réalise plusieurs opérations.
- **Responsabilités mélangées :** gestion des articles, calcul du prix et affichage sont regroupés.
- **Couplage fort :** le calcul de remise est directement lié au panier.
- **Validation insuffisante :** les quantités et les prix ne sont pas contrôlés correctement.

## 3. Refactorings effectués

- Encapsulation de l'état avec le Module Pattern.
- Renommage des variables et fonctions.
- Extraction des calculs dans des fonctions spécialisées.
- Séparation des responsabilités entre modèle, service et stratégies.
- Validation des données à l'entrée.
- Suppression des éléments inutilisés dans la conception finale.

## 4. Design Patterns intégrés

### Strategy

Le panier délègue le calcul de remise à une stratégie. Il est possible de remplacer la politique de remise sans réécrire le panier.

### Observer

Le suivi du prix publie un événement lorsqu'un produit devient moins cher. Les abonnés reçoivent une notification sans que le système de prix ait besoin de connaître leur implémentation.

### Builder

Le Builder permet de construire un produit étape par étape. Il vérifie les propriétés obligatoires avant de retourner le produit.

## 5. Principes de Clean Code

- Noms explicites.
- Fonctions courtes avec une responsabilité claire.
- Validation des entrées.
- Encapsulation des données.
- Faible couplage entre les composants.
- Réutilisation des comportements.
- Tests automatisés.

## 6. Vérification

La suite de tests utilise le module natif `node:test`. Elle vérifie notamment :
- les calculs de remise ;
- la construction et la validation des produits ;
- l'abonnement et la notification des observateurs ;
- l'ajout au panier et le calcul du total.

Commande :

```bash
npm test
```

## 7. Conclusion

Le projet montre qu'un code fonctionnel n'est pas nécessairement un code facile à maintenir. Le refactoring améliore progressivement sa structure sans changer inutilement le comportement attendu. Les Design Patterns apportent des solutions réutilisables à des problèmes précis : variation des remises, notification des changements et construction d'objets complexes.
