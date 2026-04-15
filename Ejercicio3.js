class Vehiculo {
    constructor(marca, modelo, año) {
        this.marca = marca;
        this.modelo = modelo;
        this.año = año;
    }

    mostrar() {
        console.log(this.marca, this.modelo, this.año);
    }
}

class Coche extends Vehiculo {
    constructor(marca, modelo, año, puertas) {
        super(marca, modelo, año);
        this.puertas = puertas;
    }

    mostrar() {
        console.log(this.marca, this.modelo, this.año, this.puertas);
    }
}

new Coche("Toyota","Corolla",2020,4).mostrar();