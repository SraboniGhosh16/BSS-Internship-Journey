console.log("Let's Start with Functions & Methods");

// Functions: block of code that performs a specific task, can be called whenever needed
// common in-built functions: log(), toUpperCase(), push()
// building Functions in JS
// define function -> call/invoke function

function myFunction1() {
    console.log("Hello there!");
    console.log("Now practicing JS Functions");
}
myFunction1();

// function with parameter
function myFunction2(msg) {
    console.log(msg);
}

myFunction2("This Function is using Parameter");

// function with parameters
function myFunction3(msg, n) {
    console.log(msg, n);
}

myFunction3("This Function is using multiple Parameters", 2);

// function to find sum of 2 numbers
function sumOfTwo (a, b) {
    let sum = a + b;

    return sum;
}
let s = sumOfTwo(2, 5);
console.log("Printing the returned value/sum:", s);
console.log(`Sum of 2 & 5 is = ${s}`);

function mul(a, b) {
    return a * b;
}
console.log("Multiply 5 with 13 = ", mul(5, 13));

// Arrow Functions: compact way to write a function
const arrowMul = (a, b) => {
    return a * b;
}
console.log("Multiply 5 with 13 = ", arrowMul(5, 13));

let printHello = () => {
    console.log("Hello");
}
printHello();

// return number of vowels in a string
// using regular function
function countVowels(str) {
    let count = 0;
    for (let char of str.toLowerCase()) {
        if (char === "a" || char === "e" || char === "i" || char === "o" || char === "u") {
            count++;
        }
        // console.log(char);
    }
    console.log(`Number of Vowels present in ${str} is = ${count}`);
}
countVowels("JavaScript");

// using arrow function
const countVowelsArw = (str) => {
    let count = 0;
    for (let char of str.toLowerCase()) {
        if (char === "a" || char === "e" || char === "i" || char === "o" || char === "u") {
            count++;
        }
        // console.log(char);
    }
    console.log(`Number of Vowels present in ${str} is = ${count}`);
}
countVowelsArw("Hello There");


// forEach loop method in Arrays
// arr.forEach(callBackFunction)
// in JS, a function can be used as a parameter for another function
// a callback function is a function passed as a parameter to another function.
// in forEach, a callBackFunction is executed for each element in an array

let arr1 = [1, 2, 3, 4, 5];
let arr2 = [6, 7, 8, 9, 10];
arr1.forEach(function printValue(val) {
    console.log(val);
})
arr2.forEach((val) => {
    console.log(val);
})

// in forEach to an array, we can get 3 parameters by default and use them as needed
// arr.forEach((value, index, array) => { })
arr2.forEach((val, idx, arr) => {
    console.log(val, idx, arr);
})

// forEach is a HIGHER ORDER FUNCTION
// Higher Order Functions are those functions that either take another function as parameter or returns as output
// Any function that has callBackFunction, is Higher Order Function

// print square of values using forEach
let numbers = [3, 8, 12, 18];
let calSquare = (number) => {
    console.log(`Square of ${number} is = ${number**2}`);
}
numbers.forEach(calSquare);


// Map Method in Arrays
// creates a new array with the results of some operations
// the value it's callback returns are used to form the new array

numbers.map((val) => { // printing the same array using map method
    console.log(val);
})

let newNumbers1 = numbers.map((val) => { // copying the same array to new array using map method
    return val;
})
console.log(newNumbers1);

let newNumbers2 = numbers.map((val) => { // making some changes and store them to new array using map method
    return val + 5;
})
console.log(newNumbers2);


// Filter Method in Arrays
// creates a new array of elements that give true for a condition/filter
// eg. collects and stores the even numbers

let arr3 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
console.log("Initial Array before adding Filter method:", arr3);

let evenArray = arr3.filter((val) => {
    return val % 2 === 0;
})
console.log("New Even Array after adding Filter method:", evenArray);

let oddArray = arr3.filter((val) => {
    return val % 2 === 1;
})
console.log("New Odd Array after adding Filter method:", oddArray);

let gArray = arr3.filter((val) => {
    return val > 6;
})
console.log("New Array with values greater than 6 after adding Filter method:", gArray);


// Reduce Method in Arrays
// performs some operations & reduces the array to a single value
// it returns that single value
// in reduce() to an array, we can get 2 parameters (previous element and current element) by default and use them as needed
// arr.reduce((accumulator, value) => {})

let arr4 = [1, 2, 3, 4];
const outputSum = arr4.reduce((prev, crnt) => {
    return prev + crnt;
})
console.log("Sum of elements using Reduce in Array is =", outputSum);

let arr5 = [3, 7, 2, 9, 5];
const outputLargest = arr5.reduce((prev, crnt) => {
    return prev > crnt ? prev : crnt;
})
console.log(`Largest number among ${arr5} using Reduce method is = ${outputLargest}`);


// filter out marks greater than 90
let marks = [92, 89, 95, 76, 98, 84, 81, 97];
console.log("Marks of the students:", marks);
let topMarks = marks.filter((val) => {
    return val > 90;
})
console.log("Marks that are more than 90:", topMarks);


// creating an array of numbers from 1 to n, n is input from user
let n = prompt("Enter a number: ");
let arrN = [];

for (let i = 1; i <= n; i++) {
    arrN[i-1] = i;
}
console.log(`Array of Numbers from 1 to ${n} is :`, arrN);

// calculating the sum of the numbers using reduce method
const sumArrN = arrN.reduce((prev, crnt) => {
    return prev + crnt;
})
console.log("Sum of all numbers in the array using reduce method =", sumArrN);

// calculating the factorial of the numbers using reduce method
const factorialArrN = arrN.reduce((prev, crnt) => {
    return prev * crnt;
})
console.log("Factorial of the numbers in the array using reduce method =", factorialArrN);