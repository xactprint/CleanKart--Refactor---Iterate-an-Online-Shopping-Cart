// V7 — Démonstration de la solution finale.
// Les trois Design Patterns collaborent dans un scénario concret.

import { ProductBuilder } from "./patterns/product-builder.js";
import {
    PercentageDiscountStrategy,
    FixedDiscountStrategy
} from "./patterns/discount-strategies.js";
import {
    ProductPriceMonitor,
    CustomerPriceAlert
} from "./patterns/price-observer.js";
import { ShoppingCart } from "./services/shopping-cart.js";

// 1. Construire les produits avec le Builder.
const keyboard = new ProductBuilder("P001", "Clavier mécanique", 8500)
    .setDescription("Clavier mécanique rétroéclairé")
    .setCategory("Informatique")
    .setStock(10)
    .build();

const mouse = new ProductBuilder("P002", "Souris sans fil", 3200)
    .setDescription("Souris sans fil ergonomique")
    .setCategory("Informatique")
    .setStock(20)
    .build();

// 2. Créer un panier avec une stratégie de remise de 10 %.
const cart = new ShoppingCart(new PercentageDiscountStrategy(10));

// 3. Ajouter les produits.
cart.addProduct(keyboard, 1);
cart.addProduct(mouse, 2);

// 4. Afficher le récapitulatif.
console.log("\n========== PANIER ==========");
console.log("Articles :", cart.getItems());
console.log("Sous-total :", cart.calculateSubtotal(), "DA");
console.log("Remise :", cart.calculateDiscount(), "DA");
console.log("Total :", cart.calculateTotal(), "DA");

// 5. Changer la stratégie sans modifier la classe ShoppingCart.
cart.setDiscountStrategy(new FixedDiscountStrategy(1000));
console.log("\nTotal avec une remise fixe de 1000 DA :", cart.calculateTotal(), "DA");

// 6. Observer une baisse du prix du clavier.
console.log("\n========== ALERTES DE PRIX ==========");
const priceMonitor = new ProductPriceMonitor(keyboard);
const customerAlert = new CustomerPriceAlert("Client A");

// Le client s'abonne aux changements de prix.
const unsubscribe = priceMonitor.subscribe(customerAlert);

// Une hausse ne déclenche aucune alerte.
priceMonitor.updatePrice(9000);

// Une baisse déclenche une notification.
priceMonitor.updatePrice(7900);

// Exemple de désabonnement.
unsubscribe();

// Cette baisse ne déclenche plus d'alerte pour ce client.
priceMonitor.updatePrice(7500);

console.log("\nNombre de notifications reçues :", customerAlert.notifications.length);
