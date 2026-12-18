import test from "node:test";
import assert from "node:assert/strict";
import { ProductBuilder } from "../src/patterns/product-builder.js";

test("le Builder construit un produit avec ses options", () => {
    const product = new ProductBuilder("P10", "Écran", 25000)
        .setDescription("Écran 24 pouces")
        .setCategory("Informatique")
        .setStock(5)
        .build();

    assert.equal(product.name, "Écran");
    assert.equal(product.description, "Écran 24 pouces");
    assert.equal(product.category, "Informatique");
    assert.equal(product.stock, 5);
});

test("la construction refuse un prix négatif", () => {
    assert.throws(() => new ProductBuilder("P11", "Produit invalide", -10).build());
});

test("la construction refuse un nom vide", () => {
    assert.throws(() => new ProductBuilder("P12", " ", 100).build());
});
