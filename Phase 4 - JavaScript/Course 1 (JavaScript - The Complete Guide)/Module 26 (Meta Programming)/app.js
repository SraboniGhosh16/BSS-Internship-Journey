// Symbol
// Unique Identifier for Objects, which we have to know to Use them
console.log("Symbol......");
const uid = Symbol('uid');
console.log(uid);

// Library Land
const user = {
    // id: 'p1',
    [uid]: 'p1',   // stays untouched
    name: 'Max',
    age: 30,
    // [Symbol.toStringTag]: 'User'
};

// App Land > Using the Library
user.id = 'p2';    // this should not be possible (overriding)
console.log(user);

console.log(user[Symbol('uid')]);    // can't access, undefined

console.log(Symbol('uid') === Symbol('uid'));    // false

user[uid] = 'p3';   // now changes, accessing uid inside the user object
console.log(user);



console.log("Iterator......");
// Iterator
// An Object which has a "NEXT" method, that return the next item everytime
const compary = {
    curEmployee: 0,
    employees: ['Max', 'Jane', 'Mike'],
    next() {
        if (this.curEmployee >= this.employees.length) {
            return { value: this.curEmployee, done: true};
        }
        const returnValue = { value: this.employees[this.curEmployee], done: false};

        this.curEmployee++;
        return returnValue;
    }
};
// Manually Going to the next
// console.log(compary.next());
// console.log(compary.next());
// console.log(compary.next());
// console.log(compary.next());
// console.log(compary.next());

// Using loop
let employee = compary.next();
while(!employee.done) {
    console.log(employee.value);
    employee = compary.next();
}


console.log("Generator......");
// Generator
// A Function with a star and a yeild keyword, that returns a new object which has a next method
// Builds an object which have next method inside
// Special Type of JS Function that automatically generates itarators
const school = {
    // curStudent: 0,
    students: ['Max', 'Jane', 'Mike'],
    // next() {
    //     if (this.curStudent >= this.students.length) {
    //         return { value: this.curStudent, done: true};
    //     }
    //     const returnValue = { value: this.students[this.curStudent], done: false};

    //     this.curStudent++;
    //     return returnValue;
    // },
    getStudent: function* studentGenerator() {    // * indicates that it is a generator function
        let currentStudent = 0;
        while(currentStudent < this.students.length) {
            yield this.students[currentStudent];    // yeild is like return, always gives the next value
            currentStudent++;
        }        
    }
};
// Manually going to the next
const student = school.getStudent();
console.log(student.next());
console.log(student.next());
console.log(student.next());
console.log(student.next());
console.log(student.next());


console.log("Generator + Symbol......");
// Generator + Symbol
const people = {
    names: ['Max', 'Jane', 'Mike'],
    
    [Symbol.iterator]: function* nameGenerator() {    // * indicates that it is a generator function
        let currentName = 0;
        while(currentName < this.names.length) {
            yield this.names[currentName];    // yeild is like return, always gives the next value
            currentName++;
        }        
    }
};
// Easy Iteration
for (const name of people) {
    console.log(name);
}



console.log("Reflect API......");
// Reflect API
// Helps us work with Objects
// It has a bunch of methods that help us change object, work with object on a meta level
// delete property, define property, change prototype, make it writable/nonwritable etc..

const course1 = {
    title: 'JavaScript'
};

Reflect.setPrototypeOf(course1, {toString() {
    return this.title;
}});

console.log(course1.toString());



console.log("Proxy API......");
// Proxy API
// creates traps for object operations
// step is and execute code
const course2 = {
    title: 'JavaScript'
};

const course2Handler = {
    get(obj, propertyName) {   // trap
        console.log(propertyName);
        if (propertyName === 'length') {
            return 0;
        }
        return obj[propertyName] || 'NOT FOUND';
    },
    set(obj, propertyName, newValue) {
        console.log('Sending Data...');
        if (propertyName === 'rating') {
            return;
        }
        obj[propertyName] = newValue;
    }
};

const pCourse = new Proxy(course2, course2Handler);
pCourse.rating = 5;
console.log(pCourse.title, pCourse.length, pCourse.rating);