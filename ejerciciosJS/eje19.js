// traigo la libreria
const prompt = require('prompt-sync')();

// pido los dos numeros
let num1 = Number(prompt("Ingresa el primer número: "));
let num2 = Number(prompt("Ingresa el segundo número: "));

// pido la operacion, sin Number() porque es un simbolo
let operacion = prompt("Ingresa la operación (+, -, *, /, %): ");

// segun el simbolo hago la operacion
if (operacion === '+') {
    console.log("Resultado: " + (num1 + num2));
} else if (operacion === '-') {
    console.log("Resultado: " + (num1 - num2));
} else if (operacion === '*') {
    console.log("Resultado: " + (num1 * num2));
} else if (operacion === '/') {
    // verifico que no divida entre 0
    if (num2 === 0) {
        console.log("No se puede dividir entre 0");
    } else {
        console.log("Resultado: " + (num1 / num2));
    }
} else if (operacion === '%') {
    // el % da el residuo de la division
    console.log("Resultado: " + (num1 % num2));
} else {
    // simbolo que no existe
    console.log("Operación inválida");
}