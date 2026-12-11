// ------------------ NOTES with Examples ------------------
const button = document.querySelector('button');

/*
// handling events with Anonymous Function
// button.onclick = function() {};

// same way, handling events with Defination Function

// handling events with Arrow Function
const buttonClickHandler1 = () => {
    alert('Button was Clicked!');
};

// button.onclick = buttonClickHandler;
// This kind of works only for one Handler (basically only one function can be executed with this)


// To handle multiple functions on such Events, we use
// Event Listeners
button.addEventListener('click', buttonClickHandler1);

// We can also remove Event Listeners when needed
setTimeout(() => {
    button.removeEventListener('click', buttonClickHandler1);
}, 2000);


// we can also get the type of event that triggered
const buttonClickHandler2 = event => {
    console.log('Button was:', event);
};
button.addEventListener('click', buttonClickHandler2);
*/

/*
// Perform Event Listeners on Multiple DOM Element
const buttons = document.querySelectorAll('div button');  // added div later, to keep these 2 buttons seperated from the rest of the buttons
const buttonClickHandler3 = event => {
    event.target.disabled = true;
    console.log(event.target);
    console.log('We have 2 Buttons Here!', event);
};

buttons.forEach(btn => {
    btn.addEventListener('click', buttonClickHandler3);
});

// To Disable an Event on a button set: event.target.disabled = true


// Listen To Hover Events:
const buttonHoverHandler1 = event => {
    console.log(event.target);
    console.log('Mouse Entered!', event);
};
const buttonHoverHandler2 = event => {
    console.log(event.target);
    console.log('Mouse Left!', event);
};
buttons.forEach(btn => {
    btn.addEventListener('mouseenter', buttonHoverHandler1);
    btn.addEventListener('mouseleave', buttonHoverHandler2);
});


// Listen To Scroll Events:
window.addEventListener('scroll', event => {
    console.log(event);
});
*/


// Listen To Submit Event (Only on FORMS):
const form = document.querySelector('form');

form.addEventListener('submit', event => {
    event.preventDefault();
    console.log(event);
});
// By default 'submit' button reloads the page, so we don't get anything from that Event
// to prevent auto reload: event.preventDefault()

// but this will also remove the submission behaviour of the button
// the default and main behavior of the Submit button is to accept the input and pass it
// to retrieve the default behavior we need to implement it manually



// EVENT PROPAGATION
// Bubbling Phase (from Inside to Outside)
// this phase checks through it's ancestors if any of them has any event listerner on them,
// then executes all the listeners
// both events executes, first the button then the div
/* 
const div = document.querySelector('div');
div.addEventListener('click', event => {
    console.log('CLICKED DIV!', event);
}, true);
button.addEventListener('click', event => {
    console.log('CLICKED BUTTON', event);
}); */

const div = document.querySelector('div');
div.addEventListener('click', event => {
    console.log('CLICKED DIV!', event);
});

button.addEventListener('click', event => {
    event.stopPropagation();
    console.log('CLICKED BUTTON', event);
});



// Capturing Phase (from Outside to Inside)
// we can switch to Capturing Phase from Bubbling Phase(default)
// by passing true as the third argument to the listener
// both events executes, first the div then the button

// to avoid running every listeners on the node: event.stopPropagation()
// event.stopPropagation() prevents executing other event listeners on ancestor elements

// event.stopImmediatePropagation(): useful when we have multiple event listeners on the same element
// after the first event listener, the other listeners will also not execute anymore



// EVENT DELEGATION
// Highlighting the List Item
const simpleListItems = document.getElementById('li-simple');
const simpleList = document.getElementById('ul-simple');

// adding multiple event listeners for each list items
// listItems.forEach(listItem => {
//     listItem.addEventListener('click', event => {
//         event.target.classList.toggle('highlight');
//     });
// });

// adding just on event listener on the List
// here the lowest possible element gets targeted
simpleList.addEventListener('click', event => {
    event.target.classList.toggle('highlight');
});

// for a list item with oone element, it's not a problem,
// but if we have multiple element inside list item, we would like to highlight the whole list item
// not just a heading/p inside the list item
// for that:

const complexListItems = document.getElementById('li-complex');
const complexList = document.getElementById('ul-complex');

complexList.addEventListener('click', event => {
    // event.target.classList.toggle('highlight');
    event.target.closest('li').classList.toggle('highlight');
});