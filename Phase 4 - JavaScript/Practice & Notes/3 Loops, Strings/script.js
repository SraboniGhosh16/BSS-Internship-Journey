console.log("Let's Start with Third Practice");

// Loops
// for, while, do-while

// for loop
for (let i = 1; i <= 5; i++) {
    console.log("Hi from the first FOR loop");
}
console.log("First FOR loop has Ended");
// calculate sum of 1 to n
let sum = 0;
let n = 6;
for (let i = 1; i <= n; i++) {
    sum = sum + i;
}
console.log("Sum of 1 to ", n, " = ", sum);
console.log("Sum loop has Ended");

// for-of loop (on string/array. iterator gets the character of string/array.)
console.log("for-of loop has Started");
let str = "ForOfLoop";
let sizeStr = 0;
for (let i of str) {
    console.log("i =", i);
    sizeStr++;
}
console.log("String size = ", sizeStr);
console.log("for-of loop has Ended");

// for-in loop (on objects. iterator gets the key of an object.)
console.log("for-in loop has Started");
const student = {
    fullName: "Jane",
    age: 20,
    section: "c",
    isPass: true
};
for (let i in student) {
    console.log("Key = ", i, ". Key Value = ", student[i]);
}
console.log("for-in loop has Ended");

// while loop
let i = 1;
while (i <= 5) {
    console.log("Hi from the first WHILE loop")
    i++;
}
console.log("First WHILE loop has Ended");

// do-while loop
let j = 1;
do {
    console.log("Hi from the first DO-WHILE loop")
    j++;
} while (j <= 5);


// nested loops
// print even numbers
for (let num = 0; num <= 10; num++) {
    if (num % 2 == 0) {
        console.log(num);
    }
}

// guess the number
let gameNum = 25;
let userNum = prompt("Guess the Game Number : ");
while(userNum != gameNum) {
    userNum = prompt("WRONG!!! Guess the Game Number Again : ");
}
console.log("Congratulations! You guessed the Correct Game Number.");


// strings
let str1 = "JavaScript Strings";
console.log("The string is : ", str1);
console.log("Length of the string is : ", str1.length);
console.log("Character at the 5th place of the string is : ", str1[4]);

// Template Literals, special type of string declared using ``
// we can write variables inside string directly
// It is a way to have embedded expressions in strings
let regString = "This is a regular string";
let specialString = `This is a template literal string`;
let item = "pen";
let itemCost = 50;
console.log("Price of", item, "is =", itemCost, "Taka. \n<- Printed using Regular String");
console.log(`Price of ${item} is = ${itemCost} Taka. <- Printed using Template Literal String`);
console.log(`Calculations can be performed inside Template Literals: \t5*7 = ${5*7}`);

// Escape Characters
// \n : new line, \t : adds tab

// String Methods
// Built-in functions to manipulate a string.
// Doesn't change the original string. Because strings are immutable in JS.
// str.toUpperCase(), str.toLowerCase(), str.trim()
// str.slice(start, end), str1.concat(str2)
// str.replace(searchVal, newVal), str.replaceAll(searchVal, newVal), str.charAt(index)

let str3 = "using uppercase string method";
console.log(str3.toUpperCase());

let str4 = "USing LOWERcase string Method";
console.log(str4.toLowerCase());

let str5 = "        using trim     string method    ";
console.log(str5.trim());

let str6 = "Using String Slice Method: 123456";
console.log(str6.slice(13, 30));

let str7 = "Hello";
let str8 = "World";
let str9 = "Concat Using + : "
console.log(str7.concat(str8));
console.log(str9 + str7 + str8);


let str10 = "Hello";
console.log("Replacing H with Y in the string : ", str10);
console.log(str10.replace("H", "Y"));
console.log("Replacing every l with p in the string : ", str10);
console.log(str10.replaceAll("l", "p"));

console.log("Character at index:1 in the string :", str10, "is =", str10[1]);


// Generate username from user's full name using prompt
let userFullName = prompt("Enter Your Full Name without any spaces :");
let newUserName = "@" + userFullName.toLowerCase() + userFullName.length;
console.log("Your User Name is :", newUserName);