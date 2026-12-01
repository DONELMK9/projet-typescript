
class CompteBancaire {
    private numero: string;
    private solde: number;

    constructor(numero: string, solde: number) {
        this.numero = numero;
        this.solde = solde;
    }

    
    getNumero(): string {
        return this.numero;
    }

    setNumero(nouveauNumero: string): void {
        this.numero = nouveauNumero;
    }

    
    getSolde(): number {
        return this.solde;
    }

    
    setSolde(nouveauSolde: number): void {
        this.solde = nouveauSolde;
    }
}

const compte = new CompteBancaire("FR123456789", 500);


compte.setNumero("FR987654321");
compte.setSolde(1200);


console.log("Numéro du compte :", compte.getNumero());
console.log("Solde du compte :", compte.getSolde(), "€");

export {};
