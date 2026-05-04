const prompt = require('prompt-sync')({sigint: true });
let d1 = Number(prompt('masukan d1 : '))
let d2 = Number(prompt('masukan d2 : '))

let luas = 1/2 * d1 * d2
let keliling = 2 * d1 + d2 + (Math.sqrt(Math.pow(d1, 2) + Math.pow(d2, 2)))

console.log('===============')
console.log('   H A S I L   ')
console.log('---------------')

console.log(
    `Luas layanglayang\t : ${luas.toFixed(2)}
    keliling layanglayang\t : ${luas.toFixed(2)}`)