// JSONPLACEHOLDER.TYPICODE.COM
const listElement = document.querySelector('.posts');
const postTemplate = document.getElementById('single-post');

// Sending HTTP REQUEST, Getting the Data, Sending POST Request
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
};




// Using Async Function and Await
async function fetchPostsAsync() {
    try {
        // const responseData = await sendHttpRequestFetch('GET', 'https://jsonplaceholder.typicode.com/posts');
        const response = await axios.get('https://jsonplaceholder.typicode.com/posts');
        console.log(response);

        const listOfPosts = response.data;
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
        console.log(error.response);
    }
}


// Send POST REQUEST to ADD NEW DATA
async function createPost(title, content) {
    const userId = Math.random();
    const post = {
        title: title,
        body: content,
        userId: userId
    };

    // sendHttpRequestFetch('POST', 'https://jsonplaceholder.typicode.com/posts', post);
    const response = await axios.post('https://jsonplaceholder.typicode.com/posts', post);
    console.log(response);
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

        // sendHttpRequestFetch('DELETE', `https://jsonplaceholder.typicode.com/posts/${postId}`);
        axios.delete(`https://jsonplaceholder.typicode.com/posts/${postId}`);
    }
});