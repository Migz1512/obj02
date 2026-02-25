class Cubo{
    constructor(aresta = 1, cor = 'roxo'){
        this.aresta = aresta
        this.cor = cor
    }

    // Cálculo do volume do cubo 
    calcularVolume(){
        return this.aresta * this.aresta * this.aresta
    }

    // calculo da área lateral
    calcularAreaLateral(){
        return 4 * this.aresta * this.aresta 
    }
    // Cálculo d area total do cubo
    calcularAreaTotal(){
        return 6 * this.aresta * this.aresta
    }
}
module.exports = Cubo