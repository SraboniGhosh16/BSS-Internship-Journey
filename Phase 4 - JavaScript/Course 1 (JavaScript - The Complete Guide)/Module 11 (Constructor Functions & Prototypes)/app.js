// ---------------- NOTES ----------------
// Behind the Scenes of Classes
/* 
Constructor Functions:
- Blueprint for Objects
- Properties & Methods
- Can be called with new
- All properties and methods are enumerable/iterable
- Not in strict mode by default

Classes:
- Blueprint for Objects
- Properties & Methods
- Must be called with new
- Methods are non-enumerable by default
- Always in strict mode

In Constructor Function, the new keyword tells that it is not a simple simple function that will return something.
instead, behind the scene, 'new' keywords tells that in this function:
- create an empty object (this = {})
- then add all the properties of that function inside the object
- finally, return this object


Prototypes:
- JS uses Prototypical Inheritance
- The "class" Syntax is basically just "syntactic sugar"

function Person() {.....} / similar to class Person {....}


prototype VS __proto__
- prototype is a property that belongs to Constructor Function (and classes)
- while __proto__ is a property that belongs to individual object instances.

The FallBack value of all Objects is the prototype of the Global Object (Object.prototype)

Prototype Chain:
- If JavaScript doesn't find the method on the Constructor Function (constructor.prototype),
it doesn't stop there - it keeps climbing until it hits the very top of the Chain (null/ Object.prototype.__proto__).
The Chain goes:
- 1. Instance (instance.__proto__): checks if the method exists directly on the object/instance.
- 2. Constructor Prototype (constructor.prototype): then follows instance.__proto__ and checks here.
- 3. Base Object Prototype (Object.prototype): Follows constructor.prototype.__proto__ and checks JS's built-is base object (this is where methods like .toString/.length live).
- 4. End of Chain (null): Follows Object.prototype.__proto__ which is null.

Method Types:
- Method Shorthand
        class Person {
            greet() {
                console.log("Hello");
            }
        }
    Assigned to Person's prototype and hence shared across all instances (NOT recreated per instance).
- Property Function
        class Person {
            greet = function() { .... }
            constructor() {
                this.greet = function() {
                    console.log("Hello");
                    }
            }
        }
    Assigned to individual instances and hence recreated per instance, this refers to "what called the method".
- Property Arrow Function
        class Person {
            greet = () => { .... }
            constructor() {
                this.greet = function() {
                    console.log("Hello");
                    }
            }
        }
    Assigned to individual instances and hence recreated per instance, this always refers to instance.

*/



// ---------------- Practices on the Console ----------------
// Class
class PersonClass1 {
    name = 'Max';

    constructor() {
        this.age = 30;
    }

    greet() {
        console.log(
            `Hi, I am ${this.name} and I am ${this.age} years old. - From Class 1.`
        );
    }
}
const personC1 = new PersonClass1();
personC1.greet();

// Similar Constructor Function
function PersonCFunction1() {
    // this = {};  // BTS
    this.age = 30;
    this.name = 'Max';
    this.greet = function() {
        console.log(
            `Hi, I am ${this.name} and I am ${this.age} years old. - From Constructor Function 1.`
        );
    };
    // return this;  // BTS
}
const personCF1 = new PersonCFunction1();
personCF1.greet();
// in Constructor Function, the new keyword tells that it is not a simple simple function that will return something.
// instead, behind the scene, 'new' keywords tells that in this function:
// - create an empty object (this = {})
// - then add all the properties of that function inside the object
// - finally, return this object



// prototype: on constructor functions & classes -- __proto__: on every instances
console.log("Constructor Function 1:", PersonCFunction1.prototype);
console.dir(PersonCFunction1);

console.log("Instance of Constructor Function 1:", personCF1);
console.log(personCF1.__proto__);   // shows the prototype chain/ base classes

console.log(PersonCFunction1.prototype === personCF1.prototype);   // returns false
console.log(PersonCFunction1.prototype === personCF1.__proto__);   // returns true


// Add prototype to a Constructor Function so that all instances of it have that prototype
function PersonCFunction2() {
    // this = {};  // BTS
    this.age = 20;
    this.name = 'Jane';
    this.greet = function() {
        console.log(
            `Hi, I am ${this.name} and I am ${this.age} years old. - From Constructor Function 2.`
        );
    };
    // return this;  // BTS
}

// fallback object, this is like "extends" in classes, 
// as we are replacing/adding new prototype to the Constructor Function
/* PersonCFunction2.prototype = {   // this will replace constructor with the new prototype
    printAge() {
        console.log(this.age);
    }
}; */

// to avoid removing the constructor/base function, if we want to add new prototype to a Constructor Function
// do like this:
// .prototype lives on the function to define shared methods
PersonCFunction2.prototype.printAge = function() {
    console.log(this.age);
};

const personCF2 = new PersonCFunction2();
console.log("Constructor Function 2:", PersonCFunction2.prototype);
console.dir(PersonCFunction2);

console.log("Instance of Constructor Function 2:", personCF2);
console.log(personCF2.__proto__);

// if we call the shared method on an instance:
personCF2.printAge();  // JS Checks if printAge() method exists directly on the instance
// JS DOES NOT find the method in the Instance so it follows:
// personCF2.__proto__ up to PersonCFunction2.prototype
// JS finds the method in the Constructor Function and runs it
// this is called Prototype Chain


// we can create new object without directly accessing the base Constructor Function
// using the __proto__ and constructor method:
const person2CF2 = new personCF2.__proto__.constructor();
console.log(person2CF2);


console.dir(Object.prototype);
console.log(person2CF2.length);



// Shorthand Approach
class AgedPerson {
    printAge() {
        console.log(this.age);
    }
}
class PersonClass2 extends AgedPerson {
    name = 'Mike';   // property
    constructor() {
        super();
        this.age = 25;   // property
    }
    greet() {   // method, but treated as a part of prototype inside the base class (AgedPerson)
        console.log(
            `Hi, I am ${this.name} and I am ${this.age} years old. - From Class 2.`
        );
    }
}
const person1C2 = new PersonClass2();
person1C2.greet();
console.log(person1C2);

const person2C2 = new PersonClass2();
console.log(person1C2.__proto__ === person2C2.__proto__);   // true

// Greet when Button is clicked
const button1 = document.getElementById('btn-1');
button1.addEventListener('click', person1C2.greet.bind(person1C2));


// Property Arrow Function
// Another Approach without bind operator
// by passing the method as arrow function, so that it is treated as method for individual instances
class PersonClass3 extends AgedPerson {
    name = 'Will';   // property
    constructor() {
        super();
        this.age = 23;   // property
    }
    greet = () => {   // method of the new object
        console.log(
            `Hi, I am ${this.name} and I am ${this.age} years old. - From Class 3.`
        );
    }
}
const person1C3 = new PersonClass3();
const button2 = document.getElementById('btn-2');
button2.addEventListener('click', person1C3.greet);




// Change the prototypes of an Object
const course = {
    title: 'JavaScript - The Complete Guide',
    rating: 5
};
console.log(course.__proto__);
// similar to this:
console.log(Object.getPrototypeOf(course));  // getting the prototypes

// Overriding the Prototypes of an Object after it was created
Object.setPrototypeOf(course, {
    printRating: function() {        // method
        console.log(`${this.rating}/5`);
    }
});
console.log(course.__proto__);


// Adding new prototype to the existing prototypes of an Object after it was created
// Object.setPrototypeOf(course, {
//     ...Object.getPrototypeOf(course),
//     printRating: function() {
//         console.log(`${this.rating}/5`);
//     }
// });
// console.log(course.__proto__);

course.printRating();