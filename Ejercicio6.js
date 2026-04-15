class Empleado {
    constructor(nombre, salario) {
        this.nombre = nombre;
        this.salario = salario;
    }

    anual() {
        console.log(this.salario * 12);
    }
}

class Administrador extends Empleado {
    constructor(nombre, salario, departamento) {
        super(nombre, salario);
        this.departamento = departamento;
    }

    anual() {
        console.log(this.salario * 12 + 1000);
    }
}

let g1 = new Administrador("Juan", 2000, "Ventas");
let g2 = new Administrador("Ana", 3000, "IT");

g1.anual();
g2.anual();