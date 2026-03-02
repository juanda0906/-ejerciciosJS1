// traigo la libreria para pedir datos
const prompt = require('prompt-sync')();

// pido los dos numeros
let num1 = Number(prompt("Ingresa el primer número: "));
let num2 = Number(prompt("Ingresa el segundo número: "));

// comparo cual es mayor
if (num1 > num2) {
    // num1 gano
    console.log("El número mayor es: " + num1);
} else if (num2 > num1) {
    // num2 gano
    console.log("El número mayor es: " + num2);
} else {
    // ninguno gano, son iguales
    console.log("Los dos números son iguales: " + num1);
}