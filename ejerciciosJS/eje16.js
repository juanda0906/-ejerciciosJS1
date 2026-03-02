// traigo la libreria
const prompt = require('prompt-sync')();

// pido el mes y el año
let mes = Number(prompt("Ingresa el número del mes (1-12): "));
let anio = Number(prompt("Ingresa el año: "));

// reviso cuantos dias tiene el mes
if (mes === 2) {
    // febrero es especial
    if (anio % 4 === 0) {
        // año bisiesto, febrero tiene 29
        console.log("El mes tiene 29 días (año bisiesto)");
    } else {
        // año normal, febrero tiene 28
        console.log("El mes tiene 28 días");
    }
} else if (mes === 4 || mes === 6 || mes === 9 || mes === 11) {
    // abril, junio, septiembre y noviembre tienen 30
    console.log("El mes tiene 30 días");
} else if (mes >= 1 && mes <= 12) {
    // los demas meses tienen 31
    console.log("El mes tiene 31 días");
} else {
    // numero de mes invalido
    console.log("Mes inválido");
}