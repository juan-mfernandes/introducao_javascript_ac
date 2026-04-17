class Carrinho {
    constructor() {
        this.itens = [];
    }

    adicionar(produto, quantidade) {
        const produtoExistente = this.itens.find( (item) => item.produto.nome === produto.nome );

        if (produtoExistente) {
            produtoExistente.quantidade += quantidade;
            console.log(`\n Quantidade de "${produto.nome}" atualizada para ${produtoExistente.quantidade}.`);
            return;
        } else {

            this.itens.push({produto, quantidade});
            console.log(`\n${quantidade} unidades do produto ${produto.nome} adicionado ao carrinho.`);
            return;
        }
    }

    remover(produto) {
        if(this.carrinhoVazio()) return;

        const produtoExistente = this.itens.find( (item) => item.produto.nome === produto.nome );
        if(!produtoExistente) {
            console.log(`O produto não está no carrinho.`);
            return;
        };
        
        const indexProduto = this.itens.findIndex( (item) => { item.produto.nome === produtoExistente.nome } );
        const produtoRemovido = this.itens.splice((indexProduto - 1), 1);
        console.log(`\nO produto ${produtoRemovido[0].produto.nome} foi removido do carrinho`);
        return;
    }

    listar() {
        this.carrinhoVazio();
        for(let i=0; i < this.itens.length; i++) {
            console.log(`\nProduto ${i + 1}: ${this.itens[i].produto.nome} | Preço: ${this.itens[i].produto.preco.toFixed(2)} | Quantidade: ${this.itens[i].quantidade}`);
            if(i === this.itens.length -1) {
                console.log(`\n ════════════════════════ Total: R$${this.calcularTotal().toFixed(2)}`);
            };
        };
    };

    carrinhoVazio() {
        if (this.itens.length === 0) {
            console.log("Seu carrinho está vazio");
            return true;
        }
        return false;
    };

    esvaziarCarrinho() {
        this.carrinhoVazio();
        this.itens = [];
        console.log(`Carrinho esvaziado com sucesso!`);
        return;
    };

    calcularTotal() {
        let total = 0;
        for(let i = 0; i < this.itens.length; i++) {
            total += this.itens[i].produto.preco * this.itens[i].quantidade; 
        }
        return total;
    };

}

module.exports = Carrinho;