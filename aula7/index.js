// Mercado = Classe

// Produtos = Classe

// CarrinhoDeCompras = Classe

// MetodoDePagamento = Classe

// Estacionamento = Não implementado

// Cupom de Desconto = Não Implementado

const Mercado = require("./Mercado.js");
const mercado = new Mercado("Mercado Aceleração");

mercado.cadastarProduto("Arroz 5kg", 25.00);
mercado.cadastarProduto("Feijão 1kg", 20.00);
mercado.cadastarProduto("Macarrão 300g", 5.99);
mercado.cadastarProduto("Monster 450ml", 12.00);
mercado.cadastarProduto("Coca Cola 2L", 12.00);

mercado.iniciar();
