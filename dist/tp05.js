"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Departement {
    code;
    nom;
    constructor(code, nom) {
        this.code = code;
        this.nom = nom;
    }
}
class Ville {
    nom;
    population;
    departement;
    constructor(nom, population, departement) {
        this.nom = nom;
        this.population = population;
        this.departement = departement;
    }
}
const herault = new Departement("34", "Hérault");
const montpellier = new Ville("Montpellier", 304101, herault);
console.log(montpellier);
//# sourceMappingURL=tp05.js.map