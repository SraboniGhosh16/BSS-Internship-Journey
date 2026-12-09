/* Arrays:
- Store (nested) data of any kind and length
- Iterable, also many special array methods available
- Order is guaranteed, duplicates are allowed, zero-based index to access elements
 */

/* Sets:
- Store (nested) data of any kind and length
- Iterable, also some special sets methods available
- Order is NOT guaranteed, duplicates are NOT allowed, no index-based access
 */

/* Maps:
- Store key-value data of any kind and length, any key values are allowed
- Iterable, also some special map methods available
- Order is guaranteed, duplicate keys are NOT allowed, key-based access
 */



// Creating Set
const ids1 = new Set();  // creates an empty set
const ids = new Set([1, 2, 3]);  // creates a set with these values
console.log(ids);

console.log(ids[1]);  // returns undefined
// Access Elements inside Set
console.log(ids.has(1));  // returns true if the element is in there, otherwise false



// Adding Element in Set
ids.add(2);  // adding duplicate values does not do anything
console.log(ids);
ids.add(4);
console.log(ids);

// Deleting Element in Set
ids.delete(5);  // deleting a value that is not inside the set does not do anything
console.log(ids);
ids.delete(4);
console.log(ids);



const ids2 = new Set(['Hi', 'from', 'set']);
// Using entries(), entry can return an iterable that yields the set values twice
for (const entry of ids2.entries()) {
    console.log(entry);
}
// To get the set values once, we can pass index value to entry
for (const entry of ids2.entries()) {
    console.log(entry[0]);
}
// Alternatively, use values() instead of entries().
// This returns an iterable that only yields the set values once
for (const value of ids2.values()) {
    console.log(value);
}



// Maps
const person1 = {name: 'Max'};
const person2 = {name: 'Jane'};
// Creating Map
// syntax: Map([['key', 'some value']])
const personData = new Map([[person1, [{age: 22, gender: 'female'}]]]);
console.log(personData);

// Extract data of a Key from Map
console.log(personData.get(person1));

// Adding Element in Map
personData.set(person2, [{age: 24, gender: 'female'}]);
console.log(personData);


// Using entries(), entry can return an iterable that yields the set values twice
// in Map, we always have 2 values for each element: key & values, so entries is useful here
// To acces both key & values
for (const entry of personData.entries()) {
    console.log(entry);
}

// To access only the keys
for (const key of personData.keys()) {
    console.log(key);
}

// To access only the values
for (const value of personData.values()) {
    console.log(value);
}

console.log(personData.size);



// weakSet & weakMap
// way less methods available and garbage collection works here



// Maps vs Objects
/* Maps
- Can use ANY values (and types) as keys
- Better performance for large quantities of data
- Better performance when adding + removing data frequently */

/* Maps
- Only may use strings, numbers or symbols as keys
- Perfect for small/medium-sized sets of data
- Easier/quicker to create (typically also with better performance) */