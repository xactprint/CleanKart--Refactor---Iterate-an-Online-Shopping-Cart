// V2 — Module Pattern.
// Les données deviennent privées : le code extérieur ne peut pas modifier
// directement le tableau interne du panier.

const ShoppingCartModule = (function () {
    // Variable privée au module.
    const articles = [];
    const tauxRemise = 10;

    function calculerSousTotal() {
        return articles.reduce(
            (total, article) => total + article.prixUnitaire * article.quantite,
            0
        );
    }

    function calculerTotal() {
        const sousTotal = calculerSousTotal();
        return sousTotal - (sousTotal * tauxRemise / 100);
    }

    function ajouterArticle(nom, prixUnitaire, quantite) {
        articles.push({ nom, prixUnitaire, quantite });
        return calculerTotal();
    }

    function afficherArticles() {
        // On retourne une copie pour éviter de divulguer le tableau privé.
        return articles.map(article => ({ ...article }));
    }

    // API publique du module.
    return {
        ajouterArticle,
        afficherArticles,
        calculerTotal
    };
})();

// Démonstration de la V2.
ShoppingCartModule.ajouterArticle("Clavier", 4500, 1);
ShoppingCartModule.ajouterArticle("Souris", 1800, 2);

console.log("Articles :", ShoppingCartModule.afficherArticles());
console.log("Total après remise :", ShoppingCartModule.calculerTotal());
