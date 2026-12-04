// -------- Notes --------
/* Boolean Tricks:
!!: Boolean Coercion via double NOT operator,
eg. !!1 == true and !!"" == false.

||: Default value assignment via OR operator,
eg. const name = someInput || 'Max' (someInput if not falsy, 'Max' otherwise).

&&: Use value if condition is true via AND operator,
eg. const name = isLoggedIn && 'Max' ('Max' is set if isLoggedIn is true, false otherwise). */



// -------- Code --------
// Attack Button
const ATTACK_VALUE = 10;
const STRONG_ATTACK_VALUE = 17;
const MONSTER_ATTACK_VALUE = 14;
const HEAL_VALUE = 20;

// To Avoid Typo
const MODE_ATTACK = 'ATTACK';
const MODE_STRONG_ATTACK = 'STRONG_ATTACK';

const LOG_EVENT_PLAYER_ATTACK = 'PLAYER_ATTACK';
const LOG_EVENT_STRONG_PLAYER_ATTACK = 'PLAYER_STRONG_ATTACK';
const LOG_EVENT_MONSTER_ATTACK = 'MONSTER_ATTACK';
const LOG_EVENT_PLAYER_HEAL = 'PLAYER_HEAL';
const LOG_EVENT_GAME_OVER = 'GAME_OVER';

// Takes Input from the User
// const enteredValue = prompt('Maximum Life for You and the Monster: ', '100');

// let chosenMaxLife = parseInt(enteredValue);

// Handling Errors
function getMaxLifeValues() {
    const enteredValue = prompt('Maximum Life for You and the Monster: ', '100');

    let parsedValue = parseInt(enteredValue);
    // Checks if the entered number is Invalid
    if (isNaN(parsedValue) || parsedValue <= 0) {
        throw { message: 'Invalid User Input: Not a Number!' };
    }

    return parsedValue;
}

let chosenMaxLife;
// Try-Catch actions (also finally)
try {
    chosenMaxLife = getMaxLifeValues();
} catch (error) {
    console.log(error);
    alert('You Entered Something Wrong. Default Value of 100 is used.')
    chosenMaxLife = 100;
}

let battleLog = [];
let lastLoggedEntry;

let currentMonsterHealth = chosenMaxLife;
let currentPlayerHealth = chosenMaxLife;
let hasBonusLife = true;

adjustHealthBars(chosenMaxLife);

// Show the Log
function writeToLog(event, value, monsterHealth, playerHealth) {
    let logEntry;

    // Switch Case
    switch (event) {
        case LOG_EVENT_PLAYER_ATTACK:
            logEntry = {
                event: event,
                value: value,
                target: 'MONSTER',
                finalMonsterHealth: monsterHealth,
                finalPlayerHealth: playerHealth
            };
            break;

        case LOG_EVENT_STRONG_PLAYER_ATTACK:
            logEntry = {
                event: event,
                value: value,
                target: 'MONSTER',
                finalMonsterHealth: monsterHealth,
                finalPlayerHealth: playerHealth
            };
            break;
        
        case LOG_EVENT_MONSTER_ATTACK:
            logEntry = {
                event: event,
                value: value,
                target: 'PLAYER',
                finalMonsterHealth: monsterHealth,
                finalPlayerHealth: playerHealth
            };
            break;

        case LOG_EVENT_PLAYER_HEAL:
            logEntry = {
                event: event,
                value: value,
                target: 'PLAYER',
                finalMonsterHealth: monsterHealth,
                finalPlayerHealth: playerHealth
            };
            break;

        case LOG_EVENT_GAME_OVER:
            logEntry = {
                event: event,
                value: value,
                finalMonsterHealth: monsterHealth,
                finalPlayerHealth: playerHealth
            };
            break;
        
        default:
            logEntry = {};
    }

    /* if (event === LOG_EVENT_PLAYER_ATTACK) {
        logEntry = {
            event: event,
            value: value,
            target: 'MONSTER',
            finalMonsterHealth: monsterHealth,
            finalPlayerHealth: playerHealth
        };
    } else if (event === LOG_EVENT_STRONG_PLAYER_ATTACK) {
        logEntry = {
            event: event,
            value: value,
            target: 'MONSTER',
            finalMonsterHealth: monsterHealth,
            finalPlayerHealth: playerHealth
        };
    } else if (event === LOG_EVENT_MONSTER_ATTACK) {
        logEntry = {
            event: event,
            value: value,
            target: 'PLAYER',
            finalMonsterHealth: monsterHealth,
            finalPlayerHealth: playerHealth
        };
    } else if (event === LOG_EVENT_PLAYER_HEAL) {
        logEntry = {
            event: event,
            value: value,
            target: 'PLAYER',
            finalMonsterHealth: monsterHealth,
            finalPlayerHealth: playerHealth
        };
    } else if (event === LOG_EVENT_GAME_OVER) {
        logEntry = {
            event: event,
            value: value,
            finalMonsterHealth: monsterHealth,
            finalPlayerHealth: playerHealth
        };
    } */

    battleLog.push(logEntry);
}

// Reset the Game
function reset() {
    currentMonsterHealth = chosenMaxLife;
    currentPlayerHealth = chosenMaxLife;
    resetGame(chosenMaxLife);
}

