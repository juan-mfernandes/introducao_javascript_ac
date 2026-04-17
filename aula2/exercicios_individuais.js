// ============================================
// EXERCÍCIOS INDIVIDUAIS (Alunos)
// Conceitos: Variáveis, Operadores, Funções, if/else, Template Literals
// ============================================

// --- VARIÁVEIS E TEMPLATE LITERALS ---

const prompt = require('prompt-sync')();

// 1) Crie variáveis para seu nome, idade e cidade. Exiba uma frase completa usando template literal.
//    Exemplo de saída: "Meu nome é João, tenho 20 anos e moro em São Paulo."

/* 
const nome = prompt("Qual seu nome?");
const idade = prompt("Qual sua idade?");
const cidade = prompt("Qual sua cidade?");

console.log("Meu nome é " + nome + ", tenho " + idade + " anos e moro em " + cidade); // forma antiga
console.log(`Meu nome ${nome}, tenho ${idade} e moro em ${cidade}`); // template literals
*/

// 2) Crie variáveis para o nome de um produto, preço e quantidade.
//    Exiba: "Produto: Camiseta | Preço: R$49.90 | Qtd: 3 | Total: R$149.70"

/*
const nomeProduto = prompt("Qual o nome do produto?");
const preco = Number(prompt("Qual o valor do produto?"));
const quantidade = Number(prompt("Qual a quantidade do produto?"));
const total = quantidade * preco;

console.log(`Produto: ${nomeProduto} | Preço: ${preco} | Qtd: ${quantidade} | Total: ${total}`);
*/

// 3) Crie uma const chamada PI com valor 3.14159. Use-a para calcular a área de um círculo com raio 5.
//    Fórmula: área = PI * raio * raio
/*
const pi = 3.14159;
const raio_circulo = 5;

const area = pi * (raio_circulo * raio_circulo);

console.log(`Raio do cículo: ${raio_circulo}. Reultado da area: ${area}`);
*/

// --- OPERADORES ARITMÉTICOS ---

// 4) Crie uma função que receba um valor em reais e a cotação do dólar, e retorne o valor convertido.

/*
const dolar = 5.16;

const valorEmReais = Number(prompt("Qual o valor em reais?"));

function cotacao(valorEmReais, dolar) {
    let resultado = valorEmReais/dolar;
    return resultado;
}

console.log(`O resultado da conversão é $${cotacao(valorEmReais, dolar).toFixed(2)}`);
*/

// 5) Crie uma função que calcule o IMC (Índice de Massa Corporal).
//    Fórmula: IMC = peso / (altura * altura). Receba peso em kg e altura em metros.

/*
let peso = Number(prompt("Qual seu peso?"));
let altura = Number(prompt("Qual sua altura?"));

function calculaIMC() {
    let imc = peso / (altura * altura);
    return imc;
}

if (altura >= 1.78) {
    let altura2 = true;
}


const valorIMC = calculaIMC(peso, altura);

console.log(`Seu IMC é: ${valorIMC.toFixed(2)}`);
*/

// 6) Crie uma função que receba as 3 notas de um aluno e os respectivos pesos (2, 3, 5),
//    e retorne a média ponderada.

/*
const nota1 = Number(prompt("Qual é a primeira nota?"));
const nota2 = Number(prompt("Qual a segunda nota?"));
const nota3 = Number(prompt("Qual a terceira nota?"));

function notas(nota1, nota2, nota3) {
    let nota_p1 = nota1 * 2;
    let nota_p2 = nota2 * 3;
    let nota_p3 = nota3 * 5;

    let soma = nota_p1 + nota_p2 + nota_p3;
    let nota_pr = 2 + 3 + 5;

    return soma / nota_pr;
};

console.log(`A média ponderada é ${notas(nota1, nota2, nota3)}`);
*/

// 7) Crie uma função que receba um valor de salário e o percentual de aumento,
//    e retorne o novo salário.

/*
const valorDoSalario = Number(prompt("Qual o seu salário:"));
const percentualAumentoInput = prompt("Qual o percentual de aumento:");

let percentualFormatado = percentualAumentoInput.replace("%", "");
Number(percentualFormatado);


function calculaNovoSalario(salario, percentualAumento) {
    const aumento = salario * (percentualAumento/100);
    const novoSalario = salario + aumento;

    return novoSalario;
}

console.log(`O valor do novo salário é R$${calculaNovoSalario(valorDoSalario, percentualFormatado).toFixed(2)}`);
*/

// --- OPERADORES DE COMPARAÇÃO E LÓGICOS ---

// 8) Crie uma função que receba dois números e retorne o maior deles.
//    Se forem iguais, retorne "Os números são iguais".

