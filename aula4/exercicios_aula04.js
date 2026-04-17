// =============================================
// EXERCÍCIOS - OBJETOS E ARRAYS EM JAVASCRIPT
// =============================================

// ----- OBJETOS -----

// Exercício 1: Crie um objeto chamado "pessoa" com as propriedades: nome, idade e cidade.

const pessoa = {
    nome: "João",
    idade: 19,
    cidade: "Campo Mourão"
};

// Exercício 2: Acesse e exiba no console o nome da pessoa criada no exercício 1.
console.log(pessoa.nome);

// Exercício 3: Adicione a propriedade "profissao" ao objeto pessoa.
pessoa.profissao = "Programador";
console.log(`A profissão do ${pessoa.nome} é: ${pessoa.profissao}`);

// Exercício 4: Altere a idade da pessoa para 30.
pessoa.idade = 30;
console.log(`Idade alterada para ${pessoa.idade} anos`);

// Exercício 5: Remova a propriedade "cidade" do objeto pessoa usando delete.
delete pessoa.cidade;
console.log(pessoa);

// Exercício 6: Crie um objeto "carro" com: marca, modelo e ano. Exiba todas as chaves do objeto usando Object.keys().
const carro = {
    marca: "Kaoa Cherry",
    modelo: "Tiggo X5",
    ano: 2026,
    quilometragem: 0,
    acelerar() {console.log("Acelerou!")}
};

console.log(Object.keys(carro));

// Exercício 7: Crie um objeto "produto" com: nome, preco e quantidade. Exiba todos os valores usando Object.values().


// Exercício 8: Crie um objeto "aluno" com: nome, nota1 e nota2. Crie uma função que receba o objeto e retorne a média das notas.


// Exercício 9: Crie um objeto "endereco" com: rua, numero e bairro. Use um for...in para exibir cada propriedade e seu valor.


// Exercício 10: Crie um objeto "filme" com: titulo, diretor e anoLancamento. Verifique se o objeto possui a propriedade "genero" usando hasOwnProperty.


// ----- ARRAYS -----

// Exercício 11: Crie um array chamado "frutas" com 5 frutas e exiba no console.


// Exercício 12: Acesse e exiba o terceiro elemento do array frutas.


// Exercício 13: Adicione uma fruta no final do array usando push().


// Exercício 14: Remova o último elemento do array usando pop() e exiba o elemento removido.


// Exercício 15: Adicione uma fruta no início do array usando unshift().


// Exercício 16: Crie um array "numeros" com os valores [10, 20, 30, 40, 50]. Use um for para exibir cada elemento.


// Exercício 17: Usando o array "numeros", utilize o método indexOf() para encontrar a posição do valor 30.


// Exercício 18: Crie um array "notas" com [7, 8.5, 6, 9, 10]. Use um for para calcular a soma de todas as notas e exiba a média.


// Exercício 19: Crie um array "nomes" com 4 nomes. Use o método includes() para verificar se "Ana" está no array.


// Exercício 20: Crie um array "cores" com ["vermelho", "azul", "verde"]. Use splice() para substituir "azul" por "amarelo" e exiba o array resultante.
