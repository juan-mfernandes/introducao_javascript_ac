# Introdução ao JavaScript

Repositório com o conteúdo e exercícios do curso de Introdução ao JavaScript — Aceleração de Carreiras.

---

## 📁 Estrutura do Projeto

```
introducao_javascript/
├── aula1/          # JavaScript no navegador
├── aula1_node/     # JavaScript no Node.js
├── aula2/          # Revisão, operadores e exercícios
├── aula3/          # Objetos e Arrays (teoria)
├── aula4/          # Objetos e Arrays (prática)
├── aula5/          # Exercícios de for e classes
├── aula6/          # For, classes e manipulação do DOM
├── aula7/          # Projeto: Sistema de Mercado (POO)
└── README.md
```

---

## Aula 1 — JavaScript no Navegador
Primeiros passos com JavaScript integrado ao HTML. Manipulação de elementos do DOM com `getElementById`, criação de funções básicas (soma, subtração, multiplicação) e uso de template literals.

**Arquivos:** `index.html`, `js/scripts.js`

## Aula 1 (Node) — JavaScript no Node.js
Introdução ao JavaScript fora do navegador usando Node.js. Criação de uma calculadora via terminal com `prompt-sync`, uso de funções com parâmetros, módulos (`require`/`export`), operadores de comparação (`==` vs `===`) e estruturas condicionais (`if`/`else`).

**Arquivos:** `index.js`, `verificaIdade.js`

## Aula 2 — Revisão: Variáveis, Operadores e Funções
Revisão dos conceitos da aula 1 com aprofundamento em:
- Tipos de variáveis (`const`, `let`)
- Operadores aritméticos, de atribuição, comparação, lógicos e ternário
- Estruturas condicionais (`if` / `else if` / `else`)
- Funções com retorno
- Lista de 20 exercícios práticos cobrindo: template literals, conversão de moeda, cálculo de IMC, média ponderada, aumento salarial, classificação de triângulos, cálculo de imposto e mais.

**Arquivos:** `index.html`, `review.js`, `exercicios_individuais.js`

## Aula 3 — Objetos e Arrays (Teoria)
Apresentação teórica dos conceitos de objetos e arrays em JavaScript, incluindo os principais métodos:
- **Objetos:** `Object.keys()`, `Object.values()`
- **Arrays:** `map()`, `filter()`, `find()`, `findIndex()`, `push()`, `pop()`, `unshift()`, `shift()`, `splice()`
- Lista de 20 exercícios propostos (objetos e arrays).

**Arquivos:** `index.js`, `exercicios.js`

## Aula 4 — Objetos e Arrays (Prática)
Aplicação prática dos conceitos da aula 3 com exemplos reais:
- Criação e manipulação de objetos (adicionar, alterar, deletar propriedades)
- Uso de `Object.keys()` e `Object.values()`
- Arrays de objetos com `filter()`, `find()`, `findIndex()`, `map()`
- Métodos de adição/remoção: `push()`, `pop()`, `unshift()`, `shift()`, `splice()`
- Introdução a funções arrow (`=>`)
- Exercícios resolvidos e propostos.

**Arquivos:** `index.js`, `exercicios_aula04.js`

## Aula 5 — Exercícios: Laços de Repetição e Classes
Lista de 20 exercícios para praticar:
- **Exercícios 1–10:** Laço `for` (contagem, números pares, soma, percorrer arrays, tabuada, maior número, contagem regressiva)
- **Exercícios 11–20:** Classes (Animal, Pessoa, Calculadora, Produto, Carro, ContaBancaria, Aluno, Retângulo)

**Arquivos:** `index.js`, `exercicios_aula05.js`

## Aula 6 — Laços de Repetição, Classes e DOM
Conteúdo completo sobre `for` e classes com exemplos práticos:
- **For:** contagem, números pares, contagem regressiva, percorrer arrays, soma de valores, tabuada
- **Classes:** `Pessoa`, `ContaBancaria` (depositar, sacar, ver saldo), `Turma` (adicionar alunos, listar)
- **DOM:** manipulação de HTML com JavaScript (título dinâmico, `<select>` preenchido via loop)
- Introdução a objetos literais vs classes
- Lista de 20 exercícios propostos.

**Arquivos:** `index.html`, `style.css`, `index.js`, `index2.js`, `exercicios_aula06.js`

## Aula 7 — Projeto: Sistema de Mercado (POO)
Projeto final aplicando Programação Orientada a Objetos. Simulação de um sistema de mercado via terminal com menu interativo:
- **Classe `Produto`:** nome e preço, com método de descrição
- **Classe `Carrinho`:** adicionar/remover produtos, listar itens, calcular total, esvaziar carrinho
- **Classe `Mercado`:** cadastro de produtos, menu interativo, adicionar/remover do carrinho, finalizar compra com recibo formatado
- Uso de `prompt-sync` para interação com o usuário

**Funcionalidades previstas (não implementadas):** Método de Pagamento, Estacionamento, Cupom de Desconto.

**Arquivos:** `index.js`, `Mercado.js`, `Produtos.js`, `Carrinho.js`

---

## 🚀 Como Executar

```bash
# Aulas com Node.js (aula1_node, aula2, aula4, aula7)
cd aula7
npm install
node index.js

# Aulas com HTML (aula1, aula2, aula6)
# Abrir o arquivo index.html no navegador
```