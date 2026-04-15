class Persona {
    constructor(nombre, edad, pais){
        this.nombre= nombre;
        this.edad= edad;
        this.pais = pais; 
    }

    mostrar(){
        console.log(this.nombre + this.edad + this.pais);
    }
}

let p1= new Persona("Santiago", 20,"Colombia");
let p2 =new Persona("Maluma", 25,"Puerto Tejada");

p1.mostrar();
p2.mostrar();
