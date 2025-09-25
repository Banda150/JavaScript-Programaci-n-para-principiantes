
//string:
const firsname = 'Jorge';
const secondname = 'Balderrama'
console.log(`Persona: ${firsname} ${secondname}`);

//number:
const edad = 27;
const peso = 77;
const estatura = 1.69;
const imc = (peso/estatura**2)
console.log(`esta persona tiene ${edad} años, pesa ${peso} kilos, mide ${estatura} metros y tiene un imc de ${imc}.`)


//boolean:
const person = [{
    sedentario: false,
    corre: true,
    enfermedadescronicas: false
}];

for (let i=0 ; i<person.length ; i++){
    const atributo = person[i]

    const condicionsedentario = atributo.sedentario ? 'si' : 'no';
    const condicioncorre = atributo.corre ? 'si' : 'no';
    const condicionenfermedadescronicas = atributo.enfermedadescronicas ? 'si' : 'no';

    console.log(`esta persona ${condicionsedentario} es sedentaria, ${condicioncorre} corre y ${condicionenfermedadescronicas} tiene enfermedades cronicas.`)
};
