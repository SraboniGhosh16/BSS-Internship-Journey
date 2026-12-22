// Getting the IDs of all sections
const AllPages = [
    "signin-page",
    "register-page",
    "create-password-page",
    "forgot-password-page",
    "check-inbox-page",
    "welcome-card-page"
];
const MinPasswordLength = 10;

// Goign to a page using hash
function goTo(pageId) {
    window.location.hash = pageId;
}

// Showing the active section and hiding others
function showPage(pageId) {
    // for the first load, when there is no hash or pageId
    if (AllPages.indexOf(pageId) === -1) {
        pageId = 'signin-page';     // signin page is the default page
    }

    // display only the target page
    for (let i = 0; i < AllPages.length; i++) {
        const section = document.getElementById(AllPages[i]);

        if (AllPages[i] === pageId) {
            section.classList.remove('d-none');     // display the matched id section
        } else {
            section.classList.add('d-none');
        }
    }

    // replacing the span with email from storage in the check inbox page
    if (pageId === 'check-inbox-page') {
        document.getElementById('inbox-email').textContent = sessionStorage.getItem('resetEmail');
    }

    // srcoll to top
    window.scroll(0, 0);
}

// checking if the Email is valid or invalid
function isValidEmail(email) {
    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    return pattern.test(email);
}

// checking if the Password is valid or invalid
function isValidPassword(password) {
    if (password.length < MinPasswordLength) {
        return false;
    }

    // if there is no lowercase/no uppercase/no digit/no special character
    if (!/[a-z]/.test(password) || !/[A-Z]/.test(password) || !/[0-9]/.test(password) || !/[^A-Za-z0-9]/.test(password)) {
        return false;
    }

    return true;
}


// show the valid or invalid messages
function showMessage(input, isValid) {
    const container = input.closest('.email-container, .password-container, .confirm-password-container');    // the container of the input
    const validMessage = container.querySelector('.valid-feedback');
    const invalidMessage = container.querySelector('.invalid-feedback');

    // displaying the valid message
    if (isValid) {
        input.classList.add('is-valid');
        input.classList.remove('is-invalid');
        validMessage.classList.add('d-block');
        invalidMessage.classList.remove('d-block');
    } else {
        input.classList.remove('is-valid');
        input.classList.add('is-invalid');
        validMessage.classList.remove('d-block');
        invalidMessage.classList.add('d-block');
    }
}


// check email input, show message and return if correct
function checkEmailHandler(input) {
    const result = isValidEmail(input.value.trim());
    showMessage(input, result);
    return result;
}

// check password input, show message and return if correct
function checkPasswordHandler(input) {
    const result = isValidPassword(input.value);
    showMessage(input, result);
    return result;
}

// show or hide password
function togglePassword(inputId, buttonId) {
    const input = document.getElementById(inputId);    // the targetted password input
    const eyeButton = document.getElementById(buttonId).querySelector('img');    //the triggered eye button

    if (input.type === 'password') {
        input.type = 'text';    // show as text
        eyeButton.style.opacity = '0.5';
    } else {
        input.type = 'password';
        eyeButton.style.opacity = '1';
    }
}

// check if 'confirm password' and 'new password' matches
function checkBothPasswords (passwordInput, confirmInput) {
    let result = true;

    // if confirm password is empty or both doesn't match
    if (confirmInput.value === '' || confirmInput.value !== passwordInput.value) {
        result = false;
    }

    showMessage(confirmInput, result);    // display valid or invalid messages
    return result;
}


// ----------- HANDLERS -----------

// SIGN-IN PAGE
function handleSignInPage() {
    const form = document.getElementById('signin-form');
    const emailInput = document.getElementById('signin-email');
    const passwordInput = document.getElementById('signin-password');
    const eyeToggleButton = document.getElementById('signin-toggle');

    // event listener for every blur event (when user clicks out of input field)
    emailInput.addEventListener('blur', function() {
        checkEmailHandler(emailInput);
    });

    passwordInput.addEventListener('blur', function() {
        checkPasswordHandler(passwordInput);
    });

    // event listener for eye button toggle
    eyeToggleButton.addEventListener('click', function() {
        togglePassword('signin-password', 'signin-toggle');
    });

    // event listener for submit button
    form.addEventListener('submit', function (event) {
        event.preventDefault();    // stop browser from reloading

        // to accept submission, check if inputs are ok or not
        const emailOk = checkEmailHandler(emailInput);
        const passwordOk = checkPasswordHandler(passwordInput);

        if (emailOk === false || passwordOk === false) {
            return;    // submission not accepted
        }

        // saving the inputs to browser storage for later use
        sessionStorage.setItem('userEmail', emailInput.value.trim().toLowerCase());
        sessionStorage.setItem('userPassword', passwordInput.value);

        console.log(sessionStorage);

        // go to the welcome page, signned in successfully
        goTo('welcome-card-page');
    });
}


