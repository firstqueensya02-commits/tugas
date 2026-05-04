const prompt = require('prompt-sync')({sigint: true });
let jarijari = Number(prompt('masukan jari jari : '))
let luas = 3.14 * jarijari

let keliling = 2 * 3.14 * jarijari
console.log('===============')
console.log('   H A S I L   ')
console.log('---------------')

console.log(
    `Luas lingkaran\t : ${luas.toFixed(2)}
    keliling lingkaran\t : ${keliling.toFixed(2)} `)