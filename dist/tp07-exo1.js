"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Commande {
    article;
    nombre;
    prixUnitaire;
    constructor(article, nombre, prixUnitaire) {
        this.article = article;
        this.nombre = nombre;
        this.prixUnitaire = prixUnitaire;
    }
    calculerTotal() {
        return this.nombre * this.prixUnitaire;
    }
}
const commande1 = new Commande("Ordinateur", 2, 500);
const commande2 = new Commande("Clavier", 3, 25);
console.log("Commande 1 :", commande1.article);
console.log("Coût total :", commande1.calculerTotal(), "€");
console.log("Commande 2 :", commande2.article);
console.log("Coût total :", commande2.calculerTotal(), "€");
//# sourceMappingURL=tp07-exo1.js.map