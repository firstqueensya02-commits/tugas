const prompt = require("prompt-sync")({ sigint: true });
let alas = Number(prompt('masukan alas : '))
let tinggi = Number(prompt('masukan tinggi : '))

let luas = alas * tinggi
let keliling = 2 * (alas + tinggi)

console.log('===============')
console.log('   H A S I L   ')
console.log('---------------')

console.log(
    `luas jajar genjang\t: ${luas.toFixed(2)}
    keliling jajar genjang\t: ${keliling.toFixed(2)}`)