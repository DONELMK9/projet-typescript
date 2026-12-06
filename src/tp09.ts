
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


class CompteTaux extends CompteBancaire {
    private taux: number;

    constructor(numero: string, solde: number, taux: number) {
        super(numero, solde);
        this.taux = taux;
    }

    getTaux(): number {
        return this.taux;
    }
}


const comptes: CompteBancaire[] = [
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

export {};
