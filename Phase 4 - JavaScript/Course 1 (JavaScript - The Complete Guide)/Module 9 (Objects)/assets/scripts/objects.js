// Some Practices
const userChosenKeyName = 'level';   // example of user input key name to use dynamically
// Creating an Object
let person = {
    'first name': 'Max',  // key names are passed as strings, so to assign special key names we have to write in insde quotes ''
    age: 30,
    hobbies: ['sports', 'cooking'],
    [userChosenKeyName]: '...',
    greet: function() {
        alert('Hi there!');
    },
    1.5: 'hello'   // special Key Name (must be a positive number)
};
// person.greet();

// Adding Property
person.isAdmin = true;
console.log(person);

// Override a Value
person.age = 20;
console.log(person);

// Deleting Property
delete person.age;
console.log(person);
console.log(person.age);

// To access the Property with Special Key Name
console.log(person['first name']);
console.log(person['1.5']);

console.log(person);

// Objects with numbers Key names are displayed sorted
// That's why - arrays are objects with number keys where the order should be guaranteed
const numbers = {
    5: 'hi',
    1: 'good'
};
console.log(numbers);

// Key names can be hard coded to another const variable to access it later dynamically
const keyName = 'first name';
console.log(person[keyName]);



// Spread Operator
const person2 = {name: 'Max', hobbies: ['sports', 'cooking']};
const another1Person2 = person2;  // copies the object with same property memory, so change is reflected
const another2Person2 = {...person2};  // change of addition/deletion may not be reflected but change inside key is reflected
// Spread Operator does not perform a deep copy, instead it copies the top level key value pairs into a brand new object
// so any nested reference values addresses are kept the same.
const another3Person2 = {...person2, age: 29, hobbies: [...person2.hobbies]};
// we can do the same using assign()
const another4Person2 = Object.assign({}, person2);


// Chaining
// for example: movie.info.title
// goes to movie then info then inside that goes to title


// Object Destructuring
// pulling property out of object using specific key name
// instead of movie.info.title, we can write info.title



// this 
// this keyword tells JS to look at the thing that is responsible to executing this
// this with Normal Functions vs Arrow Functions

// with Arrow Functions
// this gets the correct value with Arrow Function, because AF doesn't change the binding of this
const members1 = {teamName: 'Blue Rockets', people: ['Max', 'Jane'],
    getTeamMembers() {
        this.people.forEach(p => {
            console.log(this);
            console.log(p + ' - ' + this.teamName);
        });
}};
console.log(members1);
console.log(members1.getTeamMembers());

// with Normal Function
// this gets the wrong value with Normal Function, because NF changes the binding of this
const members2 = {teamName: 'Blue Rockets', people: ['Max', 'Jane'],
    getTeamMembers() {
        this.people.forEach( function(p) {
            console.log(this);
            console.log(p + ' - ' + this.teamName);
        });
}};
console.log(members2);
console.log(members2.getTeamMembers());


// bind
// call
// apply
// getter & setter