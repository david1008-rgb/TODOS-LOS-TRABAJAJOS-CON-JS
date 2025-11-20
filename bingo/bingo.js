/*
   *Bingo
   *Autor:jose david
   *Fecha: 30 de sep 2025
*/
let carton = " B|I|N|G|O ";
let bingo = [];
let numberOne;
let numberTwo;
let result;

console.log(carton)

for (numberOne = 1; numberOne <= 5; numberOne++) {
    let row = [];
    
    for (numberTwo = 1; numberTwo <= 5; numberTwo++) {
        result = (2 * numberOne) + (10 * (numberTwo - 1));
        row.push(result);
    }
    
    bingo.push(row);
}
console.log(bingo)
console.table(bingo)

console.log("I")
let f = []
for (let t = 0;t < 5; t++){
f.push(bingo[0][t]);
}

for (let t = 1;t < 5; t++){
f.push(bingo[t][2]);
}

for (let t = 0;t < 5; t++){
f.push(bingo[4][t]);
}
console.log(f);

console.log("l")
let l = []
for (let t = 0;t < 5; t++){
l.push(bingo[t][0]);
}

for (let t = 1;t <3 ; t++){
l.push(bingo[4][t]);
}

console.log(l);



console.log("J")
let h = []
for (let t = 0;t < 5; t++){
h.push(bingo[t][4]);
}

for (let t = 2;t <4 ; t++){
h.push(bingo[4][t]);
}

console.log(h);



console.log("X");
let k = []
for (let t = 0; t < 5; t++) {
  k.push(bingo[t][t]);
}


for (let t = 0; t < 5; t++) {
  
if (t !== 2) {
    k.push(bingo[t][4 - t]);
  }
}

console.log(k);



console.log("b");
let b = [];

for (let t = 0; t < 5; t++) {
  b.push(bingo[t][0]);
}

console.log(b);



console.log("i");
let j = [];

for (let t = 0; t < 5; t++) {
  j.push(bingo[t][1]); 
}

console.log(j);




console.log("n");
let z = [];

for (let t = 0; t < 5; t++) {
  z.push(bingo[t][2]);
}

console.log(z);




console.log("g");
let v = [];

for (let t = 0; t < 5; t++) {
  v.push(bingo[t][3]);
}

console.log(v);




console.log("o");
let y = [];

for (let t = 0; t < 5; t++) {
  y.push(bingo[t][4]);
}

console.log(y);





