// Size & Coordinates of the DOM Element using JS
const div = document.getElementById('main-box');

// Getting some General Data
// getBoundingClientRect(): gives coordinates & sizes of the DOM Element
console.log(div.getBoundingClientRect());

// Specialized Data

// Outer Positioning
// offsetTop: gives the distance of the Top-Most Point of the DOM Element to the window Wall
// Does NOT Change upon Scrolling
console.log(div.offsetTop);

// similarly there is: offsetLeft
console.log(div.offsetLeft);

// also, offsetHeight & offsetWidth property returns the height & width of an element,
// including its padding and border, but not including its margin.
console.log(div.offsetHeight);
console.log(div.offsetWidth);


// Inner Positioning
// clientTop: Returns the width of the top border of an element in pixels.
console.log(div.clientTop);

// similarly there is: clientLeft
// clientLeft(): Returns the width of the left border of an element in pixels.
console.log(div.clientLeft);

// also, clientHeight & clientWidth property returns inner height & width of an element,
// including its padding, but not including its margins, borders or scrollbars.
console.log(div.clientHeight);
console.log(div.clientWidth);

// scrollHeight is a read‑only DOM property that returns the full height of an element’s content—
// including padding and overflowed (not visible) content—measured in pixels,
// but excluding borders, margins, and scrollbars.
console.log(div.scrollHeight);

// scrollTop is a property that gets or sets the number of pixels
// an element (or the page) is scrolled vertically.
console.log(div.scrollTop);



// Window's/Entire Document's Height & Width
// but this includes scrollbar:
console.log(window.innerHeight);
console.log(window.innerWidth);

// Better way to get the Real avaible Height & Width without the scrollbar:
console.log(document.documentElement.clientWidth);
console.log(document.documentElement.clientHeight);

// scrollIntoView, scrollTo & scrollBy




// Location Object
console.log(location);   // objects with properties and method that are all related to the page

// Navigate Location
// location.href = '';     // DO NOT RUN thess without putting location. browser will crash

// similar to href
// location.assign('');

// Navigate to New location but it cannot go back to the previous location
// location.replace('');

console.log(location.origin);
console.log(location.host);

console.log(location.pathname);



// History Object
console.log(history);

// Takes us to the Page we came from:
// history.back();

// Navigate back to the Page:
// history.forward();

// history.length: how many steps back/forward to the page (navigation)
console.log(history.length);




// Navigator Object
console.log(navigator);

console.log(navigator.userAgent);  // gives us all the browser, not exactly which is being used by the user

// const geoLoc = navigator.geolocation.getCurrentPosition((data) => {console.log(data)});
// console.log(geoLoc);  // have to allow location to get this



// Date Object
console.log(Date());

const date = new Date();

console.log(date.getDate());
console.log(date.getDay());
console.log(date.getTime());  // since the beginning of JS time
console.log(date.getFullYear());
// and many other methods...

// construct a date
const date2 = new Date('08/07/2000');  // MM-DD-YYYY
console.log(date2);

// JS gives the Difference of 2 Dates in Miliseconds
const difMilliSeconds = date - date2;
console.log(date - date2);
// we can find the difference in seconds -> minutes -> hours -> days -> months -> years
// by respectively dividing by: 1000 / 60 / 60 / 24 / 30 / 12

const difSecinds = difMilliSeconds / 1000;
const difMinutes = difSecinds / 60;
const difHours = difMinutes / 60;
const difDays = difHours / 24;
console.log(difDays);




// Error Object
// throw new Error('Something Went Wrong!');   // can use it inside try-catch

const customError = new Error('A New Error Here..!!');
console.log(customError);

// as it is an object we can use the properties and change them too
console.dir(customError);

customError.message = 'Error Message is Changed';
customError.code = 404;