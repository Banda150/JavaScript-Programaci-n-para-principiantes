
class person {
    constructor(name, age, isActive) {
        this.name = name;
        this.age = age;
        this.isActive = isActive;
    }
}


const fernando = new person ('fernando',36,true);
const melissa = new person ('melissa',30,false);
const juan = new person ('juan',42,true);

const people = [fernando, melissa, juan];

for (let i = 0; i < people.length; i++) {
    const person = people [i];
    console.log (person.name + ' ' + person.age + ' ' + person.isActive);
}
