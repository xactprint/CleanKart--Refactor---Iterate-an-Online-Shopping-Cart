// STRATEGY PATTERN
// Chaque stratégie encapsule une manière différente de calculer une remise.

export class NoDiscountStrategy {
    calculateDiscount(subtotal) {
        return subtotal * 0;
    }
}

export class PercentageDiscountStrategy {
    constructor(percentage) {
        if (!Number.isFinite(percentage) || percentage < 0 || percentage > 100) {
            throw new Error("Le pourcentage doit être compris entre 0 et 100.");
        }
        this.percentage = percentage;
    }

    calculateDiscount(subtotal) {
        return subtotal * this.percentage / 100;
    }
}

export class FixedDiscountStrategy {
    constructor(amount) {
        if (!Number.isFinite(amount) || amount < 0) {
            throw new Error("Le montant de la remise doit être positif ou nul.");
        }
        this.amount = amount;
    }

    calculateDiscount(subtotal) {
        // Une remise fixe ne peut pas dépasser le montant du panier.
        return Math.min(this.amount, subtotal);
    }
}