// REGISTER PAGE
function handleRegisterPage() {
    const form = document.getElementById('register-form');
    const emailInput = document.getElementById('register-email');

    // event listener on blur event
    emailInput.addEventListener('blur', function() {
        checkEmailHandler(emailInput);
    });

    // event listener for submit button
    form.addEventListener('submit', function (event) {
        event.preventDefault();

        if (checkEmailHandler(emailInput) === false) {
            return;
        }

        sessionStorage.setItem('signupEmail', emailInput.value.trim().toLowerCase());

        // go to the create password page (register step 2)
        goTo('create-password-page');
    });
}


// CREATE PASSWORD PAGE
function handleCreatePasswordPage() {
    const form = document.getElementById('create-account-form');
    const passwordInput = document.getElementById('create-account-password');
    const confirmInput = document.getElementById('create-password-confirm');

    // event listener on blur event
    passwordInput.addEventListener('blur', function() {
        checkPasswordHandler(passwordInput);
    });

    confirmInput.addEventListener('blur', function() {
        checkBothPasswords(passwordInput, confirmInput);
    });

    // event listener for eye buttons to toggle
    document.getElementById('create-password-toggle').addEventListener('click', function() {
        togglePassword('create-account-password', 'create-password-toggle');
    });

    document.getElementById('confirm-password-toggle').addEventListener('click', function() {
        togglePassword('create-password-confirm', 'confirm-password-toggle');
    });

    // event listener for submit button
    form.addEventListener('submit', function (event) {
        event.preventDefault();

        // to accept submission, check if inputs are ok or not
        const passwordOk = checkPasswordHandler(passwordInput);
        const confirmPasswordOk = checkBothPasswords(passwordInput, confirmInput);

        if (passwordOk === false || confirmPasswordOk === false) {
            return;    // submission not accepted
        }

        // saving the inputs to browser storage for later use    | it also replaces the other values stored inside the key
        sessionStorage.setItem('userEmail', sessionStorage.getItem('signupEmail'));
        sessionStorage.setItem('userPassword', passwordInput.value);

        console.log(sessionStorage);

        // go to the welcome page, signned in successfully
        goTo('welcome-card-page');
    })
}

// FORGOT PASSWORD PAGE
function handleForgotPasswordPage() {
    const form = document.getElementById('forgot-password-form');
    const emailInput = document.getElementById('forgot-password-email');

    // event listener on blur event
    emailInput.addEventListener('blur', function() {
        checkEmailHandler(emailInput);
    });

    // event listener for submit button
    form.addEventListener('submit', function (event) {
        event.preventDefault();

        if (checkEmailHandler(emailInput) === false) {
            return;
        }

        sessionStorage.setItem('resetEmail', emailInput.value.trim().toLowerCase());

        // go to the create password page (register step 2)
        goTo('check-inbox-page');
    });
}


// CHECK INBOX PAGE
function handleCheckInboxPage() {
    // span is replaced with session storage's email in the showPage function

    // back-to sign in page button
    document.getElementById('backto-signin-button').addEventListener('click', function() {
        sessionStorage.removeItem('resetEmail');

        goTo('signin-page');
    });
}


// WELCOME PAGE
function handleWelcomePage() {
    document.getElementById('get-started-button').addEventListener('click', function() {
        // go back to the home page
        window.location.href = 'index.html';
    });
}


handleSignInPage();
handleRegisterPage();
handleCreatePasswordPage();
handleForgotPasswordPage();
handleCheckInboxPage();
handleWelcomePage();


// event listener to follow the hash in the address bar and show correct page/section
window.addEventListener('hashchange', function() {
    showPage(window.location.hash.replace('#', ''));
});

// on the first load
showPage(window.location.hash.replace('#', ''));