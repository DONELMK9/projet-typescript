
class Lampe {
    allumee: boolean = false;

    allumer(): void {
        this.allumee = true;
    }

    eteindre(): void {
        this.allumee = false;
    }

    estAllumee(): boolean {
        return this.allumee;
    }
}


const maLampe = new Lampe();

console.log("État initial :", maLampe.estAllumee());

maLampe.allumer();
console.log("Après allumage :", maLampe.estAllumee());

maLampe.eteindre();
console.log("Après extinction :", maLampe.estAllumee());

export {};
