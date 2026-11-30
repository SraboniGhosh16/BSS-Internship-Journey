console.log("Hello Guys!");
console.log("Let's Learn Operators in JS")


// Arithmetic Operators:
// + (addition), - (subtraction), * (multiplication), / (division),
// % (modulus), ** (exponentiation)
// unary operators (++ (increment) and -- (decrement))
let a = 5;
let b = 2;

console.log("a = ", a, "& b = ", b);
console.log("a + b = ", a + b);
console.log("a - b = ", a - b);
console.log("a * b = ", a * b);
console.log("a / b = ", a / b);
console.log("a % b = ", a % b);
console.log("a ** b = ", a ** b);


console.log("a = ", a, "& a++ = ", a++); // post-increment
console.log("a = ", a, "& ++a = ", ++a); // pre-increment
console.log("b = ", b, "& b-- = ", b--); // post-decrement
console.log("b = ", b, "& --b = ", --b); // pre-decrement


// Assignment Operators
// "=", "+=", "-=", "*=", "/=", "%=", "**="
let c = 5;
let d = 2;

console.log("c = ", c, "& d = ", d);

console.log("c = ", c);
c += 4;
console.log("c = c + 4 using += :", c);

console.log("c = ", c);
c -= 4;
console.log("c = c - 4 using -= :", c);

console.log("d = ", d);
d *= 4;
console.log("d = d * 4 using *= :", d);

console.log("d = ", d);
d /= 4;
console.log("d = d / 4 using /= :", d);

console.log("c = ", c);
c %= 4;
console.log("c = c % 4 using %= :", c);

console.log("d = ", d);
d **= 4;
console.log("d = d ** 4 using **= :", d);


// Comparison Operators
// "==" (equal to), "===" (equal to & type),
// "!=" (not equal to), "!==" (not equal to & type)
// >, >=, <, <=

let e = 5;
let f = 2;
let g = "2";

console.log("e = ", e, "& f = ", f);
console.log("e == f :", e == f);
console.log("e != f :", e != f);

console.log("f = ", f, "& g = ", g);
console.log("f == g :", f == g);
console.log("f === g :", f === g);
console.log("f !== g :", f !== g);

console.log("e > f :", e > f);
console.log("e < f :", e < f);
console.log("e >= f :", e >= f);
console.log("e <= f :", e <= f);


// Logical Operators
// "&&" (condition 1 and condition 2 both true),
// "||" (condition 1 or condition 2 is true or both true),
// "!"
let i = 4;
let j = 8;

let condition1 = i < j;
let condition2 = i === 4;
let condition3 = j !== 8;
let condition4 = i >= j;

console.log("condition1 && condition2 = ", condition1 && condition2);
console.log("condition1 && condition3 = ", condition1 && condition3);

console.log("condition1 || condition2 = ", condition1 || condition2);
console.log("condition3 || condition4 = ", condition3 || condition4);

console.log("!condition1 = ", !condition1);
console.log("!condition2 = ", !condition2);
console.log("!condition3 = ", !condition3);
console.log("!condition4 = ", !condition4);


// Conditional Statements
// if, if-else, else-if statement

let someAge = 25;

if (someAge) {
    console.log("Your Age: ", someAge);
}

if (someAge >= 18) {
    console.log("You Can Vote");
} else {
    console.log("You Cannot Vote");
}

if (someAge < 18) {
    console.log("Junior");
} else if (someAge >= 18 && someAge < 30) {
    console.log("Adult");
} else if (someAge > 60) {
    console.log("Senior");
} else {
    console.log("Middle");
}


let score = 87;
let grade;
console.log("Your Score is: ", score);
if (score >= 90 && score <= 100) {
    grade = "A";
} else if (score >= 70 && score <= 89) {
    grade = "B";
} else if (score >= 60 && score <= 69) {
    grade = "C";
} else if (score >= 50 && score <= 59) {
    grade = "D";
} else if (score >= 0 && score <= 49) {
    grade = "F"
}
console.log("According to the Score, Your Grade is: ", grade);

// Ternary Operators
// condition ? true output : false output

console.log("Using Ternary Operator: ");

let ternaryResult = someAge >= 18 ? "Adult" : "Not Adult";
console.log(ternaryResult);


// Prompt
let inputNum = prompt("Enter a Number: ");

if (inputNum % 5 === 0) {
    console.log(inputNum, "is a Multiple of 5");
} else {
    console.log(inputNum, "is Not a Multiple of 5");
}