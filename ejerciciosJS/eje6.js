// traigo la libreria
const prompt = require('prompt-sync')();

// pido el peso del alumno
let peso = Number(prompt("Ingresa el peso del alumno en kg: "));

// clasifico en cual grupo entra segun el peso
if (peso < 40) {
    // grupo 1
    console.log("El alumno está en el grupo de: menos de 40 kg");
} else if (peso >= 40 && peso <= 50) {
    // grupo 2, debe ser mayor o igual a 40 Y menor o igual a 50
    console.log("El alumno está en el grupo de: entre 40 y 50 kg");
} else if (peso > 50 && peso < 60) {
    // grupo 3
    console.log("El alumno está en el grupo de: más de 50 kg y menos de 60 kg");
} else {
    // grupo 4, todos los que pesan 60 o mas
    console.log("El alumno está en el grupo de: 60 kg o más");
}