// V1 — Version volontairement désorganisée.
// Objectif : repérer les mauvaises pratiques avant de refactoriser.

let cart = []; // Mauvaise pratique : état global accessible partout.
let discount = 10; // Nom imprécis : remise de combien ? Dans quelle unité ?

function add(n, p, q) {
    // Cette fonction valide mal les données et mélange plusieurs responsabilités.
    cart.push({ n: n, p: p, q: q });
    console.log("Article ajouté : " + n);

    let total = 0;
    for (let i = 0; i < cart.length; i++) {
        total = total + cart[i].p * cart[i].q;
    }

    // Calcul de remise directement intégré à la fonction du panier.
    let finalPrice = total - (total * discount / 100);
    console.log("Total après remise : " + finalPrice);
    return finalPrice;
}

// Code mort / variable inutile : cette valeur n'est jamais utilisée.
let oldCartTotal = 0;

// Démonstration de la V1.
add("Clavier", 4500, 1);
add("Souris", 1800, 2);
