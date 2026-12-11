// ------------------ NOTES with Examples & Practices ------------------

/* Pure Functions
- it is a Function which for Some Given Inputs/Arguments ALWAYS Procduces the SAME Output.
- does NOT trigger any SIDE effects or does NOT Change something outside of the Function. */
// Pure Function Example:
function add(num1, num2) {
    return num1 + num2;
}
console.log(add(2, 5));   // always gives the same output
console.log(add(12, 15));



/* Impure Functions
- a function that is not Pure.
- it is a Function which for Some Given Inputs/Arguments may NOT ALWAYS Procduces the SAME Output.
- MAY trigger SIDE effects or Change something outside of the Function. */
// Impure Function Example:
function addRandom(num) {
    return num + Math.random();
}
console.log(addRandom(5));   // does not give the same output

// Impure Function Example (introduces side effects):
let prevResult = 0;
function addMoreNumbers(num1, num2) {
    const sum = num1 + num2;
    prevResult = sum;   // side effect
    return sum;
}
console.log(addMoreNumbers(10, 75));
// Impure Function Example (side effects):
const hobbies = ['Sports', 'Cooking'];
function printHobbies(h) {
    h.push('New Hobby');
    console.log(h);
}
printHobbies(hobbies);

// Pure Functions are better in general to avoid Side Effects



/* Factory Functions
- it is a Function that Produces ANOTHER Function.
- MAY trigger SIDE effects or Change something outside of the Function. */
// Factory Function Example:
// with Basic Function
function calculateTax(amount, tax) {
    return amount * tax;
}
const vatAmount = calculateTax(100, 0.19);
const incomeTax = calculateTax(100, 0.25);
// we may need to call this function multiple times with different amount but same tax value
// rather than calling the function with the same argument, we can use
// Factory Function:
function createTaxCalculator(tax) {
    function calculateTax(amount) {
        return amount * tax;
    }
    return calculateTax;
}
const calculateVatAmount = createTaxCalculator(0.19);
const calculateIncomeTaxAmount = createTaxCalculator(0.25);
console.log(calculateVatAmount(100));
console.log(calculateIncomeTaxAmount(100));



// EVERY FUNCTION IN JavaScript is a CLOSURE
/* CLOSURE
- A closure in JavaScript is a function that retains access to variables from its outer lexical scope
even after that outer function has finished executing. 
- JavaScript creates closures automatically at function creation time.
- This behavior is based on lexical scoping, meaning scope is determined by where functions are defined in the source code.

- when we call a function it uses the lastest value of userName (variable) available (at the time of calling the function)
*/
let userName1 = 'Max';
function greetUser1() {
    console.log('Hi', userName1);
}
greetUser1();    // here userName is assigned to Max
userName1 = 'Jane';
greetUser1();    // now userName is assigned to Jane

// works same even when the global variable is assigned to different variable inside the function
let userName2 = 'Max';
function greetUser2() {
    let name1 = userName2;
    console.log('Hello', name1);
}
greetUser2();    // here userName is assigned to Max
userName2 = 'Jane';
greetUser2();    // now userName is assigned to Jane

// but if we assign the variable inside the function to hard coded value and use that,
// the global variable will be ignored.
// as lexical behavior suggests, function's variable will look for latest value of the variable if it is not already inside the function
function greetUser3() {
    let name2 = 'Anna';
    console.log('Hello', name2);
}
let name2 = 'Max'
greetUser3();    // here name2 is assigned to Anna inside the function already
// if we do not assign any value to name2 variable inside the function, then it will print 'Max'



/* RECURSION
- Recursion in JavaScript is a technique where a function
calls itself until it reaches a base case.
- Recursion means solving a problem by breaking it into smaller versions of itself.
- A recursive function must include:
    Base case: the stopping condition.
    Recursive case: the function calling itself with modified input.
*/
// In Basic Way
function powerOf1(x, n) {
    let result = 1;
    for (let i = 0; i < n; i++) {
        result *= x;
    }
    return result;
}
console.log(powerOf1(2, 3));

// Using Recursion
function powerOf2(x, n) {
    if (n === 1) {
        return x;   // the base case
    }
    return x * powerOf2(x, n - 1);    // calls the same function again, till reaches the base case
}
console.log(powerOf2(2, 3));
// Make it even shorter
function powerOf3(x, n) {
    return n === 1 ? x : x * powerOf3(x, n - 1);
}
console.log(powerOf3(2, 3));

// More Example of Recursion

// Nested Objects in Folders-Subfolders Structure:
const myself = {
    name: 'Max',
    friends: [
        {
            name: 'Jane',
            friends: [
                {
                    name: 'Mike',
                    friends: [
                        {
                            name: 'Will'
                        },
                        {
                            name: 'Dustin'
                        }
                    ]
                },
                {
                    name: 'Lucas'
                }
            ]
        },
        {
            name: 'Anna'
        }
    ]
};

function printFriendNamesComplex(person) {
    for (const friends of person.friends) {
        for (const friendsFriends of friends.friends) {
            // .........
            // we can't go like this, because we don't know how many friends have friends,
            // and if those friends have friends or not..
            // so handling nested Objects like this is not possible
        }
    }
};
// as we don't know how many levels of nesting we have, we can't use for loop
// we have to use Recursion

function printFriendNames(person) {
    const collectedNames = [];

    if (!person.friends) {
        return [];     // base case, when person do not have any friends
    }

    for (const friend of person.friends) {
        collectedNames.push(friend.name);    // direct friends
        collectedNames.push(...printFriendNames(friend));    // recursive case, search for friends of person/friend
    }

    return collectedNames;
}
console.log(printFriendNames(myself));