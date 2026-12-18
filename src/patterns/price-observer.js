// OBSERVER PATTERN
// PriceSubject est le sujet observé : il conserve une liste d'observateurs.
// Les observateurs sont prévenus lorsqu'un prix diminue.

export class PriceSubject {
    constructor() {
        this.observers = new Set();
    }

    subscribe(observer) {
        if (!observer || typeof observer.update !== "function") {
            throw new Error("L'observateur doit posséder une méthode update().");
        }
        this.observers.add(observer);

        // Retourne une fonction pratique pour se désabonner.
        return () => this.unsubscribe(observer);
    }

    unsubscribe(observer) {
        this.observers.delete(observer);
    }

    notify(event) {
        for (const observer of this.observers) {
            observer.update(event);
        }
    }
}

export class ProductPriceMonitor extends PriceSubject {
    constructor(product) {
        super();
        this.product = product;
        this.currentPrice = product.price;
    }

    updatePrice(newPrice) {
        if (!Number.isFinite(newPrice) || newPrice < 0) {
            throw new Error("Le nouveau prix doit être positif ou nul.");
        }

        const oldPrice = this.currentPrice;
        this.currentPrice = newPrice;

        // On notifie uniquement lorsqu'il s'agit réellement d'une baisse.
        if (newPrice < oldPrice) {
            this.notify({
                productId: this.product.id,
                productName: this.product.name,
                oldPrice,
                newPrice
            });
        }
    }
}

// Exemple d'observateur concret : un client abonné aux baisses de prix.
export class CustomerPriceAlert {
    constructor(customerName) {
        this.customerName = customerName;
        this.notifications = [];
    }

    update(event) {
        const message =
            `${this.customerName} : le prix de ${event.productName} ` +
            `a baissé de ${event.oldPrice} à ${event.newPrice} DA.`;

        this.notifications.push(message);
        console.log(message);
    }
}
