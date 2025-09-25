


//ingresa una edad y valida si es mayor de edad o menor edad:

const edad = 17;

if (edad >= 18){
    console.log('La persona es mayor de edad')
}else{
    console.log('La persona es menor de edad')
}


//si la persona esta cansada tomar cafe si no agua:
const estatus = true;

if(estatus){
    console.log('Tomar cafe')
}else{
    console.log('Tomar agua')
};

//ternario

const estatus2 = estatus ? 'Tomar cafe' : 'Tomar agua';
console.log(estatus2);


//pino

function Pino (altura = 9,caracter = '*'){
    let repcaracter = 1
    let rep 
    for(let i=0 ; i<=altura ; i++) {
        rep = altura-1 - i
        if(i<altura){
        console.log(`${'_'.repeat(rep)}${caracter.repeat(repcaracter)}${'_'.repeat(rep)}`)
        repcaracter = repcaracter+2
    }else{
        caracter = '#'
        rep = 1
    console.log(`${'_'.repeat(altura-1)}${caracter.repeat(rep)}${'_'.repeat(altura-1)}`)
    console.log(`${'_'.repeat(altura-1)}${caracter.repeat(rep)}${'_'.repeat(altura-1)}`)
    }
}
}
Pino();



//pino inverso
function Pino(altura, caracter) {

    let caracter2 = '#';
    let rep2 = 1
    
    console.log(`${'_'.repeat(altura - 1)}${caracter2.repeat(rep2)}${'_'.repeat(altura - 1)}`)
    console.log(`${'_'.repeat(altura - 1)}${caracter2.repeat(rep2)}${'_'.repeat(altura - 1)}`)
    


    let repcaracter
    for (let i = 0; i <= altura; i++) {
        let rep = i
        repcaracter = altura + 2;

        if (i < altura) {
            console.log(`${'_'.repeat(rep)}${caracter.repeat(repcaracter)}${'_'.repeat(rep)}`);
            repcaracter = altura - 2;
        }
    }
}
Pino(9, '+')


// //años en que gano un trofeo la persona (id) una persona puede tener mas de u  trofeo        
// //nombres de las personas(id)                                             3  id1=3trofeos  id2=3trofeos id3=3trofeos de diferentes años
// //deporte que practica                                                                        


const persona = [{id:1, nombre:'Canelo Alverez'},{id:2, nombre:'Messi Cuccittini'},{id:3, nombre:'Usain Bolt'},{id:4, nombre:'Michael Jordan'}]
const deporte = [{id:1, deporte:'Boxeo'},{id:2, deporte:'Futbol'},{id:3, deporte:'Atletismo'},{id:4, deporte:'Basketball'}]
const trofeos = [{id:1, trofeos:[1999, 2000, 2001]}, {id:2, trofeos:[2003,2004]},{id:3, trofeos:[2001, 2009]},{id:4, trofeos:2024}]


const getPersona = (id) => {
    return new Promise  ((res,rej) => {
    const persona1 = persona.find (e=> e.id === id)?.nombre;
    (persona1)
    ?res(persona1)
    :rej(`La persona con el id ${id} no existe`)
    })
}

const getDeporte = (id) => {
    return new Promise  ((res,rej) => {
    const deporte1 = deporte.find (e=> e.id === id)?.deporte;
    (deporte1)
    ?res(deporte1)
    :rej(`La persona con el id ${id} no existe`)
    })
}

const getTrofeos = (id) => {
    return new Promise  ((res,rej) => {
    const trofeos1 = trofeos.find (e=> e.id === id)?.trofeos;
    (trofeos1)
    ?res(trofeos1)
    :rej(`La persona con el id ${id} no existe`)
    })
}

const getInfo = async (id) => {
    try{
        const Persona = await getPersona (id);
        const Deporte = await getDeporte (id);
        const Trofeos = await getTrofeos (id);
        console.log(`El deportista ${Persona} practica ${Deporte} y tiene trofeos ganados en los años ${Trofeos}`);
    }catch(error){
        console.log(error)
    }
};

getInfo (3);