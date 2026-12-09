/* Iterable:
(Technically) Objects that implement the "iterable" protocol and have an iterator method.
(To Human) Objects where you can use the for-of loop.
Not every Iterable is an Array!
Iterable examples: NodeList, String, Map, Set
 */
/* Array-Like Object:
(Technically) Objects that have a length property and uses indexes to access them.
(To Human) Same as technical.
Not every array-like object is an Array!
Array-like Object examples: NodeList, String
 */



// Ways of Creating Arrays

const array1 = [1, 2, 3]; // most used. creates array with elements.
console.log(array1);

const array2 = new Array(); // []. creates empty array.
console.log(array2);

const array3 = new Array('Hi', 'Hello', 'There'); // creates array with elements.
console.log(array3);

const array4 = new Array(4, 5, 6); // creates array with elements.
console.log(array4);

const array5 = new Array(5); // creates empty array with length of 5.
console.log(array5);

const array6 = Array(7, 8, 9); // works same as new Array()
console.log(array6);

const array7 = Array.of(10, 11, 12); // creates array with elements. a special method on the globally available object: Array.
console.log(array7);

const array8 = Array.from('HELLO'); // converts an iterable or an array-like object (which isn't an array) to an Array.
console.log(array8);

// Array can contain: same/different type of data, nested array, multi-dimensional array
const array9 = ['cooking', 'sports'];
const array10 = [30, 'Max', {moreDetails: []}];
const array11 = [[1, 1.6], [-5.4, 2.1]];
// Iterating over multi-dimensional array
for (const data of array11) {
    for (const dataPoint of data) {
        console.log(dataPoint);
    }
}



// Adding new Element to the end of an Array and returns the new length
const newLength1Array9 = array9.push('reading');
console.log(array9);
console.log(newLength1Array9);

// Adding new Element to the beginning of an Array and returns the new length
const newLength2Array9 = array9.unshift('photography');
console.log(array9);
console.log(newLength2Array9);

// Removing Element from the end of an Array and returns the deleted element
const elementRemoved1Array9 = array9.pop();
console.log(array9);
console.log(elementRemoved1Array9);

// Removing Element from the beginning of an Array and returns the deleted element
const elementRemoved2Array9 = array9.shift();
console.log(array9);
console.log(elementRemoved2Array9);

// Replacing Element in an Array
array9[1] = 'coding';
console.log(array9);

// Adding Element with arbitary index number (returns undefined with empty slots in between if the index number is bigger. not a good practice)
//array9[5] = 'reading';
//console.log(array9);



// Splice Method
// Insert Elements inside an Array using Splice Method
// (syntax: array.splice(startIndex, deleteCount, item1, item2,..))
// default of startIndex is 0 and deleteCount is the length of the array
array9.splice(1, 0, 'photography', 'travel', 'reading'); // adding elements without deleting anything
console.log(array9);

// Delete Elements inside an Array using Splice Method
// (syntax: array.splice(startIndex, deleteCount, item1, item2,..))
const splicedElement1 = array9.splice(0, 1); // deleting element without inserting anything, returns the deleted element
console.log(array9);
console.log(splicedElement1);

const splicedElement2 = array9.splice(-1, 1); // goes to the last element and deletes 1 element
console.log(array9);
console.log(splicedElement2);

const splicedElement3 = array9.splice(1, 1, 'coding'); // replaces the element at index 1
console.log(array9);
console.log(splicedElement3);



// Copying an Array
const array12 = [1, 5.3, 1.5, 10.99, -5, 10];
const copiedArray12 = array12;  // copies the array but changes made in one gets reflected on another. because arrays are reference values.
copiedArray12.push(-25);  // change is also reflected in the main array
console.log(array12, copiedArray12);
// to avoid this we use spread operator


// Slice Method
// Makes copy of an array and stores it into a new array
const slicedArray12 = array12.slice();  // copies the full array
slicedArray12.push(7.77);  // change is not reflected in the main array
console.log(array12, slicedArray12);

// Copy a part of an array or range of elements from an array
const sliced2Array12 = slicedArray12.slice(2, 6);
console.log(sliced2Array12);


// Concat Method
const concatArray1_4 = array1.concat(array4);
console.log(concatArray1_4);
const concatArray9 = array9.concat(['travel', 'cooking', 'coding']); // adding new data at the end using concat
console.log(concatArray9);



// indexOf() and lastIndexOf() an Element
console.log(concatArray9.indexOf('coding'));  // returns the first matching value's index
console.log(concatArray9.lastIndexOf('coding'));  // returns the last matching value's index

