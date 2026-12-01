"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class CalculMoyenne {
    nombres;
    constructor() {
        this.nombres = [];
    }
    ajout(nombre) {
        this.nombres.push(nombre);
    }
    calcul() {
        if (this.nombres.length === 0) {
            return 0;
        }
        let somme = 0;
        for (const nombre of this.nombres) {
            somme += nombre;
        }
        return somme / this.nombres.length;
    }
}
const calculMoyenne = new CalculMoyenne();
calculMoyenne.ajout(12);
calculMoyenne.ajout(15);
calculMoyenne.ajout(18);
calculMoyenne.ajout(10);
console.log("Les nombres :", calculMoyenne.nombres);
console.log("La moyenne :", calculMoyenne.calcul());
//# sourceMappingURL=tp07-exo3.js.map