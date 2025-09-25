import{ 
        addTwoNumbers,
        substractTwoNumbers,
        timesTwoNumbers,
        divideTwoNumbers,
} from '../helpers/math-helpers'



let num1 = 100;
let num2 = 50;

let total1 = addTwoNumbers (num1,num2);
let total2 = substractTwoNumbers (num1,num2);
let total3 = timesTwoNumbers (num1,num2);
let total4 = divideTwoNumbers (num1,num2);

console.log('Suma:', total1);
console.log('Resta:', total2);
console.log('Multiplicacion:', total3);
console.log('Divicion:', total4);