class BankAccount {
    constructor(numero, nombre, saldo) {
        this.numero = numero;
        this.nombre = nombre;
        this.saldo = saldo;
    }

    depositar(cantidad) {
        this.saldo = this.saldo + cantidad;
        console.log(this.numero, this.saldo);
    }

    retirar(cantidad) {
        this.saldo = this.saldo - cantidad;
        console.log(this.numero, this.saldo);
    }

    transferir(cantidad, cuenta) {
        this.saldo = this.saldo - cantidad;
        cuenta.saldo = cuenta.saldo + cantidad;
        console.log(this.numero, this.saldo);
        console.log(cuenta.numero, cuenta.saldo);
    }
}

let c1 = new BankAccount(1, "Juan", 1000);
let c2 = new BankAccount(2, "Ana", 500);

c1.depositar(200);
c1.retirar(100);
c1.transferir(300, c2);