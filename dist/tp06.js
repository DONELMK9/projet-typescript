"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Departement {
    code;
    nom;
    constructor(code, nom) {
        this.code = code;
        this.nom = nom;
    }
    afficher() {
        console.log(this.code + " - " + this.nom.toUpperCase());
    }
    modifierCode(nouveauCode) {
        this.code = nouveauCode;
    }
    getCode() {
        return this.code;
    }
    modifierNom(nouveauNom) {
        this.nom = nouveauNom;
    }
    getNom() {
        return this.nom;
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
herault.afficher();
herault.modifierCode("30");
console.log("Nouveau code :", herault.getCode());
herault.modifierNom("Gard");
console.log("Nouveau nom :", herault.getNom());
herault.afficher();
console.log(montpellier);
//# sourceMappingURL=tp06.js.map