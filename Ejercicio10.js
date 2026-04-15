    class Producto {
    constructor(id, nombre, precio) {
        this.id = id;
        this.nombre = nombre;
        this.precio = precio;
    }

    total(cantidad) {
        console.log(this.precio * cantidad);
    }
}

class PersonalCareProduct {
    constructor(id, nombre, precio, garantia) {
        this.id = id;
        this.nombre = nombre;
        this.precio = precio;
        this.garantia = garantia;
    }

    total(cantidad) {
        console.log(this.precio * cantidad, this.garantia);
    }
}

let p1 = new PersonalCareProduct(1, "Shampoo", 10, "1 año");

p1.total(3);