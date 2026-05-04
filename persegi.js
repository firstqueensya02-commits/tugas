const prompt = require("prompt-sync")({ sigint: true });

let sisi = Number(prompt('Masukan sisi : '));
let luas = sisi ** 2;
let keliling = 4 * sisi;

console.log("===============");
console.log("     HASIL     ");
console.log("---------------");

console.log(
`Luas\t\t: ${luas.toFixed(2)}
Keliling Persegi\t: ${keliling.toFixed(2)}`
);