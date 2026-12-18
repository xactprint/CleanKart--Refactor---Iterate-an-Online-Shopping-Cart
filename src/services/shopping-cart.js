// Service du panier : orchestre les articles et la stratégie de remise.
// Il ne connaît pas les détails des différentes stratégies.
export class ShoppingCart {
    constructor(discountStrategy) {
        this.items = new Map();
        this.setDiscountStrategy(discountStrategy);
    }

    setDiscountStrategy(discountStrategy) {
        if (!discountStrategy || typeof discountStrategy.calculateDiscount !== "function") {
            throw new Error("Une stratégie de remise valide est obligatoire.");
        }
        this.discountStrategy = discountStrategy;
    }

    addProduct(product, quantity = 1) {
        if (!product || !product.id || !Number.isInteger(quantity) || quantity <= 0) {
            throw new Error("Produit ou quantité invalide.");
        }

        const existingItem = this.items.get(product.id);
        const newQuantity = (existingItem?.quantity ?? 0) + quantity;

        if (newQuantity > product.stock) {
            throw new Error(`Stock insuffisant pour le produit ${product.name}.`);
        }

        this.items.set(product.id, { product, quantity: newQuantity });
    }

    removeProduct(productId) {
        return this.items.delete(productId);
    }

    getItems() {
        return [...this.items.values()].map(({ product, quantity }) => ({
            product: product.toJSON(),
            quantity
        }));
    }

    calculateSubtotal() {
        return [...this.items.values()].reduce(
            (total, item) => total + item.product.price * item.quantity,
            0
        );
    }

    calculateDiscount() {
        return this.discountStrategy.calculateDiscount(this.calculateSubtotal());
    }

    calculateTotal() {
        return this.calculateSubtotal() - this.calculateDiscount();
    }

    clear() {
        this.items.clear();
    }
}
