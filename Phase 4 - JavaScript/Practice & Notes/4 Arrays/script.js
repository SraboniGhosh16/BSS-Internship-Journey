// Arrays: collection of items
console.log("Let's Start with JavaScript Arrays!");

// Arrays stores same type of information linearly
let marks = [97, 85, 92, 76, 50];
console.log(marks);
console.log("Length of the Array using length property:", marks.length);
console.log("Array is a special type of:", typeof marks);

// Array indices
console.log("Marks at the 4th position is:", marks[3]);
console.log("Marks at the 50th position (which is not there) is:", marks[50]);

console.log("Change the Marks at the 3rd position to 62:", marks[3] = 62);
// so array is mutable in JS, but string is immutable

// Looping over Array
let names = ["Steve", "Jane", "Will", "Max", "Dustin", "Lucas", "Mike"];
console.log("Print Array Items using for loop: ")
for (let idx = 0; idx < names.length; idx++) {
    console.log(names[idx]);
}

console.log("Print Array Items using for-of loop: ")
for (let name of names) {
    console.log(name.toUpperCase());
}

console.log("Print Array Items using for-in loop: ")
for (let idx in names) {
    console.log(names[idx].toLowerCase());
}

// find average of the numbers in an array
console.log("The marks are:", marks);
let sum = 0;
for (let value of marks) {
    sum += value;
}
let avg = sum / marks.length;
console.log(`Average marks of the class is: ${avg}`);

// Change the prices with 10% offer price
let prices = [250, 645, 300, 900, 50];
console.log(`Initial Prices in the Array : ${prices}`);
for (let value in prices) {
    console.log("Initial price:", prices[value]);
    let offer = prices[value] / 10;
    prices[value] -= offer;
    console.log("Price after 10% Offer:", prices[value]);
}
console.log(`Prices After Offer in the Array : ${prices}`);


// Array Methods
// push(): add to end, pop(): delete from end & return, toString(): converts array to string

let groceries = ["potato", "apple", "tomato", "chips", "orange"];
console.log(`Initial items: ${groceries}`);
groceries.push("milk", "bread");
console.log(`After push/adding items: ${groceries}`);

let deletedItem = groceries.pop();
console.log(`After pop/deleting item: ${groceries}`);
console.log(`Deleted item: ${deletedItem}`);

console.log("Printing the array normally:", groceries);
console.log("Printing the array to string:", groceries.toString());

// Concat
let arrEvens = [8, 56, 94];
let arrOdds = [3, 43, 77];
let arrFloats = [5.3, 65.3, 99.9];

console.log("Printing the concatinated array:", arrEvens.concat(arrOdds));
console.log("Printing the concatinated array:", arrEvens.concat(arrOdds, arrFloats));

// unshift(): add to start, shift(): delete from start & return
console.log("Printing the initial items:", groceries);
groceries.unshift("salt", "sugar");
console.log("After adding item(s) at the start:", groceries);
let deletedsItem = groceries.shift();
console.log("After deleting item at the start:", groceries);
console.log("Deleted item:", deletedsItem);

// slice(): returns a piece of the array without changing the original array
console.log("Getting the slice of the items: ", groceries.slice(1, 5)); // ending index is non-exclusive in JS

// splice(): changes original array by adding, removing or replacing
// splice(startIndex, deleteCount, newElement1,...);

let arr = [1, 2, 3, 4, 5, 6];
console.log("Printing the Initial Array:", arr);
// Add element using splice()
arr.splice(2, 0, 101);
console.log("Adding element using splice at 2nd position:", arr);

// Delete element using splice()
arr.splice(3, 1);
console.log("Deleting element using splice from 4th position:", arr);

// Replace element using splice()
arr.splice(2, 1, 3);
console.log("Replacing element using splice at 3rd position:", arr);

// Deleting everything after an index using splice()
arr.splice(3);
console.log("Deleting every element from the 3rd index:", arr);

// practice
let companies = ["Microsoft", "Google", "Meta", "Netflix", "Oracle"];
console.log("Initial Company Array:", companies);
// remove the first company
companies.shift();
console.log("After removing the first company:", companies);
// replace Netflix and add Amazon in it's place
companies.splice(2, 1, "Amazon");
console.log("After replacing Netflix with Amazon:", companies);
// add Uber at the end
companies.push("Uber");
console.log("After adding Uber at the end:", companies);