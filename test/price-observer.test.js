import test from "node:test";
import assert from "node:assert/strict";
import { Product } from "../src/models/product.js";
import {
    ProductPriceMonitor,
    CustomerPriceAlert
} from "../src/patterns/price-observer.js";

test("une baisse de prix déclenche une notification", () => {
    const product = new Product({ id: "P1", name: "Livre", price: 1000, stock: 5 });
    const monitor = new ProductPriceMonitor(product);
    const customer = new CustomerPriceAlert("Samir");

    monitor.subscribe(customer);
    monitor.updatePrice(800);

    assert.equal(customer.notifications.length, 1);
    assert.match(customer.notifications[0], /a baissé/);
});

test("une hausse de prix ne déclenche pas de notification", () => {
    const product = new Product({ id: "P2", name: "Stylo", price: 100, stock: 5 });
    const monitor = new ProductPriceMonitor(product);
    const customer = new CustomerPriceAlert("Nadia");

    monitor.subscribe(customer);
    monitor.updatePrice(120);

    assert.equal(customer.notifications.length, 0);
});

test("un observateur désabonné ne reçoit plus de notification", () => {
    const product = new Product({ id: "P3", name: "Sac", price: 2000, stock: 5 });
    const monitor = new ProductPriceMonitor(product);
    const customer = new CustomerPriceAlert("Amine");

    const unsubscribe = monitor.subscribe(customer);
    unsubscribe();
    monitor.updatePrice(1500);

    assert.equal(customer.notifications.length, 0);
});
