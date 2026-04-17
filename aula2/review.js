// Interação com HTML

let tituloPagina = "Review Aula-01";
    document.getElementById("title").innerHTML = tituloPagina;

// Variáveis
// const - é uma variável imultável
// const number1 = 2;

// let - usada para valores mutáveis dentro do código
// let number3 = 5;

// tipos
/*
let nome = "Joao"; // string
let verdadeiro = true; // booleano
let number5 = 9.5; // number
*/
// console.log(typeof(number5));

// Operedores:

/*
    1) Operadores Aritméticos ( *, -, /, + )
    2) Operadores de Atribuição ( += ++, -=, -- )
    3) Operadores de Comparação ( <, > , <=, >=, ==, ===, !=, !== )
    4) Operador Condicional (Ternário) 
    5) Operadores Lógicos ( &&, ||, ! )
*/

// Operadores Aritméticos
/*
let number1, number2
number1 = 5
number2 = 3

let soma = number1 + number2;
let multiplicacao = number1 - number2;
let subtracao = number1 - number2;
let divisao = number1 / number2;

console.log("O resultado da soma é: " + soma); // Operador de sequência
console.log(`O resultado da multiplicação é ${multiplicacao}`); // Template Litrals
console.log(`O resultado da subtração é: ${subtracao}`);
console.log(`O resultado da divisão é: ${divisao}`);
*/

// Operadores de Atribuição
/*
let contador = 0;
contador = contador + 1;
contador = contador + 1;
contador++
contador++
contador--
contador--

contador *= 2
contador--

console.log(contador)
*/

// Operadores de Comparação
/*
let number2 = "2", number = 3
const resultado = number2 == 2; // == compara só o valor
const resultado2 = number2 === 2 // === compara o tipo e valor

const resultado3 = number2 != 2; // != verifica se os valores são diferentes
const resultado4 = number2 !== 2; // != verifica se os valores e os tipos são diferentes
console.log("Valor diferente: ", resultado3)
console.log("Valor diferente: ", resultado4)

console.log(resultado);
console.log(resultado2);
*/

// Operador Condicional Ternário
/*
let number1 = 12, number2 = 14;
const resultado = number1 > number2 ? "É maior" : "Não é maior";
const resultado2 = number1 <= number2 ? "É menor ou igual" : "Não é menor ou igual";
console.log(resultado);
console.log(resultado2);
*/


// Operadores Lógicos
/*
let number1 = 13, number2 = "13"

const resultado = (number1 === number2 || number1 === number2) // se uma condição for falsa, ele retorna verdadeiro
const resultado2 = (number1 !== number2 && number1 >= number2) //

console.log(resultado);
console.log(resultado2);
*/

// if, else if, else

let number1, number2
number1 = "22"
number2 = 22

if (number1 != number2 ) {
    console.log("Valor e tipo são iguais");
} else {
    console.log("Valores e tipos diferentes")
}

// Funções