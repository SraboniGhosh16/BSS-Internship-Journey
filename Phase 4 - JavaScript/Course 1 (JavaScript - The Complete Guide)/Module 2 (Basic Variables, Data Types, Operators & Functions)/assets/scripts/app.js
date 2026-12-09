// -------- Notes --------
/* let: a data container/storage, where the value can change
const: a data container/storage, where the value must not change */

/* Variable naming: camelCase (best practice). case sensitive. only letters & digits. starting with $ and _ is allowed.
 user_name (allowed but bad practice). starting with numbers and special characters is not allowed. keywords not allowed. */

// Operators: add (+), subtract (-), multiply (*), divide (/), modulus (%), exponentiation (**), assign (=)
// Shortcut Operators: +=, -=, *=, /= (performs calculation and re-assign result to variable)
// Increment/Decrement Operator: value++, value--, ++value, --value

/* Data Types: numbers, strings (inside "" double quotes/'' single quote/`` backticks for template literal),
boolens (true/false), objects ({}, important for grouped/related data, helps to organize data),
arrays ([], list of data, unknown amout of data. special type of object) */

/* Strings: character after backslash \ inside a string is escaped. set white-space: pre to see the spaces/new lines in string.
let errorMessage = 'An Error \n \'Occurred!'; */

/* Special Data Types: undefined (default value of uninitialized variables),
null (never assumed by default, can be assigned to rset/clear a variable),
NaN (not a type. invalid calculations error. type of number) */

/* Function: define with or without parameters and then call the same. can return data.
Functions can use gloablly declared data.
but local/block-scope data (declared inside of function) cannot be used outside of the function.
the only way to know a data executed inside a function is by returning it. */

// declare data before execution. order matters here.
// for functions declaration order does not matter.

/* Convert Data Type
convert user input to number: parseInt(), parseFloat()
convert number to string: .toString */

/* Keywords: typeof (returns the data type) */


// -------- Practice Code --------
const defaultResult = 0;
let currentResult = defaultResult;
let logEntries = [];

function getUserInput() {
    return parseInt(userInput.value);
}

function createAndWriteOutput(operator, resultBeforeCalc, calcNumber) {
    const calculationDescription = `${resultBeforeCalc} ${operator} ${calcNumber}`;
    outputResult(currentResult, calculationDescription);
}

function writeToLog(operationIdentifier, prevResult, operationNumber, newResult) {
    const logEntry = {
        operation: operationIdentifier,
        prevResult: prevResult,
        number: operationNumber,
        result: newResult
    };

    logEntries.push(logEntry);
    // console.log(logEntry.operation);
    console.log(logEntries);
}

function add() {
    const enteredNumber = getUserInput();
    const initialResult = currentResult;
    currentResult += enteredNumber;
    createAndWriteOutput('+', initialResult, enteredNumber);
    writeToLog('ADD', initialResult, enteredNumber, currentResult);
}

function subtract() {
    const enteredNumber = getUserInput();
    const initialResult = currentResult;
    currentResult -= enteredNumber;
    createAndWriteOutput('-', initialResult, enteredNumber);
    writeToLog('SUBTRACT', initialResult, enteredNumber, currentResult);
}

function multiply() {
    const enteredNumber = getUserInput();
    const initialResult = currentResult;
    currentResult *= enteredNumber;
    createAndWriteOutput('*', initialResult, enteredNumber);
    writeToLog('MULTIPLY', initialResult, enteredNumber, currentResult);
}

function divide() {
    const enteredNumber = getUserInput();
    const initialResult = currentResult;
    currentResult /= enteredNumber;
    createAndWriteOutput('/', initialResult, enteredNumber);
    writeToLog('DIVIDE', initialResult, enteredNumber, currentResult);
}

// Listening to Events
addBtn.addEventListener('click', add);

subtractBtn.addEventListener('click', subtract);

multiplyBtn.addEventListener('click', multiply);

divideBtn.addEventListener('click', divide);

// const additionResult = add(2, 5);
// currentResult = additionResult; //(currentResult + 10) * 3 / 2 - 1;
// let calculationDescription = `(${defaultResult} + 10) * 3 / 2 - 1`;

// outputResult(currentResult, calculationDescription);