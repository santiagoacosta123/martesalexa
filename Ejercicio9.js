class Animal {
    constructor(especie, sonido) {
        this.especie = especie;
        this.sonido = sonido;
    }

    sonar() {
        console.log(this.especie, this.sonido);
    }
}

class Perro {
    constructor(especie, sonido, color) {
        this.especie = especie;
        this.sonido = sonido;
        this.color = color;
    }

    sonar() {
        console.log(this.especie, this.sonido, this.color);
    }
}

let a1 = new Animal("Gato", "Miau");
let p1 = new Perro("Perro", "Guau", "Negro");

a1.sonar();
p1.sonar();