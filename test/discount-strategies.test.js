import test from "node:test";
import assert from "node:assert/strict";
import {
    NoDiscountStrategy,
    PercentageDiscountStrategy,
    FixedDiscountStrategy
} from "../src/patterns/discount-strategies.js";

test("la stratégie sans remise retourne zéro", () => {
    assert.equal(new NoDiscountStrategy().calculateDiscount(1000), 0);
});

test("la stratégie en pourcentage calcule correctement la remise", () => {
    assert.equal(new PercentageDiscountStrategy(10).calculateDiscount(2000), 200);
});

test("la stratégie fixe ne dépasse pas le sous-total", () => {
    assert.equal(new FixedDiscountStrategy(1500).calculateDiscount(1000), 1000);
});

test("un pourcentage invalide est refusé", () => {
    assert.throws(() => new PercentageDiscountStrategy(120));
});
