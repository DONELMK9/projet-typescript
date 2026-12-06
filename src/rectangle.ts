class Rectangle {
    largeur: number;
    longueur: number;

    constructor(largeur: number, longueur: number) {
        this.largeur = largeur;
        this.longueur = longueur;
    }

    getSurface(): number {
        return this.largeur * this.longueur;
    }

    getPerimetre(): number {
        return 2 * (this.largeur + this.longueur);
    }
}


const monRectangle = new Rectangle(5, 3);

console.log("Surface :", monRectangle.getSurface());
console.log("Périmètre :", monRectangle.getPerimetre());

export {};