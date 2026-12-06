"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class CompteBancaire {
    numero;
    solde;
    constructor(numero, solde) {
        this.numero = numero;
        this.solde = solde;
    }
    getNumero() {
        return this.numero;
    }
    setNumero(nouveauNumero) {
        this.numero = nouveauNumero;
    }
    getSolde() {
        return this.solde;
    }
    setSolde(nouveauSolde) {
        this.solde = nouveauSolde;
    }
}
class CompteTaux extends CompteBancaire {
    taux;
    constructor(numero, solde, taux) {
        super(numero, solde);
        this.taux = taux;
    }
    getTaux() {
        return this.taux;
    }
}
const comptes = [
    new CompteBancaire("C001", 500),
    new CompteBancaire("C002", 1000),
    new CompteTaux("C003", 2000, 3),
    new CompteTaux("C004", 3000, 2.5)
];
for (const compte of comptes) {
    console.log("Numéro :", compte.getNumero());
    console.log("Solde :", compte.getSolde(), "€");
    if (compte instanceof CompteTaux) {
        console.log("Taux de rémunération :", compte.getTaux(), "%");
    }
    console.log("--------------------");
}
//# sourceMappingURL=tp09.js.map