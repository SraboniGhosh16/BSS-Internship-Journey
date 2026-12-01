console.log("Let's Start with DOM - Document Object Model");
// 3 musketeers of Web Dev: HTML (structure), CSS (style) & JS (logic)

// Window Object: The window object represents an open window in a browser. It is browser's object not JavaScript's. It is automatically created by browser.
// It is a global object with lots of properties & methods.

// When a web page is loaded, the browser creates a Document Object Model (DOM) of the page.

// Basically, inside the window object (which is already available), a new object is created (which is named as document).
// This document object contains the html file as it's elements.
// to access the HTML code in JS, the HTML is passed as an object called DOM.
// DOM - model/representation of HTML code

// DOM is a tree like structure with nodes:
//                window (object)
//                       v 
//               document (object)
//                       v 
//                   html code
//            v                     v
//           head                  body
//   v     v     v     v       v           v
// meta  meta  title  link    div        script
//                         v  v  v  v
//                       img  h1 p  div

// see in console:
// window (prints all methods, functions, objects informations)
// window.document (prints the html code)
console.dir(window.document); // .log prints objects on screen as element; .dir prints properties and methods of special objects

console.dir(document.head);
console.log(document.head);

console.dir(document.body);
console.log(document.body);

console.dir(document.body.childNodes[1]);
// using JS we can do dynamic change/manipulation inside the web page
// document.body.style.background = "pink";

// DOM Manipulation
console.log("DOM Manipulation using regular selectors:");
// Selecting with id: document.getElementById("idname")
console.log("Selecting with id: document.getElementById(idname)");
let heading = document.getElementById("heading");
console.dir(heading);
console.log(heading);

// Selecting with class: document.getElementsByClassName("classname")
console.log("Selecting with class: document.getElementsByClassName(classname)");
let subheadings = document.getElementsByClassName("subheadings");
console.dir(subheadings);
console.log(subheadings);

// Selecting with tag: document.getElementsByTagName("tagname")
console.log("Selecting with tag: document.getElementsByTagName(tagname)");
let unorderedLists = document.getElementsByTagName("ul");
console.dir(unorderedLists);
console.log(unorderedLists);

// Query Selector
console.log("DOM Manipulation using Query selectors:");
// Selecting with id: document.querySelector("#IDname") / document.querySelectorAll("#IDname")
console.log("Selecting with ID: document.querySelector(#IDname)/document.querySelectorAll(#IDname)");
let firstID = document.querySelector("#heading");
console.dir(firstID);
console.log(firstID);

// Selecting with class: document.querySelector(".classname") / document.querySelectorAll(".classname")
console.log("Selecting with class: document.querySelector(.classname)/document.querySelectorAll(.classname)");
let firstClass = document.querySelector(".subheadings");
console.dir(firstClass);
console.log(firstClass);

let allClass = document.querySelectorAll(".subheadings");
console.dir(allClass);
console.log(allClass);


// Selecting with tag: document.querySelector("tagname") / document.querySelectorAll("tagname")
console.log("Selecting with tag: document.querySelector(tagname)/document.querySelectorAll(tagname)");
let firstUL = document.querySelector("ul");
console.dir(firstUL);
console.log(firstUL);

let allUL = document.querySelectorAll("ul");
console.dir(allUL);
console.log(allUL);



// DOM Properties
// accessing parent and children nodes
let divParent = document.querySelector("div");
console.log(divParent);
console.log(divParent.children);
console.log(divParent.firstChild);
console.log(divParent.firstElementChild);
console.log(divParent.lastChild);
console.log(divParent.lastElementChild);

// text node, comment node, element node



console.log("Properties (.tagname, .innerText, .innerHTML) - ");
// tagName: returns tag for element nodes
console.log(firstID.tagName); // returns H3
//console.log(firstClass.tagName); //return H4

// innerText: returns the text content of the element and all its children
console.log(firstID.innerText);

// innerHTML: returns the plain text or HTML contents in the element
console.log(firstID.innerHTML);

// changing the text using .innerText and even .innerHTML
firstID.innerText = "Practicing Some DOM using HTML, CSS & JavaScript (Part 1):";
firstID.innerHTML = "<i>Practicing Some DOM using HTML, CSS & JavaScript (Part 1):</i>";

// textContent: returns textual content even for hidden elements
console.log((divParent.firstElementChild).textContent);
console.log((divParent.firstElementChild).innerText);


// change the text inside h5
let h5 = document.querySelector("h5");
console.log(h5.innerText);
console.log("changing the text inside: ")
h5.innerText = h5.innerText + " from Sraboni Ghosh";
console.log(h5.innerText);

// access the 3 div with box class & add unique text to them
let divs = document.querySelectorAll(".box");
console.log(divs);
console.log(divs[0].innerText);
console.log("Adding some texts inside the divs using innerText");
divs[0].innerText = "This is the First Div";
divs[1].innerText = "This is the Second Div";
divs[2].innerText = "This is the Third Div";
console.log(divs[0].innerText);

console.log("Changing the texts inside the divs using innerText and for-of");
let idx = 1;
for (div of divs) {
    div.innerText = `This is Div Number ${idx}`;
    idx++;
}
console.log(divs[0].innerText);