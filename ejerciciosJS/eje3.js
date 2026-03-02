// traigo la libreria
const prompt = require('prompt-sync')();

// pido la nota
let nota = Number(prompt("Ingresa la nota: "));

// reviso si es mayor o menor a 100
if (nota > 100) {
    // es alta
    console.log("Alta");
} else if (nota < 100) {
    // es baja
    console.log("Baja");
} else {
    // es exactamente 100
    console.log("La nota es exactamente 100");
}