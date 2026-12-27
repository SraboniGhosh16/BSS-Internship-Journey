// NASA APOD Api: https://api.nasa.gov/
const count = 10;
const apiKey = 'DEMO_KEY';
const apiUrl = `https://science.nasa.gov/wp-json/wp/v2/apod-basic/?api_key=${apiKey}&count=${count}`;

let resultsArray = [];
let favorites = {};

const resultsNav = document.getElementById('resultsNav');
const favoritesNav = document.getElementById('favoritesNav');
const imagesContainer = document.querySelector('.images-container');
const saveConfirmed = document.querySelector('.save-confirmed');
const loader = document.querySelector('.loader');


function showContent(page) {
    window.scrollTo({ top: 0, behavior: 'instant'});    // to the top

    if (page === 'results') {
        resultsNav.classList.remove('hidden');
        favoritesNav.classList.add('hidden');
    } else {
        resultsNav.classList.add('hidden');
        favoritesNav.classList.remove('hidden');
    }
    // Hide the Loader
    loader.classList.add('hidden');
}

function createDOMNodes(page) {
    const currentArray = page === 'results' ? resultsArray : Object.values(favorites);

    console.log('Page:', page);
    console.log('Current Array:', currentArray);

    currentArray.forEach(result => {
        // Card Container (div Element)
        const card = document.createElement('div');
        card.classList.add('card');

        // Link Element (a)
        const link = document.createElement('a');
        link.href = result.hdurl;
        link.title = 'View Full Image';
        link.target = '_blank';

        // Image Element (img)
        const image = document.createElement('img');
        image.src = result.hdurl;
        image.alt = 'NASA Picture of the Day';
        // image.loading = 'lazy';
        image.classList.add('card-img-top');

        // Card Body (div Element)
        const cardBody = document.createElement('div');
        cardBody.classList.add('card-body');

        // Card Title (h5 Element)
        const cardTitle = document.createElement('h5');
        cardTitle.classList.add('card-title');
        cardTitle.textContent = result.title;

        // Save Text (p Element)
        const saveText = document.createElement('p');
        saveText.classList.add('clickable');

        if (page === 'results') {
            saveText.textContent = 'Add to Favorites';
            // saveText.onclick = `saveFavorite('${result.url}')`;
            saveText.setAttribute('onclick', `saveFavorite('${result.url}')`);
        } else {
            saveText.textContent = 'Remove Favorites';
            // saveText.onclick = `saveFavorite('${result.url}')`;
            saveText.setAttribute('onclick', `removeFavorite('${result.url}')`);
        }
        

        // Card Text (p Element)
        const cardText = document.createElement('p');
        // cardText.textContent = result.explanation;
        cardText.innerHTML = result.explanation;

        // Footer Container (small Element)
        const footer = document.createElement('small');
        footer.classList.add('text-muted');

        // Date (string Element)
        const date = document.createElement('strong');
        date.textContent = result.date;

        // Copyright (span Element)
        const copyrightResult = result.copyright === undefined ? '' : result.copyright;
        const copyright = document.createElement('span');
        // copyright.textContent = ` ${copyrightResult}`;
        copyright.innerHTML = ` ${copyrightResult}`;


        // append works with adding multiple object, appendChild adds single object
        // Append
        footer.append(date, copyright);    // adding date and copyright element inside footer (div)
        cardBody.append(cardTitle, saveText, cardText, footer);    // adding these elements (order matters) inside cardBody div
        link.appendChild(image);    // adding image (single element)

        card.append(link, cardBody);

        // console.log(card);
        imagesContainer.appendChild(card);
    });
}


function updateDOM(page) {
    // get favorites from localStorage
    if (localStorage.getItem('nasaFavorites')) {
        favorites = JSON.parse(localStorage.getItem('nasaFavorites'));
        // console.log(favorites);
    }
    // refresh the page automatically
    imagesContainer.textContent = '';

    createDOMNodes(page);
    showContent(page);
}

// Get 10 images from API
async function getNasaPictures() {
    // Display Loader
    loader.classList.remove('hidden');

    try {
        const response = await fetch(apiUrl);

        resultsArray = await response.json();
        // console.log(resultsArray);

        updateDOM('results');
    } catch (error) {
        // Catch Error Here
    }
}

// Add Results to favorite from the DOM
function saveFavorite(itemUrl) {
    console.log(itemUrl);

    resultsArray.forEach(item => {
        if (item.url.includes(itemUrl) && !favorites[itemUrl]) {
            favorites[itemUrl] = item;

            console.log(favorites);

            // Show Save Confirmation for 2 Seconds
            saveConfirmed.hidden = false;
            setTimeout(() => {
                saveConfirmed.hidden = true;
            }, 2000);

            // Save Favorites in localStorage
            localStorage.setItem('nasaFavorites', JSON.stringify(favorites));
        }
    });
}

// Remove items from Favorites
function removeFavorite(itemUrl) {
    if (favorites[itemUrl]) {
        delete favorites[itemUrl];

        // Update Favorites in localStorage
        localStorage.setItem('nasaFavorites', JSON.stringify(favorites));
        updateDOM('favorites');
    }
}


// On Load
getNasaPictures();