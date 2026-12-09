const addMovieModal = document.getElementById('add-modal');
// const addMovieModal = document.querySelector('#add-modal'); // does not reflect live changes, so we prefer the get element method
// const addMovieModal = document.body.children[1];

const startAddMovieButton = document.querySelector('header button');
// const startAddMovieButton = document.querySelector('header').lastElementChild; // last element may change in the future, so we avoid this

const backdrop = document.getElementById('backdrop');

const cancelAddMovieButton = addMovieModal.querySelector('.btn--passive');
const confirmAddMovieButton = cancelAddMovieButton.nextElementSibling;

const userInputs = addMovieModal.querySelectorAll('input');

const movies = [];

const entryTextSection = document.getElementById('entry-text');

const deleteMovieModal = document.getElementById('delete-modal');


// Cancel movie Deletion
const deleteMovieCancel = () => {
    toggleBackdrop();
    deleteMovieModal.classList.remove('visible');
}

// Confirm movie Deletion
const deleteMovieConfirm = movieId => {
    let movieIndex = 0;
    for (const movie of movies) {
        if (movie.id === movieId) {
            break;
        }
        movieIndex++;
    }
    movies.splice(movieIndex, 1); // removes the movie from the core code list

    const listRoot = document.getElementById('movie-list');  // removes the movie from the UI
    listRoot.children[movieIndex].remove();
    // listRoot.removeChild(listRoot.children[movieIndex]);
    deleteMovieCancel();
    updateUI();
};

// Delete the added movie from the list
const deleteMovieElement = (movieId) => {
    deleteMovieModal.classList.add('visible');
    toggleBackdrop();

    const cancelDeletionBtn = deleteMovieModal.querySelector('.btn--passive');
    
    let confirmDeletionBtn = deleteMovieModal.querySelector('.btn--danger');
    confirmDeletionBtn.replaceWith(confirmDeletionBtn.cloneNode(true));
    confirmDeletionBtn = deleteMovieModal.querySelector('.btn--danger');
    
    cancelDeletionBtn.removeEventListener('click', deleteMovieCancel);
    cancelDeletionBtn.addEventListener('click', deleteMovieCancel);
    
    confirmDeletionBtn.addEventListener('click', deleteMovieConfirm.bind(null, movieId));
};

// Display the added movie details
const addNewMovieElement = (id, title, imageUrl, rating) => {
    const newMovieElement = document.createElement('li');
    newMovieElement.className = 'movie-element';
    newMovieElement.innerHTML = `
        <div class="movie-element__image">
            <img src="${imageUrl}" alt="${title}">
        </div>
        <div class="movie-element__info">
            <h2>${title}</h2>
            <p>${rating}/5 Stars</p>
        </div>
    `;
    newMovieElement.addEventListener('click', deleteMovieElement.bind(null, id));

    const listRoot = document.getElementById('movie-list');
    listRoot.append(newMovieElement);
}

// Hides the entry text when movie is added
const updateUI = () => {
    if (movies.length === 0) {
        entryTextSection.style.display = 'block';
    } else {
        entryTextSection.style.display = 'none';
    }
};

// Clear the input areas in the movie modal
const clearMovieInputs = () => {
    for (const userInput of userInputs) {
        userInput.value = '';
    }
};

// Collect and Validate user input
const confirmAddMovieModal = () => {
    const titleValue = userInputs[0].value;
    const imgUrlValue = userInputs[1].value;
    const ratingValue = userInputs[2].value;

    if (titleValue.trim() === '' || imgUrlValue.trim() === '' || ratingValue.trim() === '' || +ratingValue < 1 || +ratingValue > 5) {
        alert("Please Enter Valid Values (Rating between 1 and 5).");
        return;
    }

    const newMovie = {
        id: Math.random().toString(),
        title: titleValue,
        image: imgUrlValue,
        rating: ratingValue
    };

    movies.push(newMovie);
    console.log(movies);
    closeMovieModal();
    clearMovieInputs();
    toggleBackdrop();
    updateUI();
    addNewMovieElement(newMovie.id, titleValue, imgUrlValue, ratingValue);
};

// Close Movie Modal when Cancel button is clicked
const cancelAddMovieModal = () => {
    closeMovieModal();
    toggleBackdrop();
    clearMovieInputs();
};

// Close Movie Modal when Backdrop is clicked
const backdropClickHandler = () => {
    closeMovieModal();
    deleteMovieCancel();
    clearMovieInputs();
};

// Toggle the Backdrop Color
const toggleBackdrop = () => {
    backdrop.classList.toggle('visible');
};

// Close Movie Modal
const closeMovieModal = () => {
    addMovieModal.classList.remove('visible');
}

// Toggle the Movie Modal
const showMovieModal = () => {
    addMovieModal.classList.add('visible');
    toggleBackdrop();
};

startAddMovieButton.addEventListener('click', showMovieModal);
backdrop.addEventListener('click', backdropClickHandler);
cancelAddMovieButton.addEventListener('click', cancelAddMovieModal);
confirmAddMovieButton.addEventListener('click', confirmAddMovieModal);