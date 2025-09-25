
require('colors');

//pino

// function Pino (altura = 9,caracter = '*'){
//     let repcaracter = 1
//     let rep 
//     for(let i=0 ; i<=altura ; i++) {
//         rep = altura-1 - i
//         if(i<altura){
//         console.log(`${'_'.repeat(rep)}${caracter.repeat(repcaracter)}${'_'.repeat(rep)}`)
//         repcaracter = repcaracter+2
//     }else{
//         caracter = '#'
//         rep = 1
//     console.log(`${'_'.repeat(altura-1)}${caracter.repeat(rep)}${'_'.repeat(altura-1)}`)
//     console.log(`${'_'.repeat(altura-1)}${caracter.repeat(rep)}${'_'.repeat(altura-1)}`)
//     }
// }
// }
// Pino();


//pino verde

// function Pino(altura = 25, caracter = '*') {
//     let repcaracter = 1
//     let rep
//     for (let i = 0; i <= altura; i++) {
//         rep = altura - 1 - i
//         if (i < altura) {
//             console.log(`                             ${' '.repeat(rep)}${caracter.repeat(repcaracter).green}${' '.repeat(rep)}`);
//             repcaracter = repcaracter + 2
//         } else {
//             caracter = '#'
//             rep = 1
//             console.log(`                             ${' '.repeat(altura - 1)}${caracter.repeat(rep).yellow.dim}${' '.repeat(altura - 1)}`)
//             console.log(`                             ${' '.repeat(altura - 1)}${caracter.repeat(rep).yellow.dim}${' '.repeat(altura - 1)}`)
//         }
//     }
// }
// Pino();


//pino con esferas

function Pino(altura = 20, caracter = '*') {
    let caracter2 = '●'
    let caracter3 = '۞'
    let repcaracter = 1
    let rep
    let rep3 = 1
    

    const construirLinea = () => {
        let linea = '';

        for (let i = 0; i < repcaracter; i++) {
            if (i % 2 === 0) {
                linea = linea + caracter
        }else{
            const color = (Math.ceil(i / 2) % 2 === 0) ? 'red' : 'yellow';
            linea = linea + caracter2[color];
        }
    }

        return linea;
    };

                console.log(`                             ${' '.repeat(altura - 1)}${caracter3.repeat(rep3).yellow}${' '.repeat(altura - 1)}`)

    for (let i = 0; i <= altura; i++) {
        rep = altura - 1 - i
        if (i < altura) {
            const centro = construirLinea(caracter.green, caracter2, repcaracter);
            console.log(`                             ${' '.repeat(rep)}${centro}${' '.repeat(rep)}`);
            repcaracter = repcaracter + 2
        } else {
            caracter = '#'
            rep = 1
            console.log(`                             ${' '.repeat(altura - 1)}${caracter.repeat(rep).yellow.dim}${' '.repeat(altura - 1)}`)
            console.log(`                             ${' '.repeat(altura - 1)}${caracter.repeat(rep).yellow.dim}${' '.repeat(altura - 1)}`)
        }
    }
}
Pino();




//pino inverso



//pino inverso
