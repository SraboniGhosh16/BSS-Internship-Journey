// Window Object
console.log(window);
// Document
console.dir(document); // all the properties

// Selection Methods: Get Elements (reflects live changes)
console.log(document.getElementById('main-title'));
console.dir(document.getElementById('main-title')); // inspect the object

console.log(document.getElementsByClassName('list-item')); // returns array like HTML collection object



// Query Selectors (does not reflect live changes)
console.log(document.querySelector('.list-item'));
console.log(document.querySelectorAll('.list-item')); // return array like Node List Object

console.log(document.querySelector('ul li:first-of-type'));
console.log(document.querySelector('ul li:last-of-type'));

const ul = document.querySelector('ul');
console.log(ul.querySelector('li'));



// Evaluating & Manipulating Elements
const p = document.getElementById('welcome-text');
console.log(p.textContent);  // read text content
console.log(p.id); // read id
console.log(p.className);  // read class name
p.className = 'welcome-text';  // assign new value to class name
console.log(p.className);
p.textContent = 'Welcome Again';  // assign new value to text content
console.log(p.textContent);

const h1 = document.querySelector('h1');
console.log(h1.textContent);
console.log(h1.className);
h1.className = 'title';
console.log(h1.className);
h1.style.color = 'white';
h1.style.backgroundColor = 'red';
console.dir(h1); // to see the properties available



// Attributes & Properties
// Attributes are placed in HTML code, on element tags. eg, <input id='input-1' class='input-default' value='Enter Text'>, here the id, class also the value are called Attributes.
// Properties are automatically added on created DOM objects. eg, the DOM object for the input would be "const input", in this we can apply input.id/input.className/input.value and many other properties to manipulate it.
const input = document.querySelector('input');
console.dir(input);

// Set Attribute
input.setAttribute('value', 'Enter Some Other Text...');
console.log(input.value);

// Working with method for selecting multiple elements
const allLis = document.querySelectorAll('li'); // does not reflect changes
const allLisLive = document.getElementsByTagName('li');  // gives the live list which reflects changes
console.log(allLis);

for (const listItem of allLis) {
    console.dir(listItem);
}

for (const listItem of allLisLive) {
    console.dir(listItem);
}



// Traversing the DOM
// Child: direct child node/element
// Descendant: direct or indirect child node/element
// Parent: direct parent node/element
// Ancestor: direct or indirect parent node/element

// Child
console.log(ul.children); // gives access to all child element nodes, text nodes (empty white spaces) are excluded here
console.log(ul.children[2]);

console.log(ul.childNodes); // gives access to all child nodes, text nodes are included here
console.log(ul.childNodes[2]);

console.log(ul.firstChild); // gives the first child node, text nodes are included here
console.log(ul.firstElementChild); // gives the first child element node, text nodes are excluded here
console.log(ul.lastChild); // gives the last child node, text nodes are included here
console.log(ul.lastElementChild); // gives the last child element node, text nodes are excluded here


// Parent
const li = document.querySelector('li');
console.log(li.parentNode);  // gives access to only parent node, text nodes are included here
console.log(li.parentElement); // gives access to only parent node, text nodes are excluded here
// even though text nodes are included in parentNode, both parentNode & parentElement gives the same result, because a text node cannot have child, so a text node cannot be access by a child node

// to select any ANCESTOR parent in the tree, "closest" method is used
console.log(li.closest('body')); 
// but the node must have to be an ANCESTOR parent. otherwise it'll return null
console.log(li.closest('header')); // will not work


// Sibling
console.log(ul.previousSibling); // gives access to the previous node, text nodes are included here
console.log(ul.previousElementSibling);  // gives access to the previous element node, text nodes are excluded here

console.log(ul.nextSibling); // gives access to the next node, text nodes are included here
console.log(ul.nextElementSibling);  // gives access to the next element node, text nodes are excluded here



// Styling DOM Elements
// Via style Property: directly target individual CSS styles on the element
// Via className: directly set the CSS classes assigned to the element
// Via classList: conveniently add, remove or toggle CSS classes

const section = document.querySelector('section');
const button = document.querySelector('button');

// section.style.backgroundColor = 'grey'; // style property

// section.className = '';  // removing the existing className

button.addEventListener('click', () => {
    /* if (section.className === 'green-bg visible') {
        section.className = 'green-bg invisible';
    } else {
        section.className = 'green-bg visible';
    } */
   section.classList.toggle('invisible');  // classList to dynamically change styles
});



// Adding Elements via HTML in Code
console.log(section.innerHTML);
section.innerHTML = '<h2>A Big Welcome from JS!<h2>';  // updates the whole innerHTML to this new one

ul.innerHTML = ul.innerHTML + '<li>Item 4</li>'; // adding new element to the existing content, but it re-renders everything
ul.insertAdjacentHTML('beforeend', '<li>Item 5</li>');  // better way to add new element to the existing HTML. it can be added beforeend/beforebegin/afterend/afterbegin


// Adding Elements via createElement()
const newLi = document.createElement('li'); // creating a new list
ul.appendChild(newLi);  // inserting the newly created element to a node
newLi.textContent = 'Item 6';


// Inserting DOM element
// ul.append('another item ', 'Item 8'); // gets appended as simple text, without any tag type
const newLi1 = document.createElement('li');
newLi1.textContent = 'Item 7';
//ul.lastElementChild.before(newLi1);
ul.lastElementChild.after(newLi1);
//ul.firstElementChild.replaceWith(newLi1);



// Clone DOM Node
const newLi2 = newLi1.cloneNode(true);  // copying newLi1 into newLi2
ul.append(newLi1, newLi2);



// Live Node List vs Static Node List
console.log(ul);
const allLi1 = ul.querySelectorAll('li');
console.log(allLi1);
const allLi2 = ul.getElementsByTagName('li');
console.log(allLi2);
// After adding an element
const newLi3 = document.createElement('li');
newLi3.textContent = 'Item 9';
ul.appendChild(newLi3);
// Now see the Node Lists
console.log(allLi1);  // does not reflect the live changes
console.log(allLi2);  // reflects the live changes


// Removing Elements
//ul.remove();  // removes the entire unordered list

// Replacing
const newLi4 = document.createElement('li');
newLi4.textContent = 'Item 8';
ul.replaceChild(newLi4, newLi2);  // replacing newLi2 with newLi4 in the unordered list

