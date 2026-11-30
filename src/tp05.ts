

class Departement {
    code: string;
    nom: string;

    constructor(code: string, nom: string) {
        this.code = code;
        this.nom = nom;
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


const montpellier = new Ville("Montpellier", 34080, herault);


console.log(montpellier);
