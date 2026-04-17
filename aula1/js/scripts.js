// Exemplo de manipulação de tag h1
document.getElementById("title").innerHTML = 'Nome do Aluno:';

// funções de soma 
let number1 = 5;
let number2 = 2;

let primeiroNome = "Luiz";
let segundoNome = "Fernandes";

let nomeCompleto;

// Funções de cálculos
function funcaoDeSoma() {
    let resultado = number1 * number2;
    return resultado;
};

function criarNomeCompleto() {
    nomeCompleto = `Nome completo: ${primeiroNome} ${segundoNome};`
    return nomeCompleto;
}

document.getElementById("nomeDoAluno").innerHTML = criarNomeCompleto();

function funcaoDeSubtracao() {
    let resultado = number1 - number2;
    return resultado;
};

function funcaoDeMultiplicacao() {
    let resultado = number1 * number2;
    return resultado;
};

let nome = 'joao';

// concatenando variaveis
console.log(`Resultado da soma: ${funcaoDeSoma()} \n Resultado da substração: ${funcaoDeSubtracao()} \n Resultado da Multiplicação: ${funcaoDeMultiplicacao()}`);