const array13 = [{name: 'Max'}, {name: 'Jane'}];
console.log(array13.indexOf({name: 'Max'}));  // this will return -1 (means not found)
// indexOf()/lastIndexOf() does not work on objects stored in array
// to fix this issue we use find() and findIndex()



// find() & findIndex() Method
const max = array13.find((person, idx, persons) => {
    return person.name === 'Max';
});
console.log(max);

const maxIndex = array13.findIndex((person, idx, persons) => {
    return person.name === 'Max';
});
console.log(maxIndex);


// includes() Method
console.log(array9.includes('photography'));


// Alternative to For-Of loop => forEach loop
const prices = [10.99, 5.99, 3.99, 6.59];
const tax = 0.19;
const taxAdjustedPrices1 = [];
// for of loop
for (const price of prices) {
    taxAdjustedPrices1.push(price * (1 + tax));
}
console.log(taxAdjustedPrices1);
// forEach loop
const taxAdjustedPrices2 = [];
prices.forEach((price, idx, prices) => {
    const priceObj = { index: idx, taxAdjustedPrice: price * (1 + tax)}; // a new object can be created with the index number
    taxAdjustedPrices2.push(priceObj);
});
console.log(taxAdjustedPrices2);



// map() Method
const taxAdjustedPricesMap = prices.map((price, idx, prices) => {
    const priceObj = { index: idx, taxAdjustedPrice: price * (1 + tax)}; // a new object can be created with the index number
    return priceObj;
});
console.log(taxAdjustedPricesMap);



// sort() Method
const sortedArray9 = concatArray9.sort();
console.log(sortedArray9);
console.log(prices.sort());  // sort() cannot sort numerical values

// to sort numerical values:
const sortedPrices = prices.sort((a, b) => {
    if (a > b) {
        return 1;
    } else if ( a === b ) {
        return 0;
    } else {
        return -1;
    }
});
console.log(prices);

// reverse() Method
// to reverse an array
console.log(prices.reverse());



// filter() Method
// const filteredPrices = prices.filter((price, idx, prices) => {
//     return price > 6;
// });
// same code using shortened Arrow Function
const filteredPrices = prices.filter(price => price > 6);
console.log(filteredPrices);


// reduce() Method
// reduces array of numbers to a single number
const sumPrices = prices.reduce((prevValue, curValue) => {
    return prevValue + curValue;
}, 0); // initial prevValue is set to 0
console.log(sumPrices);


// split() Method
// Converting a String which is seperated by special character to an Array
const data = 'new york;10.99;2000';
const transformedData = data.split(';');
console.log(transformedData);
transformedData[1] = +transformedData[1]; // converting string to int
console.log(transformedData);


// join() Method
// Converting an Array to a String that is seperated by special character
const nameFragments = ['Max', 'Mayfield'];
const fullName = nameFragments.join(' ');
console.log(fullName);




// Spread Operator
// Copying an array to a new array that will not reflect the changes made into another
const copiedNameFragments = [...nameFragments];
nameFragments.push('Ms'); // changes will not be reflected
console.log(nameFragments, copiedNameFragments);

const persons = [{name: 'Max', age: 20}, {name: 'Jane', age: 22}];
const copiedPersons = [...persons];   // copying all the elements of the array which means copying the addresses of the objects

persons.push({name: 'Erica', age: 15});  // this change will not be reflected
console.log(persons, copiedPersons);

persons[1].age = 21;  // this change will reflect because the address is copied
console.log(persons, copiedPersons);
// to avoid this we can copy the array of objects in a brand new array of objects using map() method
const copiedPersonsMap = [...persons.map(person => ({
    name: person.name,
    age: person.age
}))];
// now no changes will be reflected
persons.pop();
persons[0].age = 19;
console.log(persons, copiedPersonsMap);

// To pass all the values/elements of an array
console.log(Math.min(prices));  // will not work, as we need to pass values here, not array
console.log(Math.min(...prices));  



const nameData = ['Max', 'Mayfield', 'Ms', 20];
// const firstName = nameData[0];
// const lastName = nameData[1];
// Store data to customized name instead of 0/1
const [ firstName, lastName, ...otherInformation ] = nameData;  
// firstName. lastName contains elements at index 0, 1 respectively
// ...otherInformation collects the remaining element of the array into an array using Rest Operator
console.log(firstName, lastName, otherInformation);