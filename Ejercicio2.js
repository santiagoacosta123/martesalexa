class Rectangle {
    constructor(ancho, alto) {
        this.ancho = ancho;
        this.alto = alto;

        console.log(this.ancho * this.alto);
        console.log(2 * (this.ancho + this.alto));
    }
}

let r1 = new Rectangle(10, 5);