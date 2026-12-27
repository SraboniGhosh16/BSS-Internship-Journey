// Pages
const gamePage = document.getElementById('game-page');
const scorePage = document.getElementById('score-page');
const splashPage = document.getElementById('splash-page');
const countdownPage = document.getElementById('countdown-page');

// Splash Page
const startForm = document.getElementById('start-form');
const radioContainers = document.querySelectorAll('.radio-container');
const radioInputs = document.querySelectorAll('input');
const bestScores = document.querySelectorAll('.best-score-value');

// Countdown Page
const countdown = document.querySelector('.countdown');

// Game Page
const itemContainer = document.querySelector('.item-container');

// Score Page
const finalTimeEl = document.querySelector('.final-time');
const baseTimeEl = document.querySelector('.base-time');
const penaltyTimeEl = document.querySelector('.penalty-time');
const playAgainBtn = document.querySelector('.play-again');


// Equations
let questionAmount = 0;
let equationsArray = [];
let playerGuessArray = [];
let bestScoreArray = [];

// Game Page
let firstNumber = 0;
let secondNumber = 0;
let equationObject = {};
const wrongFormat = [];

// Time
let timer;
let timePlayed = 0;
let baseTime = 0;
let penaltyTime = 0;
let finalTime = 0;
let finalTimeDisplay = '0.0';

// Scroll
let valueY = 0;


// Refresh Splash/Home Page Best Scores
function bestScoresToDOM() {
  // Update All Best Score Fields
  bestScores.forEach((bestScore, index) => {
    const bestScoreEl = bestScore;
    bestScoreEl.textContent = `${bestScoreArray[index].bestScore}s`;
  });
}


// Check Local Storage for Best Scores, Set bestScoreArray
function getSavedBestScores() {
  if (localStorage.getItem('bestScores')) {
    bestScoreArray = JSON.parse(localStorage.bestScores);
  } else {
    bestScoreArray = [
      { questions: 10, bestScore: finalTimeDisplay },
      { questions: 25, bestScore: finalTimeDisplay },
      { questions: 50, bestScore: finalTimeDisplay },
      { questions: 99, bestScore: finalTimeDisplay },
    ];
    localStorage.setItem('bestScores', JSON.stringify(bestScoreArray));
  }

  bestScoresToDOM();
}


// Update Best Score Array
function updateBestScore() {
  bestScoreArray.forEach((score, index) => {
    // Select correct Best Score to update
    if (questionAmount == score.questions) {
      // Return Best Score as number with one decimal
      const savedBestScore = Number(bestScoreArray[index].bestScore);

      // Update if the new final score is less or replacing zero
      if (savedBestScore === 0 || savedBestScore > finalTime) {
        bestScoreArray[index].bestScore = finalTimeDisplay;
      }
    }
  });

  // Update Splash Page
  bestScoresToDOM();

  // Save to Local Storage
  localStorage.setItem('bestScores', JSON.stringify(bestScoreArray));
}


// Reset Game
function playAgain() {
  gamePage.addEventListener('click', startTimer);

  scorePage.hidden = true;
  splashPage.hidden = false;

  equationsArray = [];
  playerGuessArray = [];
  valueY = 0;

  playAgainBtn.hidden = true;
}


// Show Score Page
function showScorePage() {
  // Show Play Again button after 1 second delay to avoid fast click
  setTimeout(() => {
    playAgainBtn.hidden = false;
  }, 1000);

  gamePage.hidden = true;
  scorePage.hidden = false;
}


// Format & Display Time in DOM
function scoresToDOM() {
  finalTimeDisplay = finalTime.toFixed(1);    // fixed to 1 decimal place
  baseTime = timePlayed.toFixed(1);
  penaltyTime = penaltyTime.toFixed(1);

  baseTimeEl.textContent = `Base Time: ${baseTime}s`;
  penaltyTimeEl.textContent = `Penalty: +${penaltyTime}s`;
  finalTimeEl.textContent = `${finalTimeDisplay}s`;

  updateBestScore();

  // Scroll to Top, then go to Score Page
  itemContainer.scrollTo({ top: 0, behavior: 'instant' });
  showScorePage();
}


// Stop Timer, Process Results, go to Score Page
function checkTime() {
  console.log(timePlayed);
  
  if (playerGuessArray.length == questionAmount) {
    console.log('Player Guessed Array:', playerGuessArray);
    clearInterval(timer);

    // Check for wrong guess, add penaltyTime
    equationsArray.forEach((equation, index) => {
      if (equation.evaluated === playerGuessArray[index]) {
        // Correct Guess, No Penalty
      } else {
        // Incorrect Guess, Add Penalty
        penaltyTime += 0.5;
      }
    });

    finalTime = timePlayed + penaltyTime;

    console.log('Time:', timePlayed, 'Penalty:', penaltyTime, 'Final Time:', finalTime);
    scoresToDOM();
  }
}


// Add a tenth of a second time to timePlayed
function addTime() {
  timePlayed += 0.1;
  checkTime();
}


