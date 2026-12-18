// Modèle Product : représente un produit du catalogue.
export class Product {
    constructor({ id, name, price, description = "", category = "Divers", stock = 0 }) {
        if (!id || typeof id !== "string") {
            throw new Error("L'identifiant du produit est obligatoire.");
        }
        if (!name || typeof name !== "string" || name.trim() === "") {
            throw new Error("Le nom du produit est obligatoire.");
        }
        if (!Number.isFinite(price) || price < 0) {
            throw new Error("Le prix du produit doit être positif ou nul.");
        }
        if (!Number.isInteger(stock) || stock < 0) {
            throw new Error("Le stock doit être un entier positif ou nul.");
        }

        this.id = id;
        this.name = name.trim();
        this.price = price;
        this.description = description;
        this.category = category;
        this.stock = stock;
    }

    // Retourne une représentation simple du produit.
    toJSON() {
        return {
            id: this.id,
            name: this.name,
            price: this.price,
            description: this.description,
            category: this.category,
            stock: this.stock
        };
    }
}
