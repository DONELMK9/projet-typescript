"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Operation {
    date;
    montant;
    constructor(date, montant) {
        this.date = date;
        this.montant = montant;
    }
}
class Credit extends Operation {
    getType() {
        return "CREDIT";
    }
}
class Debit extends Operation {
    getType() {
        return "DEBIT";
    }
}
const operations = [
    new Credit("2026-12-01", 500),
    new Debit("2026-12-02", 150),
    new Credit("2026-12-03", 300),
    new Debit("2026-12-04", 100)
];
for (const operation of operations) {
    console.log("Date :", operation.date);
    console.log("Type :", operation.getType());
    console.log("Montant :", operation.montant, "€");
    console.log("----------------------");
}
let montantGlobal = 0;
for (const operation of operations) {
    if (operation instanceof Credit) {
        montantGlobal += operation.montant;
    }
    else if (operation instanceof Debit) {
        montantGlobal -= operation.montant;
    }
}
console.log("Montant global :", montantGlobal, "€");
//# sourceMappingURL=tp010.js.map