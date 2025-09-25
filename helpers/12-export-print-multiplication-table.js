

export function printMultiplicationTable (num1 , limit = 10){

        if( limit <= 0 ) {
        throw new Error ('El limite debe de ser mayor a cero')
        }

for ( let i = 1 ; i<= limit ;i++) {
        console.log (num1, 'x', i, '=', num1 * i);

}

}
