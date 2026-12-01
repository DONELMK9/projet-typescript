
class Commande {
    article: string;
    nombre: number;
    prixUnitaire: number;

    constructor(article: string, nombre: number, prixUnitaire: number) {
        this.article = article;
        this.nombre = nombre;
        this.prixUnitaire = prixUnitaire;
    }

    
    calculerTotal(): number {
        return this.nombre * this.prixUnitaire;
    }
}


const commande1 = new Commande("Ordinateur", 2, 500);
const commande2 = new Commande("Clavier", 3, 25);


console.log("Commande 1 :", commande1.article);
console.log("Coût total :", commande1.calculerTotal(), "€");

console.log("Commande 2 :", commande2.article);
console.log("Coût total :", commande2.calculerTotal(), "€");

export {};
