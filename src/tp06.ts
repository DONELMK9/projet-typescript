

class Departement {
    code: string;
    nom: string;

    constructor(code: string, nom: string) {
        this.code = code;
        this.nom = nom;
    }

    
    afficher(): void {
        console.log(this.code + " - " + this.nom.toUpperCase());
    }

    
    modifierCode(nouveauCode: string): void {
        this.code = nouveauCode;
    }

    
    getCode(): string {
        return this.code;
    }

    
    modifierNom(nouveauNom: string): void {
        this.nom = nouveauNom;
    }

    
    getNom(): string {
        return this.nom;
    }
}

class Ville {
    nom: string;
    population: number;
    departement: Departement;

    constructor(nom: string, population: number, departement: Departement) {
        this.nom = nom;
        this.population = population;
        this.departement = departement;
    }
}


const herault = new Departement("34", "Hérault");

const montpellier = new Ville("Montpellier", 304101, herault);

herault.afficher();


herault.modifierCode("30");
console.log("Nouveau code :", herault.getCode());


herault.modifierNom("Gard");
console.log("Nouveau nom :", herault.getNom());


herault.afficher();


console.log(montpellier);

export {};
