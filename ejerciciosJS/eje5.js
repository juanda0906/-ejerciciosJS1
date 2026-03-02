// traigo la libreria
const prompt = require('prompt-sync')();

// pido el dia, mes y año
let dia = Number(prompt("Ingresa el día: "));
let mes = Number(prompt("Ingresa el mes (1-12): "));
let anio = Number(prompt("Ingresa el año: "));

// variable para guardar cuantos dias tiene el mes
let diasEnMes;

// febrero es especial porque puede tener 28 o 29 dias
if (mes === 2) {
    // si el año es divisible entre 4 es bisiesto
    if (anio % 4 === 0) {
        diasEnMes = 29;
    } else {
        diasEnMes = 28;
    }
} else if (mes === 4 || mes === 6 || mes === 9 || mes === 11) {
    // abril, junio, septiembre y noviembre tienen 30 dias
    diasEnMes = 30;
} else {
    // los demas meses tienen 31 dias
    diasEnMes = 31;
}

// calculo el dia siguiente
if (dia < diasEnMes) {
    // si no es el ultimo dia del mes solo sumo 1
    dia = dia + 1;
} else if (mes < 12) {
    // si es el ultimo dia del mes paso al siguiente mes
    dia = 1;
    mes = mes + 1;
} else {
    // si es 31 de diciembre paso al siguiente año
    dia = 1;
    mes = 1;
    anio = anio + 1;
}

// muestro la fecha siguiente
console.log("La fecha del día siguiente es: " + dia + "/" + mes + "/" + anio);