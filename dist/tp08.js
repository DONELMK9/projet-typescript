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
const compte = new CompteBancaire("FR123456789", 500);
compte.setNumero("FR987654321");
compte.setSolde(1200);
console.log("Numéro du compte :", compte.getNumero());
console.log("Solde du compte :", compte.getSolde(), "€");
//# sourceMappingURL=tp08.js.map