"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Facture {
    consommation;
    coutKwh;
    constructor(consommation, coutKwh) {
        this.consommation = consommation;
        this.coutKwh = coutKwh;
    }
    calculerMontant() {
        return this.consommation * this.coutKwh;
    }
}
const facture1 = new Facture(150, 0.25);
const facture2 = new Facture(300, 0.25);
console.log("Facture 1 :", facture1.calculerMontant(), "€");
console.log("Facture 2 :", facture2.calculerMontant(), "€");
//# sourceMappingURL=tp07-exo2.js.map