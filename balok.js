const prompt = require('prompt-sync')({sigint: true });
let tinggi = Number(prompt('masukan tinggi : '))
let lebar = Number(prompt('masukan lebar : '))
let panjang = Number(prompt('masukan panjang : '))        

let volume = tinggi * lebar * panjang
let luaspermukaan = 2 * (panjang * lebar + panjang * tinggi + lebar * tinggi)

console.log('===============')
console.log('   H A S I L   ')
console.log('---------------')

console.log(
    `volume balok\t : ${volume.toFixed(2)}
    luas permukaan balok\t : ${luaspermukaan.toFixed(2)}`)