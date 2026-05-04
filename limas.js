const prompt = require('prompt-sync')({sigint: true });
let luasalas = Number(prompt('masukan luasalas : '))
let tinggi = Number(prompt('masukan tinggi : '))
let luasselubung = Number(prompt('masukan luasselubung : '))

let volume = 1/3 * luasalas * tinggi
let luaspermukaan = luasselubung + luasalas

console.log('===============')
console.log('   H A S I L   ')
console.log('---------------')

console.log(
    `volume\t : ${volume.toFixed(2)}
    luaspermukaan\t : ${luaspermukaan.toFixed(2)} `)