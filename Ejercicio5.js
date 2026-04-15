class Forma {
    area() {
        console.log("area");
    }
}

class Circulo extends Forma {
    constructor(radio) {
        this.radio = radio;
    }

    area() {
        console.log(3.14 * this.radio * this.radio);
    }
}

class Triangulo extends Forma {
    constructor(base, altura) {
        this.base = base;
        this.altura = altura;
    }

    area() {
        console.log((this.base * this.altura) / 2);
    }
}

let c1 = new Circulo(5);
let t1 = new Triangulo(10, 4);

c1.area();
t1.area();