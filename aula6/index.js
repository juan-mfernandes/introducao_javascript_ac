// =============================================
// AULA 6 - FOR (LAÇO DE REPETIÇÃO) E CLASSES
// =============================================

// ========== FOR (LAÇO DE REPETIÇÃO) ==========

// O "for" serve para repetir um bloco de código várias vezes.
// Estrutura: for (início; condição; incremento) { ... }

// Exemplo 1: Contando de 1 a 5
console.log("--- Contando de 1 a 5 ---");
for (let i = 1; i <= 5; i++) {
    console.log(i);
}

// Exemplo 2: Contando de 2 em 2 (números pares)
console.log("\n--- Números pares de 0 a 10 ---");
for (let i = 0; i <= 10; i += 2) {
    console.log(i);
}

// Exemplo 3: Contagem regressiva
console.log("\n--- Contagem regressiva ---");
for (let i = 5; i >= 0; i--) {
    console.log(i);
}

// Exemplo 4: Percorrendo um array com for
console.log("\n--- Percorrendo um array ---");
const frutas = ["Maçã", "Banana", "Uva", "Manga"];

for (let i = 0; i < frutas.length; i++) {
    console.log(`Fruta ${i + 1}: ${frutas[i]}`);
}

// Exemplo 5: Somando valores com for
console.log("\n--- Somando números de 1 a 10 ---");
let soma = 0;
for (let i = 1; i <= 10; i++) {
    soma += i;
}
console.log(`Soma: ${soma}`);

// Exemplo 6: For dentro de for (tabuada)
console.log("\n--- Tabuada do 3 ---");
for (let i = 1; i <= 10; i++) {
    console.log(`3 x ${i} = ${3 * i}`);
}


// ========== CLASSES ==========

// Classes são "moldes" para criar objetos com propriedades e métodos.
// Usamos o "constructor" para definir as propriedades iniciais.

// Exemplo 1: Classe simples
console.log("\n--- Classe Pessoa ---");

class Pessoa {
    constructor(nome, idade) {
        this.nome = nome;
        this.idade = idade;
    }

    apresentar() {
        console.log(`Olá, meu nome é ${this.nome} e tenho ${this.idade} anos.`);
    }
}

const joao = new Pessoa("João", 25);
const maria = new Pessoa("Maria", 30);

joao.apresentar();
maria.apresentar();

// Exemplo 2: Classe com mais métodos
console.log("\n--- Classe ContaBancaria ---");

class ContaBancaria {
    constructor(titular) {
        this.titular = titular;
        this.saldo = 0;
    }

    depositar(valor) {
        this.saldo += valor;
        console.log(`Depósito de R$${valor}. Saldo atual: R$${this.saldo}`);
    }

    sacar(valor) {
        if (valor > this.saldo) {
            console.log("Saldo insuficiente!");
        } else {
            this.saldo -= valor;
            console.log(`Saque de R$${valor}. Saldo atual: R$${this.saldo}`);
        }
    }

    verSaldo() {
        console.log(`Titular: ${this.titular} | Saldo: R$${this.saldo}`);
    }
}

const conta = new ContaBancaria("Carlos");
conta.depositar(500);
conta.depositar(200);
conta.sacar(150);
conta.verSaldo();
conta.sacar(1000);

// Exemplo 3: Classe com array interno
console.log("\n--- Classe Turma ---");

class Turma {
    constructor(nomeTurma) {
        this.nomeTurma = nomeTurma;
        this.alunos = [];
    }

    adicionar(nomeAluno) {
        this.alunos.push(nomeAluno);
        console.log(`${nomeAluno} foi adicionado à turma ${this.nomeTurma}.`);
    }

    listar() {
        console.log(`\nAlunos da turma ${this.nomeTurma}:`);
        for (let i = 0; i < this.alunos.length; i++) {
            console.log(`  ${i + 1}. ${this.alunos[i]}`);
        }
    }

    totalAlunos() {
        return this.alunos.length;
    }
}

const turmaA = new Turma("Turma A");
turmaA.adicionar("Ana");
turmaA.adicionar("Bruno");
turmaA.adicionar("Carla");
turmaA.listar();
console.log(`Total de alunos: ${turmaA.totalAlunos()}`);
