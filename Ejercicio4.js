class BankAccount {
    constructor(numero, saldo) {
        this.numero = numero;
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
}

let c1 = new BankAccount(123, 1000);
let c2 = new BankAccount(456, 2000);

c1.depositar(500);
c1.retirar(200);

c2.depositar(300);
c2.retirar(100);