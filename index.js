const Cubo = require('./models/Cubo')

const cubo = new Cubo(2, 'azul')
console.log(cubo)

let volume = cubo.calcularVolume
console.log(`O volume do cubo de aresta = ${cubo.aresta} é : ${volume.toFixed(2)}`)

let areaL = cubo.calcularAreaLateral()
console.log(`A área lateral do cubo é: ${areaL.toFixed(2)}`)

let areaTotal = cubo.calcularAreaTotal()
console.log(`A area total do cubo é ${areaTotal.toFixed(2)}`)