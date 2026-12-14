// JSONPLACEHOLDER.TYPICODE.COM
const listElement = document.querySelector('.posts');
const postTemplate = document.getElementById('single-post');

/*
// Sending HTTP REQUEST
const xhr = new XMLHttpRequest();   // built into browser

// Open Method
// First Step towards Configuring the Request
// xmlhttprequestobjectname.open(httpMethod, urlToWhereTheRequestWillBeSent)
xhr.open('GET', 'https://jsonplaceholder.typicode.com/posts');

// Format of the Data: JSON
// Parsing the JSON data from the RESPONSE to Output it in our page,
// Once the data is loaded/request is completed
// We do it by listening to the event
// GET DATA & Output IT
xhr.onload = function() {
    // xhr.response: incoming response
    // Methods of JSON:
    // - strignify: convert JS Data to JSON Data
    // - parse: convert JSON Data to JS Data
    const listOfPosts = JSON.parse(xhr.response);
    console.log(listOfPosts);

    // Outputing the Data
    for (const post of listOfPosts) {
        const postEl = document.importNode(postTemplate.content, true);
        postEl.querySelector('h2').textContent = post.title.toUpperCase();
        postEl.querySelector('p').textContent = post.body;
        listElement.append(postEl);
    }
};

// Sending the Request
xhr.send();
*/


// Doing All these inside a Function
// Sending HTTP REQUEST, Getting the Data, Sending POST Request
function sendHttpRequest(method, url, data) {
    // promisifying all the logic
    const promise = new Promise((resolve, reject) => {
        // Sending the HTTP Request
        const xhr = new XMLHttpRequest();   // built into browser

        // Open Method
        xhr.open(method, url);

        // Another Method of Converting JSON Data to JS Data
        xhr.responseType = 'json';
        // const listOfPosts = xhr.response;

       // GET DATA & Output IT
        xhr.onload = function() {
            // resolve(xhr.response);
            // Handling HTTP Error
            if (xhr.status >= 200 && xhr.status < 300) {   // 200-300 indicates success
                resolve(xhr.response);
            } else {
                reject(new Error('Something Went Wrong!'));
            }
        };

        // Handling Network Error
        xhr.onerror = function() {
            reject(new Error('Failed to Send Request!'));
            console.log(xhr.response);
            console.log(xhr.status);
        };

        // Sending HEADER
        xhr.setRequestHeader('Content-Type', 'application/json');
        // we can add multiple headers

        // Sending the Post Request (when sending POST request with a data, we have to convert it to JSON Data)
        xhr.send(JSON.stringify(data));
    });
    return promise;
};


function fetchPosts() {
    sendHttpRequest('GET', 'https://jsonplaceholder.typicode.com/posts')
    .then(responseData => {
        const listOfPosts = responseData;
        console.log(listOfPosts);

        // Outputing the Data
        for (const post of listOfPosts) {
            const postEl = document.importNode(postTemplate.content, true);
            postEl.querySelector('h2').textContent = post.title.toUpperCase();
            postEl.querySelector('p').textContent = post.body;
            postEl.querySelector('li').id = post.id;
            listElement.append(postEl);
        }
    })
}
// fetchPosts();

// Using Async Function and Await
async function fetchPostsAsync() {
    try {
        // const responseData = await sendHttpRequest('GET', 'https://jsonplaceholder.typicode.com/posts');
        const responseData = await sendHttpRequestFetch('GET', 'https://jsonplaceholder.typicode.com/posts');
    
        const listOfPosts = responseData;
        console.log(listOfPosts);

        // Outputing the Data
        for (const post of listOfPosts) {
            const postEl = document.importNode(postTemplate.content, true);
            postEl.querySelector('h2').textContent = post.title.toUpperCase();
            postEl.querySelector('p').textContent = post.body;
            postEl.querySelector('li').id = post.id;
            listElement.append(postEl);
        }
    } catch(error) {
        alert(error.message);
    }
}
// fetchPostsAsync();


// Send POST REQUEST to ADD NEW DATA
async function createPost(title, content) {
    const userId = Math.random();
    const post = {
        title: title,
        body: content,
        userId: userId
    };

    // FORM-DATA
    /*const fd = new FormData();
    fd.append('title', title);
    fd.append('body', content);
    fd.append('userId', userId);
    fd.append('someFile', 'photo.png');  // example */

    // sendHttpRequest('POST', 'https://jsonplaceholder.typicode.com/posts', post);
    sendHttpRequestFetch('POST', 'https://jsonplaceholder.typicode.com/posts', post);
}
// createPost('DUMMY', 'A Dummy Post as Content');


// Triggering Request via the UI
const form = document.querySelector('#new-post form');
const fetchButton = document.querySelector('#available-posts button');

fetchButton.addEventListener('click', fetchPostsAsync);
form.addEventListener('submit', event => {
    event.preventDefault();
    const enteredTitle = event.currentTarget.querySelector('#title').value;
    const enteredContent = event.currentTarget.querySelector('#content').value;

    createPost(enteredTitle, enteredContent);
});

// DELETE Request
// directly via UI
const postList = document.querySelector('ul');

postList.addEventListener('click', event => {
    if (event.target.tagName === 'BUTTON') {
        const postId = event.target.closest('li').id;
        console.log('Clicked on Delete Button! Post ID:', postId);

        // sendHttpRequest('DELETE', `https://jsonplaceholder.typicode.com/posts/${postId}`);
        sendHttpRequestFetch('DELETE', `https://jsonplaceholder.typicode.com/posts/${postId}`);
    }
});



// Sending REQUEST Using FETCH API
function sendHttpRequestFetch(method, url, data) {
    // Pass URL to fetch, it will send GET REQUEST to that URL
    // fetch(url);

    // fetch by default is Promise-Based, so we don't need to wrap it
    // URL: to GET THE DATA
    // METHOD & BODY: POST & DELETE Request
    // HEADER: to Send Information

    return fetch(url, {
        method: method,
        body: JSON.stringify(data),
        // body: data,   // for FORM-DATA
        headers: {
            'Content-Type': 'application/json'
        }
    })
    .then(response => {
        if (response.status >= 200 && response.status < 300) {
            return response.json();
        } else {
            return response.json().then(errData => {
                console.log(errData);
                throw new Error('Something Went Wrong! - Server Side.');
            });
        }
    })
    .catch(error => {
        console.log(error);
        throw new Error('Something Went Wrong!');
    });

    
    /* const promise = new Promise((resolve, reject) => {
        // Sending the HTTP Request
        const xhr = new XMLHttpRequest();
        
        xhr.open(method, url);
        xhr.responseType = 'json';

       // GET DATA & Output IT
        xhr.onload = function() {
            // Handling HTTP Error
            if (xhr.status >= 200 && xhr.status < 300) {   // 200-300 indicates success
                resolve(xhr.response);
            } else {
                reject(new Error('Something Went Wrong!'));
            }
        };
        xhr.onerror = function() {
            reject(new Error('Failed to Send Request!'));
            console.log(xhr.response);
            console.log(xhr.status);
        };
        xhr.send(JSON.stringify(data));
    });
    return promise; */
};