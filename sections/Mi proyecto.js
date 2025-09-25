

import {printMultiplicationTable,
        printMultiplicationTable2
} from './helpers/print-multiplication-table'

//tabla de multiplicar cualquien numero hasta el 10 ()
console.log('Inicio del programa:');

let num1 =5

let total1 = printMultiplicationTable (num1)
for ( let i = 1 ; i<= 10 ;i++) {
        console.log (num1, 'x', i, '=', num1 * i)
}

console.log('Fin del programa:');
//Fin



//multiplicar cualquier numero por cualquier numero ()
console.log('Inicio del programa:');

let num2 = 10
let num3 =15

let total2 = printMultiplicationTable2 (num2,num3)
for ( let i = 1 ; i <= num3 ; i++) {
        console.log (num2, 'x', i, '=', num2 * i)
}

console.log('Fin del programa:');
//Fin
