

//Convertir de Libras a Kilogramos. ( 1 libra = 0.453592 Kilogramos )
//Ejemplo: 150 libras = 68.0388 kilogramos

export function kilogramstotal (KilogramsToConvert){
        return KilogramsToConvert * 0.453592  / 1
        }
        
        let KilogramsToConvert = 150;
        
        let libres = kilogramstotal (KilogramsToConvert);
console.log('Libras por kilogramos:', libres);




//Convertir de kilómetros a millas, sabiendo que: (1 kilómetro es igual a 0.62 millas )
//Ejemplo: 10 kilómetros = 6.21 millas

function kilometerstotal (KilometersToConvert){
        return KilometersToConvert * 0.62 / 1
        }
        
        let KilometersToConvert = 10;
        
        let kilometers = kilometerstotal (KilometersToConvert);
console.log('Kilometros a millas:', kilometers);




//Calcule el área de un triangulo rectángulo que:
//Base 10 y altura 5

function areatotal (base, altura){
        return base * altura / 2
        }
        
        let base = 10;
        let altura = 5;
        
let area = areatotal (base,altura);
console.log('Kilometros a millas:', area);




//Dado el siguiente arreglo:
//let numbers = [1, 6, 8, 4, 2, 7, 10, 3, 5 ];
//Utilizando un ciclo FOR, barra todo el arreglo y determine ¿Cuál es el número mayor?

let numbers = [1, 6, 8, 4, 2, 7, 10, 3, 5 ];
let maxNumber = -999999;

for (let i = 0; i<= numbers.length; i++) {

        if (maxNumber < numbers [i]){
        maxNumber = numbers [i]

}
}
console.log ('El numero mayor es:' , maxNumber)




//Dado el siguiente arreglo:
//let numbers = [1, 6, 8, 4, 2, 7, 10, 3, 5 ];
//Haga una impresión en consola así:
//1 es un número impar
//2 es un número par
//3 es un número impar
//…
//6 es un número par
//Debe de utilizar un ciclo FOR para generar dicha impresión.
//Tip: usar el operador % para obtener el resultado, ejemplo:
//2%2; // 0
//3%2; // 1
//4%2; // 0
//5%2; // 1

let numbers2 = [1, 6, 8, 4, 2, 7, 10, 3, 5 ];

for (let i = 0; i<= numbers2.length -1; i++){

        let parInPar = numbers2 [i] % 2
        
        if(parInPar != 1) {
        
        let par = numbers2 [i];
        
        console.log ( par, 'es numero par.')
        
        } else if (parInPar = 1) {
        
        let inpar = numbers2 [i]
        
        console.log ( inpar, 'es numero impar.')
        }

}




//Realice un algoritmo, que permita la impresión en consola de la siguiente tabla:
//1 2 3 4 5
//2 4 6 8 10
//3 6 9 12 15
//4 8 12 16 20
//5 10 15 20 25

for (let i = 1; i<= 5; i++){

        let line = '';


for (let j = 1; j<= 5; j++){
        line = line + ' ' + (j*i);
}
console.log (line);
}




//Crear una función que reciba 3 argumentos numéricos ( a, b, c), la función se debe de llamar
//max, la función debe de determinar cual es el mayor de los 3 y retornarlo… la función debe de
//trabajar así:
//let maxValue = max( 5, 2, 6);
//console.log( maxValue ); //
function max3 (a , b, c){


        if ( a > b){
        if (a > c){
        return a;
        } else {
        return c;
        }

        }

        if ( b> c ) {
        return b;
        } else {
        if ( a> c ) {
        return a;
        }else {
        return c;
        }
        }
        
}

let maxNumber4 = max3( 15, 112, 6);
console.log( maxNumber4); 

//Crear una función que reciba como argumento un arreglo, la función debe de retornar el
//nombre que tenga más letras del arreglo, y debe de trabajar así:

//let hero = 'Strider';
//hero.length; // 7

function largestNameOfArray ( nameArray  ) {

        let largestName = '';
        
        for (let i = 0; i< nameArray.length; i++) {

        let name = nameArray [i];

        if (name.length > largestName.length){
        largestName = name;

        }



}
return largestName;


}
let heroes = ['Deadpool', 'Ciclope', 'Magneto', 'Profesor Charles Xavier'];
let hero = largestNameOfArray( heroes );
console.log( hero );




//Crear una función que reciba un arreglo como argumento, la función debe de retornar un
//nuevo arreglo pero filtrando todos los nombres que empiezan con una determinada letra.

function heroesThatStartsWith ( nameList, letter) {

        letter = letter.toUpperCase();
        let newNameList = [];

        for ( let i = 0; i < nameList.length; i++ ) {
        let name = nameList [i];

        if ( name.startsWith(letter)){
                newNameList.push(name)
        }
        }

        return newNameList;
}

let heroes2 = ['Doom', 'Dr. Strange', 'Hulk', 'She Hulk', 'Spiderman', 'Captain Marvel'];
let herosWithLetterS = heroesThatStartsWith( heroes2, 'D' );
console.log( herosWithLetterS ); // She Hulk, Spiderman

