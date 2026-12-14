/* Synchronous Code Execution
- Code Executes Step by Step IN ORDER
- Suppose Code Order: A, B, C, D. 
- B runs only after A, but also blocks C from running until its finished. */
// const button = document.querySelector('button');
const button1 = document.getElementById('click');
const button2 = document.getElementById('track');
const output = document.querySelector('p');

function trackUserHandler1() {
  console.log('Clicked!');
}

button1.addEventListener('click', trackUserHandler1);

/* Certain Operations Take A Bit Longer
- Few Operations Could take a little longer (long loops/timeout/http requests)
- Thus other operations (next) get blocked and need to wait for the previous one to finish */
let result = 0;
for (let i = 0; i < 1000000; i++) {
  result += i;
}
console.log(result);

/* Asynchronous Code Execution */
// Event Loop
// Queue
// Code | Stack/JS Engine | Browser APIs (Message Queue & Event Loop)
function trackUserHandler2() {   // callback
  navigator.geolocation.getCurrentPosition(posData => {   // pushes it into message queue where the event loop eventually moves it into the JS call stack
    setTimeout(() => {   // another callback (to Browser API) / Call Back Hell
      console.log(posData);
    }, 2000);
  }, error => {
    console.log(error)
  });

  setTimeout(() => {   // to Browser
    console.log('Timer Done....');
  }, 0);

  console.log('Getting position.....');   // this line will execute first, because it goes directly in JS stack/engine
}
// button2.addEventListener('click', trackUserHandler2);



// Promise Method
const getPosition = (options) => {
  const promise = new Promise((resolve, reject) => {
    // navigator.geolocation.getCurrentPosition(success => {}, error => {}, options);
    navigator.geolocation.getCurrentPosition(success => {
      resolve(success);
    }, error => {
      reject(error);
    }, options);
  });

  return promise;
};
const setTimer = (duration) => {
  const promise = new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve('Done!');   // comes from the JS Engine
    }, duration);
  });

  return promise;
};

function trackUserHandler3() {
  // navigator.geolocation.getCurrentPosition(posData => {
  //   setTimer(2000).then(data => {
  //     console.log(data, posData);
  //   });
  // }, error => {
  //   console.log(error)
  // });
  let positionData;

  // Promise Chaining
  getPosition()
  .then(posData => {
    positionData = posData;
    return setTimer(2000);
  })
  .catch(err => {
    console.log(err);
  })
  .then(data => {
    console.log(data, positionData);
  });

  setTimer(1000).then(() => {
    console.log('Timer Done...');
  });

  console.log('Getting position.....');
}
// button2.addEventListener('click', trackUserHandler3);



// Async Function & Async Await
async function trackUserHandler4() {
  // async await
  // const posData = await getPosition();
  // const timerData = await setTimer(2000);
  // console.log(timerData, posData);

  let posData;
  let timerData;
  // async await with error handling (try-catch)
  try {
    posData = await getPosition();
    timerData = await setTimer(2000);
  } catch (error) {
    console.log(error);
  }

  console.log(timerData, posData);

  // let positionData;
  // // Promise Chaining
  // getPosition()
  // .then(posData => {
  //   positionData = posData;
  //   return setTimer(2000);
  // })
  // .catch(err => {
  //   console.log(err);
  // })
  // .then(data => {
  //   console.log(data, positionData);
  // });

  // setTimer(1000).then(() => {
  //   console.log('Timer Done...');
  // });
  // console.log('Getting position.....');
}
button2.addEventListener('click', trackUserHandler4);



// Few Methods of Promise
/* Race Method
- Takes an Array of Promises
- Data returns will be from the Fastest one to be executed */
Promise.race([
  getPosition(),
  setTimer(100)
]).then(data => {
  console.log(data);
});
/* All method
- Takes an Array of Promises
- Data returns the combined result of the Promises
- Can be used to Wait for all Promises to be Executed (Resolved)
- If One of Them is Rejected then, then the other Promises do NOT EXECUTE */
Promise.all([
  getPosition(),
  setTimer(2000)
]).then(promiseData => {
  console.log(promiseData);
});
/* All Settled method
- Takes an Array of Promises
- Data returns the combined result of the Promises
- Can be used to Wait for all Promises to be Executed (Failed/Rejected)
- Doesn't Stop if Another Promise/s is rejected
- Gives Details summary of every promises */
Promise.allSettled([
  getPosition(),
  setTimer(2000)
]).then(promiseData => {
  console.log(promiseData);
});