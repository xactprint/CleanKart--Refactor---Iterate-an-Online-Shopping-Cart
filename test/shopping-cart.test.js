import test from "node:test";
import assert from "node:assert/strict";
import { ProductBuilder } from "../src/patterns/product-builder.js";
import { PercentageDiscountStrategy } from "../src/patterns/discount-strategies.js";
import { ShoppingCart } from "../src/services/shopping-cart.js";

function createProduct() {
    return new ProductBuilder("P100", "Casque", 5000)
        .setStock(10)
        .build();
}

test("le panier calcule le sous-total et le total remisé", () => {
    const cart = new ShoppingCart(new PercentageDiscountStrategy(10));
    cart.addProduct(createProduct(), 2);

    assert.equal(cart.calculateSubtotal(), 10000);
    assert.equal(cart.calculateDiscount(), 1000);
    assert.equal(cart.calculateTotal(), 9000);
});

test("le panier refuse une quantité supérieure au stock", () => {
    const cart = new ShoppingCart(new PercentageDiscountStrategy(5));

    assert.throws(() => cart.addProduct(createProduct(), 11), /Stock insuffisant/);
});

test("le panier permet de supprimer un produit", () => {
    const cart = new ShoppingCart(new PercentageDiscountStrategy(0));
    cart.addProduct(createProduct(), 1);

    assert.equal(cart.removeProduct("P100"), true);
    assert.equal(cart.calculateTotal(), 0);
});

test("le panier peut être vidé", () => {
    const cart = new ShoppingCart(new PercentageDiscountStrategy(0));
    cart.addProduct(createProduct(), 1);
    cart.clear();

    assert.equal(cart.getItems().length, 0);
});