/*

const numero1 = Number(prompt("Digite o primeiro número:"));
const numero2 = Number(prompt("Digite o segundo número:"));

function verificaNumeros(numero1, numero2) {
    if (numero1 > numero2) {
        return numero1;
    } else if (numero2 > numero1) {
        return numero2;
    } else {
        return `Os números ${numero1} e ${numero2} são iguais`;
    }
}

console.log(verificaNumeros(numero1, numero2));

*/

/*
// 9) Crie uma função que receba 3 números e retorne o maior dos três.
const numero1 = Number(prompt("Digite o primeiro número:"));
const numero2 = Number(prompt("Digite o segundo número:"));
const numero3 = Number(prompt("Digite o terceiro número:"));

function comparaNumeros(numero1, numero2, numero3) {
    if (numero1 > numero2 && numero1 > numero3) {
        return `O número ${numero1} é o maior`
    } else if(numero2 > numero1 && numero2 > numero3) {
        return `O número ${numero2} é o maior`;
    } else if(numero3 > numero2 && numero3 > numero1) {
        return `O número ${numero3} é o maior`;
    } else {
        return `Os números são iguais`
    }
};

console.log(comparaNumeros(numero1, numero2, numero3));
*/

// 10) Crie uma função que verifique se um ano é bissexto.
//     Regra: divisível por 4 E (não divisível por 100 OU divisível por 400).
//const ano = Number(prompt("Digite um ano:"));

/*
function verificaAnoBissexto(ano) {
    const resultado = ano % 4;
    if (resultado === 0 && (!(ano % 100) || ano % 400)) {
        return `O ano ${ano} é bissexto`;
    };
    return `O ano ${ano} não é bissexto`;
};

//console.log(verificaAnoBissexto(ano));

const numero1 = 11;

const comparacao = numero1 === 10 || numero1 < 20; 
console.log(comparacao);


// || valida se uma delas é verdadeira
if (numero1 < 10 || numero1 == 10 || (numero1 <= 10 && numero1 <= 20)) {
    console.log("Uma das condições é verdadeira");
} else {
    console.log("Todas as condições são falsas");
};

// && valida se todas as condições são verdadeiras
if (numero1 < 11  && numero1 > 5 && numero1 === 10) {
    console.log("Todas as condições são verdadeiras");
} else {
    console.log("Uma das condições é falsa");
}

*/


// --- IF / ELSE IF / ELSE ---

// 11) Crie uma função que receba o nome e a idade de uma pessoa e retorne se ela pode votar:
//     Menor de 16: "Não pode votar"
//     16 ou 17: "Voto opcional"
//     18 a 69: "Voto obrigatório"
//     70+: "Voto opcional"


// 12) Crie uma função "classificarTriangulo" que receba 3 lados e retorne:
//     "Equilátero" (3 lados iguais), "Isósceles" (2 iguais), "Escaleno" (todos diferentes).
//     Se algum lado for <= 0, retorne "Valores inválidos".


// 13) Crie uma função que receba o salário de uma pessoa e calcule o imposto:
//     Até R$1500: isento (0%)
//     De R$1500.01 a R$3000: 10%
//     De R$3000.01 a R$5000: 20%
//     Acima de R$5000: 30%
//     Retorne o valor do imposto.


// 14) Crie uma função que receba uma letra e diga se é vogal ou consoante.
//     Dica: use .toLowerCase() para converter para minúscula.


// --- OPERADOR TERNÁRIO ---

// 15) Use o operador ternário para verificar se uma pessoa é maior de idade (>= 18).
//     Exiba a mensagem adequada.


// 16) Crie uma variável "hora" (0-23). Use ternário para definir se é "Dia" (6-17) ou "Noite".


// --- FUNÇÕES ---

// 17) Crie uma função "calculadora" que receba dois números e uma operação (+, -, *, /)
//     e retorne o resultado. Se a operação for "/" e o segundo número for 0, retorne "Erro: divisão por zero".


// 18) Crie uma função que receba um valor de compra e retorne o valor com desconto:
//     Compra até R$100: sem desconto
//     R$100.01 a R$300: 10% de desconto
//     Acima de R$300: 20% de desconto
//     Exiba o valor original e o valor final com template literal.


// 19) Crie uma função que receba a distância em km e o tipo de veículo ("carro" ou "moto").
//     Calcule o valor da corrida:
//     Carro: R$3.50 por km + taxa fixa de R$5.00
//     Moto: R$2.00 por km + taxa fixa de R$3.00


// 20) Crie uma função "fichaAluno" que receba nome, nota1, nota2 e nota3.
//     A função deve calcular a média, determinar a situação (Aprovado >= 7, Recuperação >= 5, Reprovado < 5)
//     e retornar uma string formatada:
//     "Aluno: João | Média: 7.5 | Situação: Aprovado"

