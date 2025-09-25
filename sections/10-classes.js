class Car {
    constructor (brand, type, doors) {
        this.brand = brand;
        this.doors = doors;
        this.type = type;

        this.fuelTank = 0;
        this.isRunning = false;
        this.createdAt = 123456789;
    }

    turnOn() {

        if ( this. isRunning ) {
            console.log ('El carro ya estaba encendido');
            return;
        }

        if ( this.fuelTank <= 0 ) {
            console.log ('El carro no tiene combustible');
            return;
        }

        this.isRunning = true;
        console.log ('El carro esta encendido');

        }


        fillTank ( gas ) {

            if ( gas < 0) {
                console.log ( 'El gas no puede ser negativo' );
                return;
            }

            let newFuelTank = this.fuelTank + gas;

            if ( newFuelTank >= 100 ){
                newFuelTank = 100;
            }

            this.fuelTank = newFuelTank;

            

        }
}

const myMazda = new Car ('Mazda', 'Sedan', 4);

myMazda.fillTank (100);
myMazda.turnOn();

console.log( myMazda );
