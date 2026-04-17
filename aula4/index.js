// Objetos

const carro = {
    cor: "Preto",
    numeroAssentos: 2,
    marca: "Chevrolet",
    ano: 2026,
    modelo: "Camaro",
    buzinar() { console.log("Biiiiiiiiiiiiiiiii") },
    mostrarMarca() { console.log(this.marca) }
};

// Object.defineProperty(carro, "placa", { value: "THX-000", enumerable: true});
carro.placa = "THX-000"
carro['quilometragem'] = 190000;
carro['nova'] = true;
carro.nova2 = false

delete carro.nova;
console.log("Teste:" + carro.placa);


let numero2 = 5;
console.log(numero2);

numero2 = 14;
console.log(numero2);

const numero3 = 5;
console.log(numero3);

const propriedadesCarro = Object.keys(carro);
const valoresDasPropriedades = Object.values(carro);

console.log(propriedadesCarro)
console.log(valoresDasPropriedades)

const corDoCarro = carro.placa;
console.log(`A placa do carro é: ${corDoCarro}`);
carro.buzinar();
carro.mostrarMarca();

// console.log(`Arrays de propriedades do carro : ${propriedadesCarro}`);
// console.log(`Arrays de valores das propriedades do carro : ${valoresDasPropriedades}`);

// console.log(`Obejto carro: ${carro}`);
// console.log(`Testando Object.keys(): ${Object.keys(carro)}`);

// Principais Métodos de Objetos

    // Object.keys(obj): Retorna um array com os nomes das propriedades (chaves) do objeto.
    // Object.values(obj): Retorna um array com os valores correspondentes a cada propriedade.

// Arrays
const propiedadesDoCarro2 = propriedadesCarro;
// console.log(propiedadesDoCarro2);

const numeros = [2, 8, 4, 5, 10];

const pessoas = [
    {
        "nome": "Luiz",
        "idade": 19,
        "periodo": 1
    },
    {
        "nome": "Ana",
        "idade": 20,
        "periodo": 3
    },
    {
        "nome": "Joao",
        "idade": 22,
        "periodo": 5
    }
];

const pessoasMaiores19Anos = pessoas.filter((pessoa => pessoa.idade <= 19));
console.log(`Pessoas com 19 anos ou mais: ${pessoasMaiores19Anos.map(p => p.nome)}`);
console.log(pessoasMaiores19Anos);

// const numerosDobrados = numeros.map((a) => { return a * 2});
// console.log(numeros);
// console.log(numerosDobrados);

const nomes = ["Ana", "João", "Lucas", "Luiz", 55, "55" ];

const nomeEcontrado = nomes.find((nome) => nome === "Ana");
console.log(nomeEcontrado);

console.log(`Nomes: ${nomes}, Carros: ${carro}`);

const indexEcontrado = nomes.findIndex((nome) => nome === "João" );
console.log(`O index do valor é : ${indexEcontrado}`);

// push()
nomes.push("Marcos", 5);
// console.log(`Os nomes são: ${nomes}`);

// pop()
// console.log(nomes.pop());
// console.log(nomes);

nomes.unshift("Thayla", "Julia");
console.log(`Nomes: ${nomes}`)

nomes.shift();
console.log(`Nomes: ${nomes}`)

const nomesDeletados = nomes.splice(1, 2);
console.log(`Nomes deletados: ${nomesDeletados}`);

console.log(`Nomes: ${nomes}`);

// Acessando elemento pelo index
const primeiroNomeDoArray = nomes[0];
const nomeLuiz = nomes[2];

console.log(`Nome do Luiz: ${nomeLuiz}`);
console.log(primeiroNomeDoArray);

// Métodos de Arrays

    // map(): Cria um novo array com o resultado da chamada de uma função para cada elemento.

    // filter(): Cria um novo array com todos os elementos que passam no teste da função fornecida.
    
    // find(): Retorna o primeiro elemento que satisfaz a condição.

    // findIndex(): Retorna o índice do primeiro elemento que satisfaz a condição. 

// Métodos de Adição e Remoção
    
    // push(): Adiciona um ou mais elementos ao final do array.
    
    // pop(): Remove o último elemento do array e o retorna.
    
    // unshift(): Adiciona um ou mais elementos ao início do array.
    
    // shift(): Remove o primeiro elemento do array.
    
    // splice(): Adiciona/remove elementos de qualquer posição do array.

function verificarNome(nome) {
    return nome !== "25";
};

const verificarNome2 = (nome) => {
    return nome !== "25";
};

console.log(verificarNome2(25));

const nome3 = "Marcos";

let resultado = "Luiz"; 

if (nome3 === "Joao") {
    let resultado = true;
    console.log(resultado)
} else { 
    let resultado = false;
    console.log(resultado)
};

function soma(a, b) {
    let resultado = a+b;
    return resultado;
};

console.log(soma(5,5));

console.log(`O nome do aluno é: ${resultado}`);