// traigo la libreria
const prompt = require('prompt-sync')();

// pido los tres numeros
let num1 = Number(prompt("Ingresa el primer número: "));
let num2 = Number(prompt("Ingresa el segundo número: "));
let num3 = Number(prompt("Ingresa el tercer número: "));

// comparo cual es mayor, el && significa que las dos condiciones deben cumplirse
if (num1 > num2 && num1 > num3) {
    // num1 es mayor que los otros dos
    console.log("El número mayor es: " + num1);
} else if (num2 > num1 && num2 > num3) {
    // num2 es mayor que los otros dos
    console.log("El número mayor es: " + num2);
} else if (num3 > num1 && num3 > num2) {
    // num3 es mayor que los otros dos
    console.log("El número mayor es: " + num3);
} else {
    // hay numeros iguales
    console.log("Algunos números son iguales");
}