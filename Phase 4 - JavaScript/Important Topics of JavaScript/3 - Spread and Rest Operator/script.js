// Spread Operator
const num1 = [1, 2, 3];
const num2 = [4, 5, 6];

const finalArray = [...num1, ...num2];
console.log("Merging 2 Arrays using Spread Operator:", finalArray);

// Rest Operator
function merge(...numbers) {
    return numbers;
}
console.log("Merging 2 Arrays using Rest Operator:", merge(num1, num2).flat());