// Start timer when any button in game page is clicked
function startTimer() {
  // Reset times
  timePlayed = 0;
  penaltyTime = 0;
  finalTime = 0;

  timer = setInterval(addTime, 100);
  gamePage.removeEventListener('click', startTimer);
}


// Scroll, Store user selection in playerGuessArray
function select(guessedTrue) {
  // console.log('Player Guessed Array:', playerGuessArray);
  
  // Scroll 80 more pixels (80px per item)
  valueY += 80;
  itemContainer.scroll(0, valueY);

  // Add player guess to array
  return guessedTrue ? playerGuessArray.push('true') : playerGuessArray.push('false');
}


// Displays Game Page
function showGamePage() {
  gamePage.hidden = false;
  countdownPage.hidden = true;
}


// Get Random Number up to a certain amount
function getRandomInt(max) {
  return Math.floor(Math.random() * Math.floor(max));
}


// Create Correct/Incorrect Random Equations
function createEquations() {
  // Randomly choose how many correct equations there should be
  const correctEquations = getRandomInt(questionAmount);
  console.log('Correct Equations:', correctEquations);

  // Set amount of wrong equations
  const wrongEquations = questionAmount - correctEquations;
  console.log('Wrong Equations:', wrongEquations);

  // Loop through for each correct equation, multiply random numbers up to 9, push to array
  for (let i = 0; i < correctEquations; i++) {
    firstNumber = getRandomInt(9);
    secondNumber = getRandomInt(9);
    
    const equationValue = firstNumber * secondNumber;
    const equation = `${firstNumber} x ${secondNumber} = ${equationValue}`;

    equationObject = { value: equation, evaluated: 'true' };
    equationsArray.push(equationObject);
  }

  // Loop through for each wrong equation, mess with the equation results, push to array
  for (let i = 0; i < wrongEquations; i++) {
    firstNumber = getRandomInt(9);
    secondNumber = getRandomInt(9);

    const equationValue = firstNumber * secondNumber;

    wrongFormat[0] = `${firstNumber} x ${secondNumber + 1} = ${equationValue}`;
    wrongFormat[1] = `${firstNumber} x ${secondNumber} = ${equationValue - 1}`;
    wrongFormat[2] = `${firstNumber + 1} x ${secondNumber} = ${equationValue}`;

    const formatChoice = getRandomInt(2);    // choose the format randomly
    const equation = wrongFormat[formatChoice];

    equationObject = { value: equation, evaluated: 'false' };
    equationsArray.push(equationObject);
  }

  console.log('Questions Array:', equationsArray);
  shuffle(equationsArray);
  // equationsToDOM();
}


// Add Equations to DOM
function equationsToDOM() {
  equationsArray.forEach((equation) => {
    // Item (div element)
    const item = document.createElement('div');
    item.classList.add('item');

    // Equation Text (h1 element)
    const equationText = document.createElement('h1');
    equationText.textContent = equation.value;

    // Append equationText to item, then item to itemContainer
    item.appendChild(equationText);
    itemContainer.appendChild(item);
  });
}


// Dynamically adding correct/incorrect equations
function populateGamePage() {
  // Reset DOM, Set Blank Space Above
  itemContainer.textContent = '';

  // Spacer
  const topSpacer = document.createElement('div');
  topSpacer.classList.add('height-240');

  // Selected Item
  const selectedItem = document.createElement('div');
  selectedItem.classList.add('selected-item');

  // Append
  itemContainer.append(topSpacer, selectedItem);

  // Create Equations, Build Elements in DOM
  createEquations();
  equationsToDOM();

  // Set Blank Space Below
  const bottomSpacer = document.createElement('div');
  bottomSpacer.classList.add('height-500');

  itemContainer.appendChild(bottomSpacer);
}


// displays countdown
function countdownStart() {
    countdown.textContent = '3';
    setTimeout(() => {
        countdown.textContent = '2';
    }, 1000);
    setTimeout(() => {
        countdown.textContent = '1';
    }, 2000);
    setTimeout(() => {
        countdown.textContent = 'GO!';
    }, 3000);
}


// countdown page
function showCountdown() {
    countdownPage.hidden = false;
    splashPage.hidden = true;

    countdownStart();
    // createEquations();
    populateGamePage();

    setTimeout(showGamePage, 4000);
}


// get the value from selected radio button
function getRadioValue() {
    let radioValue;
    radioInputs.forEach(radioInput => {
        if (radioInput.checked) {
            radioValue = radioInput.value;
        }
    });
    return radioValue;
}


// event listener to the form that selects amount of questions
function selectQuestionAmount(e) {
    e.preventDefault();
    questionAmount = getRadioValue();
    console.log('Question Amount:', questionAmount);

    if (questionAmount) {
        showCountdown();
    }
}


startForm.addEventListener('click', () => {
    radioContainers.forEach(radioEl => {
        radioEl.classList.remove('selected-label');

        if (radioEl.children[1].checked) {
            radioEl.classList.add('selected-label');
        }
    });
});

startForm.addEventListener('submit', selectQuestionAmount);
gamePage.addEventListener('click', startTimer);

// On Load
getSavedBestScores();