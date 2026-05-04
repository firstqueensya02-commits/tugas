const prompt = require('prompt-sync')({sigint: true });
let sisi = Number(prompt('masukan sisi : '))
let volume = Math.pow(sisi, 3)

let luaspermukaan = 6 * Math.pow(sisi, 2)

console.log('===============')
console.log('   H A S I L   ')
console.log('---------------')

console(
    `volume kubus\t : ${volume.toFixed(2)}
    luas permukaan\t : ${luaspermukaan.toFixed(2)}`)