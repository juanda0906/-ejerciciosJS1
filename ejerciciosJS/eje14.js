// traigo la libreria
const prompt = require('prompt-sync')();

// pido el numero
let num = Number(prompt("Ingresa un número entero: "));

// primero reviso si es mayor a 30 o negativo
if (num >= 30 || num < 0) {
    // el || significa O, con una condicion que se cumpla es suficiente
    console.log("El número es 30 o mayor, o es negativo");
} else if (num === 0) {
    console.log("Cero");
} else if (num === 1) {
    console.log("Unidad");
} else {
    // reviso si es primo
    let esPrimo = true;
    for (let i = 2; i < num; i++) {
        // si encuentro un divisor ya no es primo
        if (num % i === 0) {
            esPrimo = false;
            break;
        }
    }

    // reviso si es potencia de 2
    let esPotenciaDe2 = (num & (num - 1)) === 0;

    if (esPrimo) {
        console.log("El número es PRIMO");
    } else if (esPotenciaDe2) {
        console.log("El número es POTENCIA DE 2");
    } else {
        // si no es primo ni potencia de 2 es compuesto
        console.log("El número es COMPUESTO");
    }
}