// traigo la libreria
const prompt = require('prompt-sync')();

// pido los dos numeros
let num1 = Number(prompt("Ingresa el primer número: "));
let num2 = Number(prompt("Ingresa el segundo número: "));

// busco el menor, es igual al ejercicio 1 pero al reves
if (num1 < num2) {
    console.log("El número menor es: " + num1);
} else if (num2 < num1) {
    console.log("El número menor es: " + num2);
} else {
    // son iguales
    console.log("Los dos números son iguales: " + num1);
}