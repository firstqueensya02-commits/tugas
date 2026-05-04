const prompt = require('prompt-sync')({sigint: true });
let d1 = Number(prompt('masukan d1 : '))
let d2 = Number(prompt('masukan d2 : '))

let luas = 1/2 * d1 * d2
let keliling = d1 * d2

console.log('===============')
console.log('   H A S I L   ')
console.log('---------------')

console.log(
    `Luas belahketupat\t: ${luas.toFixed(2)}
    kelilig belahketupat\t: ${luas.toFixed(2)}`)