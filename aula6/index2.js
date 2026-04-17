// for()
// for(let i=0; i <= 10; i++) {
//     if(i < 10) {
//         console.log(`${i},`);
//     } else {
//         console.log(`${i}`);
//     };
// };

const nomes = ['João', 'Luiz', 'Julia', 'Thayla', 'Brendo', 'Gustavo'];

const produtos = ['Banana', 'Tomate', 'Melancia', 'Cenoura', 'Maçã'];

const numeros = [0, 47, 58, 63, 21, 45];
console.log(nomes)

const tituloPagina = "Aceleração de Carreiras";
document.getElementById("titulo-pagina").innerHTML = tituloPagina;

const dataDeHoje = new Date();
const ano = dataDeHoje.getFullYear();
// console.log(dataDeHoje);
// console.log(`Ano: ${ano}`)

for(let i = 0; i < produtos.length; i++) {
    document.getElementById("selecao").innerHTML += `<option>${produtos[i]}</option>`;
};

// for(let i=0; i < nomes.length; i++) {
//     console.log(nomes[i]);
// };


// classes
const carro = {
    modelo: "Gol",
    marca: "Volkswagem",
    placa: "SKA-2134",
    ano: 2018,
    buzina() {console.log("Biiiiiii")}
};

class Carro {
    constructor(modelo, marca, placa, ano) {
        this.modelo = modelo,
        this.marca = marca,
        this.placa = placa,
        this.ano = ano
    };

    getModelo() {
        return this.modelo;
    };

    getMarca() {
        return this.marca;
    };
};

const carro1 = new Carro("Camaro", "Chevrolet", "TSX-6748", 2025);
const carro2 = new Carro("Fusca", "Volkswagem", "SAP-5258", 1978);
console.log(`A marca do carro ${carro1.getModelo()} é ${carro1.getMarca()}`);
console.log(`A marca do carro ${carro2.getModelo()} é ${carro2.getMarca()}`);


