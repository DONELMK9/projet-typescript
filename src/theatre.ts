
class Theatre {
    nom: string;
    capaciteMax: number;
    nombreClients: number;
    recette: number;

    constructor(nom: string, capaciteMax: number) {
        this.nom = nom;
        this.capaciteMax = capaciteMax;
        this.nombreClients = 0;
        this.recette = 0;
    }

    inscrire(nombreClients: number, prixPlace: number): void {
        if (this.nombreClients + nombreClients <= this.capaciteMax) {
            this.nombreClients += nombreClients;
            this.recette += nombreClients * prixPlace;

            console.log(nombreClients + " clients inscrits.");
        } else {
            console.log("Erreur : capacité maximale du théâtre atteinte !");
        }
    }
}


const theatre = new Theatre("Grand Théâtre", 100);

theatre.inscrire(30, 20);
theatre.inscrire(40, 20);
theatre.inscrire(35, 20);

console.log("Nom du théâtre :", theatre.nom);
console.log("Nombre total de clients :", theatre.nombreClients);
console.log("Recette totale :", theatre.recette, "€");

export {};
