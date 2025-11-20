let cuadrado1;
let cuadrado2;
let cuadrado3;
let lado1;
let lado2;
let lado3;  

lado1 = 4;
lado2 = 6;
lado3 = 10;

cuadrado1 = lado1 * lado1;
cuadrado2 = lado2 * lado2;
cuadrado3 = lado3 * lado3;

if (cuadrado1==cuadrado2 && cuadrado1==cuadrado3){
    console.log("Los tres cuadrados son iguales");
} else if (cuadrado1>=cuadrado2 && cuadrado1>=cuadrado3){
    console.log("El cuadrado mayor es el 1 con area: " + cuadrado1);
} else if (cuadrado2>=cuadrado1 && cuadrado2>=cuadrado3){
    console.log("El cuadrado mayor es el 2 con area: " + cuadrado2);
} else {
    console.log("El cuadrado mayor es el 3 con area: " + cuadrado3);
}

