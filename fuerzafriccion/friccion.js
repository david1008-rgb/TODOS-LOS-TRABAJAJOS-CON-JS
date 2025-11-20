let mass = 120; // masa en kg
let gravity = 9.81; // aceleración debida a la gravedad en m/s²
let frictionCoeficient = 0.3; // coeficiente de fricción

let normalForce = mass * gravity; // fuerza normal en N
let frictionForce = frictionCoeficient * normalForce; // fuerza de fricción en N

if (frictionForce > 50) {
    console.log("La friccion es alta con: " + frictionForce.toFixed(2) + " N");
}
else {
    console.log("La friccion es baja con: " + frictionForce.toFixed(2) + " N");
}
