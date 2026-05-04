const prompt = require('prompt-sync')({ sigint: true });

let r = Number(prompt('Masukkan jari-jari : '));
let t = Number(prompt('Masukkan tinggi : '));

let volume = 3.14 * r * r * t;
let luasPermukaan = 2 * 3.14 * r * (r + t);

console.log('===============');
console.log('   H A S I L   ');
console.log('---------------');

console.log(
`volume\t\t : ${volume.toFixed(2)}
luas permukaan : ${luasPermukaan.toFixed(2)}`
);