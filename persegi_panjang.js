const prompt = require("prompt-sync")({ sigint: true });
let panjang = Number(prompt('Masukan panjang : '))
let lebar = Number(prompt('Masukan lebar : '))     

let luas = panjang * lebar
let keliling = 2 * (panjang + lebar)

console.log('hasil')

console.log(`
    luas persegi panjang\t: ${luas.toFixed(2)}
    keliling persegi panjang\t: ${keliling.toFixed(2)}`)