// DOM Maniupulation

// Get Element By ID
const heading = document.getElementById('container-1_heading');
console.log(heading);

// Get Element By Class Name
const listItems = document.getElementsByClassName('container-1_list-item');
console.log(listItems);

// Get Element By Tag Name
const h1 = document.getElementsByTagName('h1');
console.log(h1);

// Get Element By Query Selector
const ul = document.querySelector('ul');
console.log(ul);

// Get Element By Query Selector All
const allUL = document.querySelectorAll('ul');
console.log(allUL);


// DOM Manipulation

// Manipulate/Re-configure Styling of HTML elements
const title = document.querySelector('#container-1_heading');

console.log(title);
title.style.color = 'white';

const listItemsDOM = document.querySelectorAll('.container-1_list-item');

console.log(listItemsDOM);
//listItemsDOM.style.color = 'red';
// // will not work, we have to do the styling to each one

for (item of listItemsDOM) {
    item.style.color = 'red';
    item.style.fontSize = '1.5rem';
}



// Manipulate/Re-configure HTML by Creating Elements
const ulDOM = document.querySelector('ul');
const liDOM = document.createElement('li');

// Adding Elements
//liDOM.innerText = 'Hello';
ulDOM.append(liDOM);
console.log(ulDOM);



// Manipulate/Re-configure HTML by Modifying Text
const firstListItem = document.querySelector('.container-1_list-item');

console.log(firstListItem.innerText);
console.log(firstListItem.innerHTML);
console.log(firstListItem.textContent);

firstListItem.innerText = 'HTML';
firstListItem.textContent = firstListItem.textContent + ' (the Structure)';


// Manipulate/Re-configure HTML by Modifying Attributes
liDOM.innerText = "Let's Start";
liDOM.setAttribute('id', 'container-1_heading');
liDOM.removeAttribute('id');

console.log(liDOM);

console.log(title.getAttribute('id'));


// Manipulate/Re-configure HTML by Modifying Classes
liDOM.classList.add('container-1_list-item');
liDOM.classList.remove('container-1_list-item');


// Remove Elements
liDOM.remove();



// Traverse the DOM
console.log(ulDOM); // Sample Initial Node
const divFirstContainer = document.querySelector('.container-1');

// Parent Node Traversal
console.log(ulDOM.parentNode); // Parent Node
console.log(ulDOM.parentElement);

console.log(ulDOM.parentNode.parentNode); // Grand Parent Node
console.log(ulDOM.parentElement.parentElement);

// Child Node Traversal
console.log(ulDOM.childNodes); // returns with the indentations/spaces
console.log(ulDOM.firstChild); // possibly returns white spaces as texts
console.log(ulDOM.lastChild);

console.log(ulDOM.childNodes[1]); // access specific child node with index number

console.log(ulDOM.children); // returns only the list items inside HTML, no indentation
console.log(ulDOM.firstElementChild);
console.log(ulDOM.lastElementChild);

// Sibling Node Traversal
console.log(divFirstContainer.childNodes); // to see the container nodes/childrens in the console
console.log(ulDOM.previousSibling); // considers indentations
console.log(ulDOM.nextSibling);

console.log(ulDOM.previousElementSibling); // does not consider indentations
console.log(ulDOM.nextElementSibling);



// Event Listeners
const buttonTwo = document.querySelector('.btn-2');

function alertBtn() {
    alert('Hello from the Second Button using JS!');
};

buttonTwo.addEventListener('click', alertBtn);

const box3 = document.querySelector('.box-3');

function newBackgroundColor() {
    box3.style.backgroundColor = 'yellow';
};

box3.addEventListener('mouseover', newBackgroundColor);

// console.log(box3.children);
// console.log(box3.lastElementChild);
// const buttonThree = box3.lastElementChild;
const buttonThree = document.querySelector('.btn-3');


// Reveal Event
const showBtn = document.querySelector('.show-btn');
const hiddenText = document.querySelector('.hidden-text');

function showContent() {
    if (hiddenText.classList.contains('show-btn')) {
        hiddenText.classList.remove('show-btn');
    } else {
        hiddenText.classList.add('show-btn');
    }
};

showBtn.addEventListener('click', showContent);



// Event Propagation
// Capturing Phase
window.addEventListener('click', function() {
    console.log('Capturing Phase');
    console.log('Window');
}, true);

document.addEventListener('click', function() {
    console.log('Document');
}, true);

document.querySelector('.div2').addEventListener('click', function() {
    console.log('DIV 2');
}, true);

document.querySelector('.div1').addEventListener('click', function() {
    console.log('DIV 1');
}, true);

document.querySelector('.div1-btn').addEventListener('click', function(e) {
    //console.log(e); // shows the properties
    //console.log(e.target); // shows the event target. here <button>
    console.log(e.target.innerText = 'Clicked'); // changes the inner text when clicked
}, true);

// e represents the event object and shows all the properties about the event


// Bubbling Phase
window.addEventListener('click', function() {
    console.log('Window');
});

document.addEventListener('click', function() {
    console.log('Document');
});

document.querySelector('.div2').addEventListener('click', function() {
    //e.stopPropagation();
    console.log('DIV 2');
});

document.querySelector('.div1').addEventListener('click', function() {
    console.log('DIV 1');
});

document.querySelector('.div1-btn').addEventListener('click', function(e) {
    console.log('Bubbling Phase');
    //console.log(e); // shows the properties
    //console.log(e.target); // shows the event target. here <button>
    console.log(e.target.innerText = 'Clicked'); // changes the inner text when clicked
});



// Event Delegation
// It allows users to append a Single event listener to a parent element that adds it to all of its present AND future descendants that match a selector.

document.querySelector('#coding').addEventListener('click', function(e) {
    console.log(e.target.getAttribute('id') + ' is Clicked!');

    const target = e.target;

    if (target.matches('li')) {
        target.style.backgroundColor = 'gray';
        target.style.color = 'white';
    }
});

// Future element
const coding = document.querySelector('#coding');
const newItem = document.createElement('li');

newItem.innerText = 'Python';
newItem.setAttribute('id', 'Python');

coding.appendChild(newItem);