function endRound() {
    // Monster doing Damage to the Player
    const initialPlayerHealth = currentPlayerHealth;
    const playerDamage = dealPlayerDamage(MONSTER_ATTACK_VALUE);
    currentPlayerHealth -= playerDamage;

    writeToLog(LOG_EVENT_MONSTER_ATTACK, playerDamage, currentMonsterHealth, currentPlayerHealth);

    // Check for Bonus Life
    if (currentPlayerHealth <= 0 && hasBonusLife) {
        hasBonusLife = false;
        removeBonusLife();
        currentPlayerHealth = initialPlayerHealth;
        setPlayerHealth(initialPlayerHealth);
        alert('You would be DEAD, but the BONUS Life SAVED You!');
    }

    if (currentMonsterHealth <= 0 && currentPlayerHealth > 0) {
        alert('You WON!');
        writeToLog(LOG_EVENT_GAME_OVER, 'PLAYER WON', currentMonsterHealth, currentPlayerHealth);
    } else if (currentPlayerHealth <= 0 && currentMonsterHealth > 0) {
        alert('You LOST!!!');
        writeToLog(LOG_EVENT_GAME_OVER, 'MONSTER WON', currentMonsterHealth, currentPlayerHealth);
    } else if (currentMonsterHealth <= 0 && currentPlayerHealth <= 0) {
        alert('You Have a DRAW!');
        writeToLog(LOG_EVENT_GAME_OVER, 'A DRAW', currentMonsterHealth, currentPlayerHealth);
    }

    if (currentMonsterHealth <= 0 || currentPlayerHealth <= 0) {
        reset();
    }
}


// Handling Monster's Health & Attack Moves, also Player's Health and Attack Moves
function attackMonster(attackMode) {
    // using Ternary Operator
    const maxDamage = attackMode === MODE_ATTACK ? ATTACK_VALUE : STRONG_ATTACK_VALUE;
    const logEvent = attackMode === MODE_ATTACK ? LOG_EVENT_PLAYER_ATTACK : LOG_EVENT_STRONG_PLAYER_ATTACK;

    // let maxDamage;
    // let logEvent;

    // if (attackMode === MODE_ATTACK) {
    //     maxDamage = ATTACK_VALUE;
    //     logEvent = LOG_EVENT_PLAYER_ATTACK;
    // } else if (attackMode === MODE_STRONG_ATTACK) {
    //     maxDamage = STRONG_ATTACK_VALUE;
    //     logEvent = LOG_EVENT_STRONG_PLAYER_ATTACK;
    // }

    // Attacking the Monster
    const damage = dealMonsterDamage(maxDamage);
    currentMonsterHealth -= damage;

    writeToLog(logEvent, damage, currentMonsterHealth, currentPlayerHealth);

    // Monster doing Damage to the Player
    endRound();
}

// Handling Monster's Health & Attack Moves, also Player's Health and Attack Moves
// After Normal Attack
function attackHandler() {
    attackMonster(MODE_ATTACK);
}

// Handling Monster's Health & Attack Moves, also Player's Health and Attack Moves
// After Strong Attack
function strongAttackHandler() {
    attackMonster(MODE_STRONG_ATTACK);
}

// Healing the Player
function healPlayerHandler() {
    let healValue;

    // checks the maximum amount of life
    // Heals only when Health is less than Max Initial Health
    if (currentPlayerHealth >= chosenMaxLife - HEAL_VALUE) {
        alert("You Can't Heal to more than Your Max Initial Health");
        healValue = chosenMaxLife - currentPlayerHealth;
    } else {
        healValue = HEAL_VALUE;
    }

    increasePlayerHealth(healValue);
    currentPlayerHealth += healValue;

    writeToLog(LOG_EVENT_PLAYER_HEAL, healValue, currentMonsterHealth, currentPlayerHealth);
    endRound();
}

// Printing the Log
function printLogHandler() {
    // While Loop
    let j = 0;
    while (j < 3) {
        console.log(j);
        j++;
    }
    // Do While Loop
    j = 3;
    do {
        console.log(j);
        j++;
    } while (j < 3);

    // For Loop
   for (let i = 0; i < battleLog.length; i++) {
    console.log(battleLog[i]);
   }
   
   // For Of Loop
   for (const battle of battleLog) {
    console.log(battle);
   }

   // Nested for-of and for-in loop
   let i = 0;
   for (const battle of battleLog) {
    console.log(`#${i}`);
    for (const key in battle) {
        console.log(`${key} => ${battle[key]}`);
    }
    i++;
   }

   // controlling iterations using break keyword
   i = 0;
   for (const battle of battleLog) {
    if ((!lastLoggedEntry && lastLoggedEntry !== 0) || lastLoggedEntry < i) {
        console.log(`#${i}`);
        for (const key in battle) {
            console.log(`${key} => ${battle[key]}`);
        }
        lastLoggedEntry = i;
        break;
    }
    i++;
   }

   // breask out of the loop when i is 3, prints only 0 1 2
   for (let i = 0; i < 5; i++) {
    if (i === 3) {
        break;
    }
    console.log(i);
   }

   // controlling iterations using continue keyword
   // breask out of inner most loop when i is 3, then continues to normal, prints 0 1 2 4 5
   for (let i = 0; i < 5; i++) {
    if (i === 3) {
        continue;
    }
    console.log(i);
   }

   // Labeled Statements

    console.log(battleLog);
}

// Event Listeners
attackBtn.addEventListener('click', attackHandler);
strongAttackBtn.addEventListener('click', strongAttackHandler);
healBtn.addEventListener('click', healPlayerHandler);
logBtn.addEventListener('click', printLogHandler);