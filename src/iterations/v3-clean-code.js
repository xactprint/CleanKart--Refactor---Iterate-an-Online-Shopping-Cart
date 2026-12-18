// V3 — Refactoring et Clean Code.
// Les fonctions sont courtes, les noms explicites et les entrées validées.

function validerArticle(nom, prixUnitaire, quantite) {
    if (typeof nom !== "string" || nom.trim() === "") {
        throw new Error("Le nom du produit est obligatoire.");
    }

    if (!Number.isFinite(prixUnitaire) || prixUnitaire < 0) {
        throw new Error("Le prix doit être un nombre positif ou nul.");
    }

    if (!Number.isInteger(quantite) || quantite <= 0) {
        throw new Error("La quantité doit être un entier supérieur à zéro.");
    }
}

function calculerLigne(prixUnitaire, quantite) {
    return prixUnitaire * quantite;
}

function calculerSousTotal(articles) {
    return articles.reduce(
        (total, article) => total + calculerLigne(article.prixUnitaire, article.quantite),
        0
    );
}

function creerPanier() {
    const articles = [];

    function ajouterArticle(nom, prixUnitaire, quantite = 1) {
        validerArticle(nom, prixUnitaire, quantite);
        articles.push({ nom, prixUnitaire, quantite });
    }

    function obtenirArticles() {
        return articles.map(article => ({ ...article }));
    }

    function obtenirSousTotal() {
        return calculerSousTotal(articles);
    }

    return { ajouterArticle, obtenirArticles, obtenirSousTotal };
}

// Démonstration de la V3.
const panier = creerPanier();
panier.ajouterArticle("Clavier", 4500, 1);
panier.ajouterArticle("Souris", 1800, 2);

console.log("Articles :", panier.obtenirArticles());
console.log("Sous-total :", panier.obtenirSousTotal());
