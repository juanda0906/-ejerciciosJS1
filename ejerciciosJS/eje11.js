// traigo la libreria
const prompt = require('prompt-sync')();

// pido el angulo
let angulo = Number(prompt("Ingresa el ángulo en grados: "));

// comparo con 90 grados
if (angulo < 90) {
    console.log("El ángulo es AGUDO");
} else if (angulo === 90) {
    // exactamente 90 es recto
    console.log("El ángulo es RECTO");
} else {
    // mayor de 90 es obtuso
    console.log("El ángulo es OBTUSO");
}