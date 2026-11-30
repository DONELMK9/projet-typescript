"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const apprenants = [
    { nom: "Alice", age: 22, moyenne: 15 },
    { nom: "Bob", age: 17, moyenne: 9 },
    { nom: "Charlie", age: 25, moyenne: 12 },
    { nom: "Diana", age: 19, moyenne: 18 },
    { nom: "Eric", age: 16, moyenne: 14 }
];
const apprenantsAdmis = apprenants.filter((apprenant) => apprenant.moyenne >= 10);
console.log("Liste des apprenants admis :");
for (const apprenant of apprenantsAdmis) {
    console.log(apprenant.nom + " - Moyenne : " + apprenant.moyenne);
}
const nomsAdmis = apprenants
    .filter((apprenant) => apprenant.moyenne >= 10)
    .map((apprenant) => apprenant.nom);
console.log("Noms des apprenants admis :");
for (const nom of nomsAdmis) {
    console.log(nom);
}
//# sourceMappingURL=tp03.js.map