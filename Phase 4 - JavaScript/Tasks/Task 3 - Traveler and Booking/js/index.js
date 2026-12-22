// Navbar scroll
function userScroll() {
    const navbar = document.querySelector('.navbar');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('bg-white');
        } else {
            navbar.classList.remove('bg-white');
        }
    });
}
document.addEventListener('DOMContentLoaded', userScroll);



// check if user is logged in or not (check for useremail and password in the session storage)
const userEmail = sessionStorage.getItem('userEmail');
const userPassword = sessionStorage.getItem('userPassword');

const loggedOutButtons = document.getElementById('loggedout-buttons');
const loggedInButtons = document.getElementById('loggedin-buttons');
const loggedOutButtonsInside = document.getElementById('loggedout-buttons-inside');
const loggedInButtonsInside = document.getElementById('loggedin-buttons-inside');

// display the buttons accordingly
if (userEmail !== null && userPassword !== null) {
    loggedOutButtons.classList.add('d-none');
    loggedOutButtonsInside.classList.add('d-none');
    loggedInButtons.classList.remove('d-none');
    loggedInButtonsInside.classList.remove('d-none');
} else {
    loggedOutButtons.classList.remove('d-none');
    loggedOutButtonsInside.classList.remove('d-none');
    loggedInButtons.classList.add('d-none');
    loggedInButtonsInside.classList.add('d-none');
}


// sign-out
function signOut(event) {
    event.preventDefault();

    sessionStorage.clear();    // clear the userEmail, userPassword

    window.location.reload();    // reload to update the buttons
}

document.getElementById('signout').addEventListener('click', signOut);
document.getElementById('signout-inside').addEventListener('click', signOut);