// -------------- Code --------------
const addMovieBtn = document.getElementById('add-movie-btn');
const searchBtn = document.getElementById('search-btn');

const movies = [];



// Search Movie
const searchMovieHandler = () => {
    const filterTerm = document.getElementById('filter-title').value;
    renderMovies(filterTerm);
};

// Display Movie Information
const renderMovies = (filter = '') => {     // assigning the default arguament value to empty string, so that it works when no arguament is passed
    const movieList = document.getElementById('movie-list');

    if (movies.length === 0) {
        movieList.classList.remove('visible');
        return;
    } else {
        movieList.classList.add('visible');
    }

    movieList.innerHTML = '';

    // if filter is empty, then use all movies, otherwise use filtered movies
    const filteredMovies = !filter ? movies : movies.filter(movie => movie.info.title.includes(filter));   // chaining: movie.info.title (goes to movie then info then inside that goes to title)

    filteredMovies.forEach((movie) => {
        const movieEl = document.createElement('li');
        
        const { info } = movie;  // object destructuring (pulling property out of object using specific key name)
        // instead of movie.info.title, we can write info.title
        
        // object destructuring again
        // const { title: movieTitle } = info;
        // now we can use movieTitle instead of info.title

        // to use this keyword
        let text = movie.getFormattedTitle() + ' - ';

        for (const key in info) {
            if (key !== 'title') {
                text = text + `${key}: ${info[key]}`;
            }
        }
        movieEl.textContent = text;
        movieList.append(movieEl);
    });
};

// Add Movie Information
const addMovieHandler = () => {
    const title = document.getElementById('title').value;   // just to get the value of the DOM node
    const extraName = document.getElementById('extra-name').value;
    const extraValue = document.getElementById('extra-value').value;

    if (title.trim() === '' || extraName.trim() === '' || extraValue.trim() === '') {
        return;
    }

    const newMovie = {
        info: {
            title: title,
            [extraName]: extraValue
        },
        id: Math.random(),
        getFormattedTitle() {  // shorthand syntax
            return this.info.title.toUpperCase();   // this keyword: tells JS to look at the thing that is responsible to executing this
        }
    };

    movies.push(newMovie);
    renderMovies();
    console.log(newMovie);
};

addMovieBtn.addEventListener('click', addMovieHandler);
searchBtn.addEventListener('click', searchMovieHandler);