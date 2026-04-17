// Calculadora com funções e injeção de prompts

/*
let prompt = require('prompt-sync')(); // importando biblioteca para interação com o prompt

number1 = Number(prompt("Digite o primeiro número:"));
number2 = Number(prompt("Digite o segundo número:"));

// calculadora
function soma(x, y) {
    return x+y;
};
console.log(`Soma: ${soma(number1,number2)}`);

function multiplicacao(x,y) {
    return x*y;
};
console.log(`Multiplicação: ${multiplicacao(number1, number2)}`);

function divisao(x,y){
    return x/y;
};
console.log(`Divisão: ${divisao(number1, number2)}`);

function subtracao(x,y){
    return x-y;
};
console.log(`Subtração: ${subtracao(number1, number2)}`);
*/

// Exercício de verificar idade média para festa

let verificarIdade = require('./verificaIdade');
let prompt = require('prompt-sync')();


//const idade = Number(prompt("Qual a sua idade?"));
const idadePermitida = "20";

// verificarIdade.verificarIdadeComParametros(idade, idadePermitida);

// COMPARAÇÕES

const preco1 = "200";
const preco2 = 200;


// let resultadoComparacao = preco === precoValido; // compara valor e tipo
// let resultadoComparacao2 = preco == precoValido // compara valor

if(preco1 === preco2) {
    console.log("Os preços são iguais")
} else if(preco1 > preco2) {
    console.log("É maior");
} else {
    console.log("Não são iguais");
}

// console.log(resultadoComparacao);

 // compara só valor

/*if( idade == idadePermitida ) {
    console.log("É igual")
} else {
   
}

// utilizando função sem os parâmetros
/*
function verificarIdade() {
    if (idade >= idadePermitida) {
        return "pode entrar"
    } else if (idade <= 0) {
        return "insira uma idade válida"
    } else {
        return "Não pode entrar"
    }
};
*/



// injetar a idade via prompt

// verificar idade

// mostrar se pode entrar ou não



