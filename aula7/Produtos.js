class Produto{
    constructor(nome, preco) {
        this.nome = nome,
        this.preco = preco
    }

    descricao() {
        return console.log(`Produto ${this.nome}, Preco: R$${this.preco}`);
    }
}

module.exports = Produto;