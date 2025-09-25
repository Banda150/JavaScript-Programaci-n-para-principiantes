

export let weekday = 1;

//if (weekday <= 0) {
//      throw new Error('Dia de la semana no existe');
//}

switch (weekday) {

    case 1:
        console.log('Hoy es lunes');
        break
    
    case 2:
    console.log ('Hoy es martes');
    break

    case 3:
    console.log ('Hoy es miercoles');
    break

    default:
    console.log ('Hoy no es ni lunes ni martes ni miercoles')
}
