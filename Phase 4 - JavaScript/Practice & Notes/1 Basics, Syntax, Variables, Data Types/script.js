// Printing using console.log
console.log("Hello Sraboni Ghosh!");
console.log("Let's Start with JavaScript")
console.log("Stay Tuned!")

// Variables (Dynamically Typed) and Data Types
// Primitive (string, number, boolean, null, undefined, nigint, symbol)
fullName = "Sraboni Ghosh"; // : string
age = 26; // : number
a = 99.99; // : number
isBoolean = false; // : boolean
x = null; // : null/object
y = undefined; // : undefined
let z; // : undefined
bigNumber = BigInt("150"); // : bigint
symbol_a = Symbol("Hi there!") // : symbol

console.log(a);
console.log(typeof bigNumber);

// Non-primitive (object - collection of variables)
const student = {
    fullName: "Jane",
    age: 20,
    section: "c",
    isPass: true
};

student.age = student.age + 1;
// student["age"] = student["age"] + 3;
console.log(student.age);

// var (variable can be re-declared and updated. It is not used in JS anymore),
// let (variable cannot be re-declared but can be updated. Block scope variable),
// const (variable cannot be re-declared or updated. Block scope variable)
let lastName = "Ghosh";
lastName = "Brown";

const PI = 3.14;
console.log(PI);

{
    let a = 10;
    console.log(a);
}

{
    let a = 50;
    console.log(a);
}