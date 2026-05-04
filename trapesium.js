const prompt = require('prompt-sync')({sigint: true });
let alas = Number(prompt('masukan alas : '))
let b = Number(prompt('masukan b : '))
let c = Number(prompt('Masuka nilai c : '))
let d = Number(prompt('Masukan nilai d : '))
let tinggi = Number(prompt('masukan tinggi : '))

let luas = 1/2 * (alas + b) * tinggi
let keliling = alas + b + c + d

console.log('===============')
console.log('   H A S I L   ')
console.log('---------------')

console.log(
    `Luas trapesium\t: ${luas.toFixed(2)}
    keliling trapesium\t: ${luas.toFixed(2)}`)