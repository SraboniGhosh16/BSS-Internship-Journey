// -------- Notes --------
// Boolean Operators: ==, !, !=, >, <, >=, <=, ===, !== (objects are never equal)

/* Conditional Loops: if statement, if-else statement, else if statement */

// Conditional Operators: &&, ||

/* Boolean Tricks:
!!: Boolean Coercion via double NOT operator,
eg. !!1 == true and !!"" == false.

||: Default value assignment via OR operator,
eg. const name = someInput || 'Max' (someInput if not falsy, 'Max' otherwise).

&&: Use value if condition is true via AND operator,
eg. const name = isLoggedIn && 'Max' ('Max' is set if isLoggedIn is true, false otherwise). */


// -------- Practice Code --------
const defaultResult = 0;
let currentResult = defaultResult;
let logEntries = [];
// let calculationDescription = '';

function getUserInput() {
    return parseInt(userInput.value);
}

function createAndWriteOutput(operator, resultBeforeCalc, calcNumber) {
    const calculationDescription = `${resultBeforeCalc} ${operator} ${calcNumber}`;
    
    /* removed const calculationDescription and added this if-else loop to show all the numbers and operators
    if (!calculationDescription) {
        calculationDescription = `${calcNumber}`;
    } else {
        calculationDescription += ` ${operator} ${calcNumber}`;
    } */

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

function calculateResult(calculationType) {
    const enteredNumber = getUserInput();
    const initialResult = currentResult;
    let mathOperator;

    if (calculationType !== 'ADD' && calculationType !== 'SUBTRACT' && calculationType !== 'MULTIPLY' && calculationType !== 'DIVIDE' || !enteredNumber) {
        return;
    }

    if (calculationType === 'ADD') {
        currentResult += enteredNumber;
        mathOperator = '+';
    } else if (calculationType === 'SUBTRACT') {
        currentResult -= enteredNumber;
        mathOperator = '-';
    } else if (calculationType === 'MULTIPLY') {
        currentResult *= enteredNumber;
        mathOperator = '*';
    } else if (calculationType === 'DIVIDE') {
        currentResult /= enteredNumber;
        mathOperator = '/';
    }
    
    createAndWriteOutput(mathOperator, initialResult, enteredNumber);
    writeToLog(calculationType, initialResult, enteredNumber, currentResult);
}

function add() {
    calculateResult('ADD');
    /* const enteredNumber = getUserInput();
    const initialResult = currentResult;
    currentResult += enteredNumber;
    createAndWriteOutput('+', initialResult, enteredNumber);
    writeToLog('ADD', initialResult, enteredNumber, currentResult); */
}

function subtract() {
    calculateResult('SUBTRACT');
    /* const enteredNumber = getUserInput();
    const initialResult = currentResult;
    currentResult -= enteredNumber;
    createAndWriteOutput('-', initialResult, enteredNumber);
    writeToLog('SUBTRACT', initialResult, enteredNumber, currentResult); */
}

function multiply() {
    calculateResult('MULTIPLY');
    /* const enteredNumber = getUserInput();
    const initialResult = currentResult;
    currentResult *= enteredNumber;
    createAndWriteOutput('*', initialResult, enteredNumber);
    writeToLog('MULTIPLY', initialResult, enteredNumber, currentResult); */
}

function divide() {
    calculateResult('DIVIDE');
    /* const enteredNumber = getUserInput();
    const initialResult = currentResult;
    currentResult /= enteredNumber;
    createAndWriteOutput('/', initialResult, enteredNumber);
    writeToLog('DIVIDE', initialResult, enteredNumber, currentResult); */
}

// Listening to Events
addBtn.addEventListener('click', add);

subtractBtn.addEventListener('click', subtract);

multiplyBtn.addEventListener('click', multiply);

divideBtn.addEventListener('click', divide);