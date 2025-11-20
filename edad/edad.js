let edad1;
let edad2;
let edad3;
let fechaActual;
let añoNacimiento1;
let añoNacimiento2;
let añoNacimiento3;

fechaActual = 2024;
añoNacimiento1 = 1990;
añoNacimiento2 = 1985;
añoNacimiento3 = 2000;

edad1 = fechaActual - añoNacimiento1;
edad2 = fechaActual - añoNacimiento2;
edad3 = fechaActual - añoNacimiento3;

if (edad1>18){
    console.log("La persona 1 es mayor de edad con: " + edad1 + " años");
}
else {
    console.log("La persona 1 es menor de edad con: " + edad1 + " años");
}
if (edad2>18){
    console.log("La persona 2 es mayor de edad con: " + edad2 + " años");
}
else {
    console.log("La persona 2 es menor de edad con: " + edad2 + " años");
}
if (edad3>18){
    console.log("La persona 3 es mayor de edad con: " + edad3 + " años");
}
else {
    console.log("La persona 3 es menor de edad con: " + edad3 + " años");
}

prom = (edad1 + edad2 + edad3) / 3;
if (prom>=18){
    console.log("El promedio de edades es mayor de edad con: " + prom + " años");
}
