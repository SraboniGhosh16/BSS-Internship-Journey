/* Numbers:
- In JavaScript, every Number is a Float.
- Unlike other Programming Languages, JS Does NOT know Special Integer Types.
- Numbers are stored as 64 bit Floating Points in JS. (1 bit for sign +/-) */
// Maximum Number available to work with in JS
console.log(Number.MAX_SAFE_INTEGER);
console.log(Math.pow(2, 53) - 1);   // same as MAX_SAFE_INTEGER
console.log(Math.pow(2, 53));   // biggest number possible
console.log(Math.pow(2, 53) + 1); // will not work

// Minimum Number available to work with in JS
console.log(Number.MIN_SAFE_INTEGER);

// Biggest Value
console.log(Number.MAX_VALUE);


console.log(0.2 + 0.4);   // returns 0.6000000000000001
console.log(0.2 + 0.4 === 0.6);    // returns false
// because behind the scene, JS works with Binary Number
// then converts that to Decimal Number for Human

// To Avoid Imprecision, we use toFixed() method
console.log('0.2 without Smart Rounding', (0.2).toFixed(20));
console.log('0.2 + 0.4 =', 0.2 + 0.4);
console.log('0.2 + 0.4 with just 1 decimal place', (0.2 + 0.4).toFixed(1));


// Change the Base of a Number/ Convert Decimal Number to Binary Number
console.log('Binary of 1 is:', (1).toString(2));
console.log('Binary of 5 is:', (5).toString(2));
console.log('Binary of 20 is:', (20).toString(2));
console.log('Binary of 1/5 is:', (0.2).toString(2));


/* BigInt 
- To Access Numbers Bigger than MAX_SAFE_INTEGER
- To use it add 'n' after the number */
console.log(9007199254740991n + 10n);


// Few Methods of Numbers
console.log(Number.POSITIVE_INFINITY);    // returns infinity

console.log(Number.isFinite(100));    // returns true
console.log(Number.isFinite(Infinity));    // returns false

console.log(Number.isNaN(10.99));    // returns false


// Few Methods of Math
console.log(Math.PI);
console.log(Math.E);

console.log(Math.sqrt(64));    // returns square root of a given number
console.log(Math.pow(2, 3));    // returns power of a given number and power

console.log(Math.abs(-54.5454));    // returns absolute number
// also have sin, cos etc........



// Customize own Functions/Methods on Math Object

// Function to get random number in between whatever numbers we want
function randomIntBetween(min, max) {
    return Math.floor(Math.random() * (max - min + 1) + min);
}
console.log(randomIntBetween(1, 10));




// STRINGS
const str = 'hello';
console.log(str.toUpperCase());
console.log(str.length);
console.log(str.startsWith('he'));
console.log('   Hey there   '.trim());
// and many other methods.......



// Template Literals
console.log(`${str} there!`);


// Tagged Template
const prodName = 'JavaScript Course';
const prodPrice = 29.99;
function productDescription(strings, productName, productPrice) {
    console.log(strings);   // gets the full string in parts (parted by the template literals)
    console.log(productName);    // the first template literal value
    console.log(productPrice);    // the second template literal value

    // just to show some changes
    let priceCategory = 'cheap';
    if (productPrice > 20) {
        priceCategory = 'fair';
    }

    // returns part 1 of string + product name + part 2 of string + price category + part 3 of string
    return `${strings[0]}${productName}${strings[1]}${priceCategory}${strings[2]}`;

    // we can also create objects with this value and return them
    // return {name: productName, price: productPrice};
}
const productOutput = productDescription`This product ${prodName} is ${prodPrice}.`;
console.log(productOutput);


/* Regular Expressions (RegEx)
- help us work with strings
- searches for Pattern in a String */

const userInput1 = 'test@test.com';
const userInput2 = 'testtest.com';
// to check if it is a valid email address,
// checking if it includes @ and ., is not enough
console.log(userInput1.includes('@'));    // returns true
console.log(userInput2.includes('.'));    // returns true


// we can search for email pattern in the string

// Basic Construction of RegEx to Validate an Email
const regex1 = /^\S+@\S+\.\S+$/;
console.log(regex1.test(userInput2));    // returns false
console.log(regex1.test(userInput1));    // returns true


// This kind of construction of RegEx checks if the string contains this exact thing
const regex2 = /hello/;
console.log(regex2.test('hello there!'));    // returns true
console.log(regex2.test('hi there! hello again'));    // returns true
console.log(regex2.test('Hello too'));    // returns false, case sensitive


// Case Sensitive
const regex3 = /(h|H)ello/;
console.log(regex3.test('hello there!'));    // returns true
console.log(regex3.test('Hello too'));    // returns true

// Starting Character
const regex4 = /.here/;
console.log(regex4.test('Come here'));    // returns true
console.log(regex4.test('Are you there'));    // returns true


// Get information of the matched pattern
console.log(regex4.exec('Are you there'));    // returns the word, index, length etc.


// search for email/url or any other complex regex whenever needed to verify