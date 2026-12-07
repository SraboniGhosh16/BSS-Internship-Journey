// Array Methods
const food = ['apple', 'orange', 'pear', 'tomato', 'banana', 'potato', 'pear'];
const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const randomNumbers = [1, 30, 4, 21, 100000];
let decimals = [10, 20, 30, 40, 50, 60, 70];

// forEach()
console.log("Usinf forEach() method: ")
food.forEach ((item) => {
    console.log(item);
});


// map()
console.log("Usinf map() method: ")
const doubleTheNumbers = numbers.map ((item) => {
    return item * 2;
});
console.log("Double of each Element of Numbers Array is:", doubleTheNumbers);

// filter() method
console.log("Using filter() method: ");
const evenNumbers = numbers.filter ((item) => {
    return item % 2 == 0;
});
console.log("Even Numbers from the Numbers Array are:", evenNumbers);

// concat() method
console.log("Using concat() method: ");
const array1 = ["a", "b", "c"];
const array2 = ["d", "e", "f"];
const array3 = array1.concat(array2);
console.log("Result of Concatinating Array1 and Array2:", array3);


// find() method
console.log("Using find() method: ");
const find5 = numbers.find ((item) => {
    return item > 4;
});
console.log("Finding 5 from the Numbers Array:", find5);

// findIndex() method
console.log("Using findIndex() method: ");
const indexOfTomato = food.findIndex ((item) => {
    return item === 'tomato';
});
console.log("Index of Tomato in the Food Array is:", indexOfTomato);

// indexOf() method
console.log("Using indexOf() method: ");
const indexOfPear = food.indexOf('pear');
console.log("First Index of Pear in the Food Array is:", indexOfPear);

// lastIndexOf() method
console.log("Using lastIndexOf() method: ");
const indexOfPear2 = food.lastIndexOf('pear');
console.log("Last Index of Pear in the Food Array is:", indexOfPear2);

// some() method
console.log("Using some() method: ");
const hasBanana = food.some ((item) => {
    return item === 'banana';
});
console.log("Banana is present in the Food Array:", hasBanana);

// every() method
console.log("Using every() method: ");
const isAllEven = numbers.every ((item) => {
    return item % 2 == 0;
});
console.log("Every number in the Numbers Array is Even:", isAllEven);


// includes() method
console.log("Using includes() method: ");
const includesApple = food.includes('apple');
console.log("Food Array includes Apple:", includesApple);

// push() method
console.log("Using push() method: ");
const newLength1 = food.push('onion', 'mango', 'green apples');
console.log("Food Array after Adding few Elements at the End:", food);
console.log("New Length Food Array:", newLength1);

// unshift() method
console.log("Using unshift() method: ");
const newLength2 = food.unshift('muskmelon', 'watermelon', 'lichi', 'garlic');
console.log("Food Array after Adding few Elements at the Beginning:", food);
console.log("New Length Food Array:", newLength2);

// pop() method
console.log("Using pop() method: ");
const poppedItem1 = food.pop();
console.log("Food Array after Removing the Last Item:", food);
console.log("Item Removed from the Food Array is:", poppedItem1);

// shift() method
console.log("Using shift() method: ");
const poppedItem2 = food.shift();
console.log("Food Array after Removing the First Item:", food);
console.log("Item Removed from the Food Array is:", poppedItem2);

// toString() method
console.log("Using toString() method: ");
console.log("Converting Array to String, Separated by Commas:", numbers.toString());

// join() method
console.log("Using join() method: ");
console.log("Converting Array to String with Cusmotized Separator:", numbers.join(' + '));

// fill() method
console.log("Using fill() method: ");
console.log("Filling index 2-5 as 90:", decimals.fill(90, 2, 5));

// copyWithin() method
console.log("Using copyWithin() method: ");
console.log([1, 2, 3, 4, 5].copyWithin(2));
// [1, 2, 1, 2, 3]
console.log([1, 2, 3, 4, 5].copyWithin(0, 3));
// [4, 5, 3, 4, 5]
console.log([1, 2, 3, 4, 5].copyWithin(0, 3, 4));
// [4, 2, 3, 4, 5]

// slice() method
console.log("Using slice() method: ");
console.log("Slicing the Numbers Array from 2nd-5th index:", numbers.slice(2, 6));

// splice() method
console.log("Using splice() method: ");
const months = ["Jan", "March", "April", "June"];
months.splice(1, 0, "Feb");
// Inserts at index 1
console.log(months);
// Expected output: Array ["Jan", "Feb", "March", "April", "June"]
months.splice(4, 1, "May");
// Replaces 1 element at index 4
console.log("Splicing the Months Array:", months);
// Expected output: Array ["Jan", "Feb", "March", "April", "May"]


// sort() method
console.log("Using sort() method: ");
console.log("Sorting the Food Array:", food.sort());
console.log("Sorting the Random Numbers Array:", randomNumbers.sort());

randomNumbers.sort((a, b) => {
    return a - b;
});
console.log(randomNumbers);

// reverse() method
console.log("Using reverse() method: ");
console.log("Reversing the order of the Months Array:", months.reverse());

// from() method
console.log("Using Array.from(items) method: ");
console.log(Array.from("abcde"));
console.log(Array.from("12345"));
console.log("Using Array.from(items, mapFunction) method to store numbers as Array: ");
console.log(Array.from("12345", (element) => Number(element)));


// entries() method
console.log("Using entries() method: ");
const a = ['a', 'b', 'c'];
console.log(a.entries()); // returns new iterable iterator object
for (const element of a.entries()) {
    console.log(element);
}

// keys() method
console.log("Using keys() method: ");
// const a = ['a', 'b', 'c'];
console.log(a.keys()); // returns new iterable iterator object
for (const element of a.keys()) {
    console.log(element);
}

// values() method
console.log("Using values() method: ");
// const a = ['a', 'b', 'c'];
console.log(a.values()); // returns new iterable iterator object
for (const element of a.values()) {
    console.log(element);
}


// reduce() method
console.log("Using reduce() method: ");
function reducerSum (prevValue, currentValue) {
    return prevValue + currentValue;
}
const sum = [1, 2, 3, 4, 5].reduce(reducerSum);
console.log("The Array is Reduced as Sum to:", sum);

// reduceRight() method
console.log("Using reduceRight() method: ");
function reducerSubtract (prevValue, currentValue) {
    return prevValue - currentValue;
}
const subtraction = [1, 2, 3, 4, 5].reduce(reducerSubtract, 20);
console.log("The Array is Reduced as Subtraction to:", subtraction);


// flat() method
console.log("Using flat() method: ");
nestedArray = [0, 1, [2, [3, [4, 5]]]];
console.log(nestedArray);
console.log(nestedArray.flat());
console.log(nestedArray.flat(2));
console.log(nestedArray.flat(3));

// flatMap() method
const nestedNumbers = [[2, 5], [3, 8]];

const result1 = nestedNumbers.map((array) => {
    return [array[0] + array[1]];
}).flat();
console.log("Using flat() on map() function:", result1);

const result2 = nestedNumbers.flatMap((array) => {
    return [array[0] + array[1]];
});
console.log("Using flatMap() function:", result2);

// console.log(food);
// console.log(numbers);
// console.log(decimals);