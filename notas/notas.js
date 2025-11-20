let nota1;
let nota2;
let nota3;
let porcentaje1;
let porcentaje2;
let porcentaje3;
let promedioFinal;

nota1 = 5.0;
nota2 = 3.0;
nota3 = 1.0;

porcentaje1 = nota1 * 0.2;
porcentaje2 = nota2 * 0.35;
porcentaje3 = nota3 * 0.45;

promedioFinal = porcentaje1 + porcentaje2 + porcentaje3;

if (promedioFinal >= 4.5) {
    console.log("Es una nota superior : " + promedioFinal);

} else if (promedioFinal >= 4.5 && promedioFinal < 3.5) {
    console.log("Es una nota buena : " + promedioFinal);
}

else if (promedioFinal >= 3.0 && promedioFinal < 2.5) {
    console.log("Es una nota media : " + promedioFinal);
}

else {
    console.log("Es una nota mala : " + promedioFinal);
}



