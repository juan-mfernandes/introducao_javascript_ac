const Carrinho = require("./Carrinho");
const Produto = require("./Produtos");
const Prompt = require("prompt-sync")();

class Mercado {
    constructor(
        nome
    ) {
        this.nome = nome,
        this.produtos = [],
        this.carrinhoDeCompras = new Carrinho()
    }

    cadastarProduto(nome, preco) {
        const produto = new Produto(nome, preco);
        this.produtos.push(produto);
        return;
    };

    listarProdutos() { 
        console.log("\n========== PRODUTOS DISPONÍVEIS ==========");
        for (let i = 0; i < this.produtos.length; i++) {
            console.log(`  ${i + 1}. ${this.produtos[i].nome}`);
        }
        console.log("===============================================");
    };

    adicionarProdutosAoCarrinho(produto, quantidade) {
        this.listarProdutos();
        const escolhaUsuario = Number(Prompt("Escolha o número do produto: "));
    
        if(escolhaUsuario <= 0 || escolhaUsuario > this.produtos.length || !Number(escolhaUsuario)) {
            console.log("Opção inválida!");
            return;
        }

        const produtoEscolhido = this.produtos[escolhaUsuario - 1];
        const quantidadeEscolha = Number(Prompt("Digite a quantidade: "));

        if(quantidadeEscolha <= 0) {
            console.log("Quantidade Inválida!");
            return;
        };

        quantidade = quantidadeEscolha;
        this.carrinhoDeCompras.adicionar(produtoEscolhido, quantidade);
        return;
    };

    removerProdutosCarrinho(produto) {
        this.carrinhoDeCompras.listar();
        const produtoEscolhido = Number(Prompt("\nEscolha o produto para excluir: "));

        if(produtoEscolhido <= 0 || produtoEscolhido > this.produtos.length) {
            console.log("Opção inválida!");
            return;
        }
        const produtoSelecionado = this.carrinhoDeCompras.itens[produtoEscolhido - 1];

        produto = produtoSelecionado.produto
        this.carrinhoDeCompras.remover(produto);
        return
    };

    finalizarCompra() {
        if (this.carrinhoDeCompras.carrinhoVazio() ==! false) {
            console.log(`Seu carrinho está vazio, não é possível finalizar a compra.`);
            return;
        }
        console.log("\n");
        console.log("╔════════════════════════════════════════╗");
        console.log("║            RECIBO DE COMPRA            ║");
        console.log(`║              ${this.nome}               ║`);
        console.log("╠════════════════════════════════════════╣");

        for(let i=0; i < this.carrinhoDeCompras.itens.length; i++) {
            let item = this.carrinhoDeCompras.itens[i];
            let subTotal = item.produto.preco * item.quantidade;
            
            console.log(`${item.produto.nome} x ${item.quantidade} ......... R$ ${subTotal.toFixed(2)}`);
            
        };

        console.log("╠════════════════════════════════════════╣");
        console.log(`                      TOTAL: R$ ${this.carrinhoDeCompras.calcularTotal().toFixed(2)}`);
        console.log("╠════════════════════════════════════════╣");
        console.log("║Obrigado pela preferência! Volte sempre!║");
        console.log("╚════════════════════════════════════════╝");
        return;
    }

    exibirMenu(){
        console.log("\n═════════════════════════════════════")
        console.log("1. Listar Produtos");
        console.log("2. Adicionar Produtos ao Carrinho");
        console.log("3. Remover Produtos do Carrinho");
        console.log("4. Ver Carrinho");
        console.log("5. Finzalizar Compra");
        console.log("0. Sair");
        console.log("═════════════════════════════════════\n")
        return;
    }

    iniciar() {
        let opcao = -1;

        while(opcao !== 0) {
            this.exibirMenu();
            opcao = Number(Prompt("\nDigite uma opção: "));
            switch(opcao) {
                case 1:
                    this.listarProdutos()
                    break;
                case 2: 
                    this.adicionarProdutosAoCarrinho()
                    break;
                case 3:
                    this.removerProdutosCarrinho();
                    break;
                case 4:
                    this.carrinhoDeCompras.listar();
                    break
                case 5:
                    this.finalizarCompra();
                    opcao = 0;
                    break;
                case 0:
                    console.log("Até logo!");
                    break;
                default:
                    console.log("Opção inválida!");
                    break;
            }
        }

    }
    
}

module.exports = Mercado;