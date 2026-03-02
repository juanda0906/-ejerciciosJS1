// traigo la libreria
const prompt = require('prompt-sync')();

// pido el numero
let numero = Number(prompt("Ingresa un número: "));

// el % me da el residuo de dividir entre 2
// si el residuo es 0 es par
if (numero % 2 === 0) {
    console.log("El número " + numero + " es PAR");
} else {
    // si no es par, es impar
    console.log("El número " + numero + " es IMPAR");
}