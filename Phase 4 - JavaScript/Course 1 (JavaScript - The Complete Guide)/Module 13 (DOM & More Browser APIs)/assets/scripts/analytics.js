console.log('Sending Analytics Here.......');

// Set Timer

// Timer that runs on Intervals (we can store the interval id to use it further)
/* setInterval(() => {
    console.log('Sending Analytics After Some Time.......');
}, 2000); */


const intervalId = setInterval(() => {
    console.log('Sending Analytics After Some Time.......');
}, 2000);


// Stopping the Timer on Intervals
document.getElementById('stop-analytics-btn').addEventListener('click', () => {
    clearInterval(intervalId);
});