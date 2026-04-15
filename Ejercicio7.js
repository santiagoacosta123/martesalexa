class Libro {
    constructor(titulo, autor, año) {
        this.titulo = titulo;
        this.autor = autor;
        this.año = año;
    }

    mostrar() {
        console.log(this.titulo, this.autor, this.año);
    }
}

class Ebook {
    constructor(titulo, autor, año, precio) {
        this.titulo = titulo;
        this.autor = autor;
        this.año = año;
        this.precio = precio;
    }

    mostrar() {
        console.log(this.titulo, this.autor, this.año, this.precio);
    }
}

let e1 = new Ebook("JavaScript", "Juan", 2024, 50);

e1.mostrar();