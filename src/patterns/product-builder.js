import { Product } from "../models/product.js";

// BUILDER PATTERN
// Le Builder permet de construire un produit étape par étape.
// Il évite d'appeler un constructeur avec une longue liste d'arguments.
export class ProductBuilder {
    constructor(id, name, price) {
        // Les champs essentiels sont reçus dès le début.
        this.productData = {
            id,
            name,
            price,
            description: "",
            category: "Divers",
            stock: 0
        };
    }

    setDescription(description) {
        this.productData.description = description;
        return this; // Permet de chaîner les appels.
    }

    setCategory(category) {
        this.productData.category = category;
        return this;
    }

    setStock(stock) {
        this.productData.stock = stock;
        return this;
    }

    build() {
        // La classe Product valide les données au moment de la construction.
        return new Product(this.productData);
    }
}
