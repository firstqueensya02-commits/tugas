const prompt = require('prompt-sync')({ sigint: true });


let alas = Number(prompt('Masukkan alas segitiga : '));
let tinggiSegitiga = Number(prompt('Masukkan tinggi segitiga : '));
let tinggiPrisma = Number(prompt('Masukkan tinggi prisma : '));


let luasAlas = 0.5 * alas * tinggiSegitiga;

let volume = luasAlas * tinggiPrisma;

let sisiA = Number(prompt('Masukkan sisi A segitiga : '));
let sisiB = Number(prompt('Masukkan sisi B segitiga : '));
let sisiC = Number(prompt('Masukkan sisi C segitiga : '));

let kelilingAlas = sisiA + sisiB + sisiC;
let luasPermukaan = (2 * luasAlas) + (kelilingAlas * tinggiPrisma);

console.log('===============');
console.log('   H A S I L   ');
console.log('---------------');

console.log(
`volume\t\t : ${volume.toFixed(2)}
luas permukaan : ${luasPermukaan.toFixed(2)}`
);