const prompt = require('prompt-sync')({ sigint: true });

let r = Number(prompt('Masukkan jari-jari bola : '));

let volume = (4/3) * Math.PI * Math.pow(r, 3);
let luasPermukaan = 4 * Math.PI * Math.pow(r, 2);

console.log('===============');
console.log('   H A S I L   ');
console.log('---------------');

console.log(
`volume\t\t : ${volume.toFixed(2)}
luas permukaan : ${luasPermukaan.toFixed(2)}`
);