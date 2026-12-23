// Navbar scroll
function userScroll() {
    const navbar = document.querySelector('.navbar');
    // const navbarCollapse = document.querySelector('.navbar-collapse');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('bg-customize');
            // navbarCollapse.classList.remove('bg-customize');
        } else {
            navbar.classList.remove('bg-customize');
            // navbarCollapse.classList.add('bg-customize');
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



// ---------- ADDING ELEMENTS USING JavaScipt TO THE PAGE ----------
// dynamically inserting the budget filter options to the budget-card-body
const budgetCardBody = document.getElementById('budget-card-body');
const budgets = [
    {budgetId: 'budget-1', budgetLabel: '$ 0 - $ 200', min: 0, max: 200, budgetCount: '200'},
    {budgetId: 'budget-2', budgetLabel: '$ 200 - $ 500', min: 200, max: 500, budgetCount: '100'},
    {budgetId: 'budget-3', budgetLabel: '$ 500 - $ 1,000', min: 500, max: 1000, budgetCount: '15'},
    {budgetId: 'budget-4', budgetLabel: '$ 1,000 - $ 2,000', min: 1000, max: 2000, budgetCount: '12'},
    {budgetId: 'budget-5', budgetLabel: '$ 2,000 - $ 5,000', min: 2000, max: 5000, budgetCount: '230'}
];

let budgetCardBodyHTML = '';   // to append the whole html here, then add this to DOM
budgets.forEach(budget => {
    budgetCardBodyHTML += `
        <div class="d-flex justify-content-between align-items-center budget-form">
            <div class="form-check">
                <input type="checkbox" class="form-check-input budget-checkbox" value="" id="${budget.budgetId}" data-min="${budget.min}" data-max="${budget.max}">
                <label for="${budget.budgetId}" class="form-check-label">${budget.budgetLabel}</label>
            </div>
            <span class="form-check-span">${budget.budgetCount}</span>
        </div>
    `;
});
// console.log(budgetCardBodyHTML);
budgetCardBody.innerHTML = budgetCardBodyHTML;


// dynamically inserting the popular filters options to the popular-filters-card-body
const pFiltersCardBody = document.getElementById('popular-filters-card-body');
const pFilters = [
    {pFilterId: 'pFilter-1', pFilterLabel: 'Free cancellation', pFilterCount: '200'},
    {pFilterId: 'pFilter-2', pFilterLabel: 'Spa', pFilterCount: '100'},
    {pFilterId: 'pFilter-3', pFilterLabel: 'Beach front', pFilterCount: '15'},
    {pFilterId: 'pFilter-4', pFilterLabel: 'Hot tub/ jacuzzi', pFilterCount: '12'},
    {pFilterId: 'pFilter-5', pFilterLabel: 'Book without credit card', pFilterCount: '230'},
    {pFilterId: 'pFilter-6', pFilterLabel: 'No prepayment', pFilterCount: '12'}
];

let pFiltersCardBodyHTML = '';   // to append the whole html here, then add this to DOM
pFilters.forEach(pFilter => {
    pFiltersCardBodyHTML += `
        <div class="d-flex justify-content-between align-items-center budget-form">
            <div class="form-check">
                <input type="checkbox" class="form-check-input" value="" id="${pFilter.pFilterId}">
                <label for="${pFilter.pFilterId}" class="form-check-label">${pFilter.pFilterLabel}</label>
            </div>
            <span class="form-check-span">${pFilter.pFilterCount}</span>
        </div>
    `;
});
// console.log(pFiltersCardBodyHTML);
pFiltersCardBody.innerHTML = pFiltersCardBodyHTML;


// dynamically inserting the activities filter options to the activities-card-body
const activitiesCardBody = document.getElementById('activities-card-body');
const activities = [
    {activityId: 'activity-1', activityLabel: 'Fishing', activityCount: '200'},
    {activityId: 'activity-2', activityLabel: 'Hiking', activityCount: '100'},
    {activityId: 'activity-3', activityLabel: 'Beach', activityCount: '15'},
    {activityId: 'activity-4', activityLabel: 'Cycling', activityCount: '12'},
    {activityId: 'activity-5', activityLabel: 'Sauna', activityCount: '230'},
    {activityId: 'activity-6', activityLabel: 'Night lights', activityCount: '12'}
];

let activitiesCardBodyHTML = '';   // to append the whole html here, then add this to DOM
activities.forEach(activity => {
    activitiesCardBodyHTML += `
        <div class="d-flex justify-content-between align-items-center budget-form">
            <div class="form-check">
                <input type="checkbox" class="form-check-input" value="" id="${activity.activityId}">
                <label for="${activity.activityId}" class="form-check-label">${activity.activityLabel}</label>
            </div>
            <span class="form-check-span">${activity.activityCount}</span>
        </div>
    `;
});
// console.log(activitiesCardBodyHTML);
activitiesCardBody.innerHTML = activitiesCardBodyHTML;



// dynamically inserting the hotel details to the hotel-results
const hotelResultsBody = document.getElementById('hotel-results');
const hotelLoadMore = document.getElementById('load-more-button');
const hotelNoResultsBody = document.getElementById('no-results-found');


const hotels = [
    {
        name: 'Lakeside Motel Warefront',
        image: 'images/hotel-1.png',
        bookBadge: 'Book now and receive 15% off',
        discountBadge: '',
        offerBadge: '5% off',
        discountPrice: '$150', newPrice: '$130'},
    {
        name: 'Julia Dens Resort',
        image: 'images/hotel-2.png',
        bookBadge: '', discountBadge: '', offerBadge: '', discountPrice: '',
        newPrice: '$240'},
    {
        name: 'Aghnim Scepter Hotel',
        image: 'images/hotel-3.png',
        bookBadge: '',
        discountBadge: 'Receive 30% discount on a restaurant', offerBadge: '', discountPrice: '',
        newPrice: '$300'},
    {
        name: 'Marineford Hotel',
        image: 'images/hotel-4.png', bookBadge: '', discountBadge: '', offerBadge: '', discountPrice: '',
        newPrice: '$120'},
    {
        name: 'Shanghai Open House',
        image: 'images/hotel-5.png', bookBadge: '', discountBadge: '', offerBadge: '', discountPrice: '',
        newPrice: '$145'},
    {
        name: 'Ocean Waves Resort',
        image: 'images/hotel-6.png', bookBadge: '', discountBadge: '', offerBadge: '', discountPrice: '',
        newPrice: '$130'},
    {
        name: 'Maimi City frontier',
        image: 'images/hotel-7.png', bookBadge: '',
        discountBadge: 'Receive 30% discount on a restaurant', 
        offerBadge: '15% off',
        discountPrice: '$200', newPrice: '$190'},
    {
        name: 'Lakeside Motel Warefront',
        image: 'images/hotel-8.png', bookBadge: '', discountBadge: '',
        offerBadge: '15% off',
        discountPrice: '$320', newPrice: '$300'}
];

function hotelHTML(hotel) {
    const hotelDetailsHTML = `
                <div class="card hotel-card my-4">
                    <div class="d-flex flex-column flex-md-row">
                        <div class="card-image mx-3 my-md-auto mt-3 d-flex justify-content-center">
                            <img src="${hotel.image}" class="img-fluid rounded-2" style="height: 200px; width: 285px;" alt="">
                        </div>

                        <div class="card-body hotel-card-body d-flex justify-content-between gap-1">
                            <div class="hotel-information">
                                <p class="hotel-name fs-5 mb-2">${hotel.name}</p>

                                <div class="hotel-rating mb-3 d-flex align-items-center">
                                    <img src="images/star.png" alt="">
                                    <img src="images/star.png" alt="">
                                    <img src="images/star.png" alt="">
                                    <img src="images/star.png" alt="">
                                    <img src="images/star-half.png" alt="">
                                    <span class="lh-1 ms-2" style="font-size: 14px; color: #4F4F4F;">4.5 (1200 Reviews)</span>
                                </div>

                                <p class="hotel-texts mb-1" style="font-weight: 500;">Live a little and celbrate with champagne</p>
                                <p class="hotel-subtexts">
                                    Reats include a glass of French champagne, parking and a late checkout. Gym included. Flexible cancellation applies
                                </p>

                                <button class="btn btn-sm btn-primary text-white" style="padding: 10px 18px;">See availability</button>
                            </div>

                            <div class="hotel-pricing d-flex flex-column justify-content-between align-items-end">
                                ${ !hotel.bookBadge && !hotel.discountBadge ? '<div></div>' : `
                                    ${ hotel.bookBadge ? `<span class="badge badge-booknow py-2 px-3">${hotel.bookBadge}</span>` : '<span class="badge badge-booknow py-2 px-3 d-none"></span>' }
                                    ${ hotel.discountBadge ? `<span class="badge badge-discount py-2 px-3">${hotel.discountBadge}</span>` : '<span class="badge badge-discount py-2 px-3"></span>' }
                                `}

                                <div class="price-details">
                                    <div class="discount-rooms d-flex flex-column align-items-end">
                                        ${ hotel.offerBadge ? `<span class="badge badge-offer py-2 px-3">${hotel.offerBadge}</span>` : '<div></div>' }
                                        
                                        <p class="hotel-rooms mb-0 mt-1">1 room 2 days</p>
                                    </div>
                                    <div class="price-tax d-flex flex-column align-items-end">
                                        <div class="prices d-flex align-items-center gap-2">
                                            ${ hotel.discountPrice ? `<p class="prev-price mb-0">${hotel.discountPrice}</p>` : '<div></div>'}
                                            
                                            <p class="new-price fs-5 mb-0">${hotel.newPrice}</p>
                                        </div>
                                        <p class="hotel-taxes mb-0">Includes taxes and fees</p>
                                    </div>
                                </div>
                            </div>
                            
                        </div>
                    </div>
                </div>
    `;
    return hotelDetailsHTML;
}

function showAllHotels() {
    const hotelResultsBody = document.getElementById('hotel-results');
    let hotelResultsBodyHTML = '';   // to append the whole html here, then add this to DOM

    hotels.forEach(hotel => {
        hotelResultsBodyHTML += hotelHTML(hotel);
    });

    hotelResultsBody.innerHTML = hotelResultsBodyHTML;

    hotelResultsBody.classList.remove('d-none');
    hotelLoadMore.classList.remove('d-none');
    hotelNoResultsBody.classList.add('d-none');
}

showAllHotels();




// ---------- LISTENING TO SOME EVENTS ----------
// Coming from the index page, with input data in the storage
document.addEventListener('DOMContentLoaded', () => {
    const storedData = sessionStorage.getItem('searchInputs');

    if (storedData) {
        const data = JSON.parse(storedData);

        if (data.location) {
            document.getElementById('locationInput').value = data.location;
        }

        if (data.checkin) {
            document.getElementById('checkinDate').value = data.checkin;
        }

        if (data.checkout) {
            document.getElementById('checkoutDate').value = data.checkout;
        }

        if (data.guests) {
            document.getElementById('guestsInput').value = data.guests;
        }
    }
})


// store the user input to session storage to pass those to the search page
const searchButton = document.getElementById('search-form');

function getFormInput(event) {
    event.preventDefault();

    // console.log('idjk');
    const searchInputs = {
        location: document.getElementById('locationInput').value.trim(),
        checkin: document.getElementById('checkinDate').value,
        checkout: document.getElementById('checkoutDate').value,
        guests: document.getElementById('guestsInput').value
    }

    sessionStorage.setItem('searchInputs', JSON.stringify(searchInputs));

    window.location.href = 'search.html';
}

searchButton.addEventListener('submit', getFormInput);


// hotels found after filter
function showHotelsFound(hotelsfoundHTML) {
    const hotelResultsBody = document.getElementById('hotel-results');

    hotelResultsBody.innerHTML = hotelsfoundHTML;

    hotelResultsBody.classList.remove('d-none');
    hotelLoadMore.classList.remove('d-none');
    hotelNoResultsBody.classList.add('d-none');
}

// no results found after filter
function showNoHotelsFound() {
    // const noResultsFoundSection = document.getElementById('hotel-results-and-more');
    // noResultsFoundSection.innerHTML = `
    //     <div class="no-results-found d-flex my-8 justify-content-center">
    //         <p class="fs-3 fw-bold" style="letter-spacing: 2px;">--- No Hotels Found ---</p>
    //     </div>
    // `;
    // return noResultsFoundSection;
    hotelResultsBody.classList.add('d-none');
    hotelLoadMore.classList.add('d-none');
    hotelNoResultsBody.classList.remove('d-none');
}



// Search by Property Name Button
const searchHotelButton = document.getElementById('search-hotel-button');
// also update the search outputs span
const hotelNameOutput = document.getElementById('search-result-location');
const hotelCountOutput = document.getElementById('search-result-count');
const initialHotelName = hotelNameOutput.textContent;
const initialHotelCount = hotelCountOutput.textContent;

function searchHotel() {
    const hotelNameSearch = document.getElementById('input-hotel-name').value.trim().toLowerCase();

    // console.log(hotelNameSearch, "hey");
    let hotelNameSearchHTML = '';
    let hotelCount = 0;

    if (hotelNameSearch) {
        hotels.forEach(hotel => {
            const hotelName = hotel.name.toLowerCase();
            if (hotelName.includes(hotelNameSearch)) {
                hotelNameSearchHTML += hotelHTML(hotel);

                console.log(hotelNameSearch);
                // console.log(hotelNameSearchHTML);

                hotelCount++;
            }
            // console.log(hotelName, "hiiii");
        })

        hotelNameOutput.textContent = hotelNameSearch.toUpperCase();
        hotelCountOutput.textContent = hotelCount;

        if (hotelNameSearchHTML) {
            showHotelsFound(hotelNameSearchHTML);
        } else {
            showNoHotelsFound();
        }
    } else {
        hotelNameOutput.textContent = initialHotelName;
        hotelCountOutput.textContent = initialHotelCount;
        // console.log(hotelNameSearch, "should be here when blank");
        showAllHotels();
    }
}

searchHotelButton.addEventListener('click', searchHotel);



// apply the budget check box filter
const allBudgetsBoxes = document.querySelectorAll('.budget-checkbox');

function applyBudgetFilter() {
    let budgetsMinRange = Infinity;
    let budgetsMaxRange = 0;

    for (const budgetBox of allBudgetsBoxes) {
        if (budgetBox.checked) {
            if (budgetsMinRange > Number(budgetBox.dataset.min)) {
                budgetsMinRange = Number(budgetBox.dataset.min);
            }
            if (budgetsMaxRange < Number(budgetBox.dataset.max)) {
                budgetsMaxRange = Number(budgetBox.dataset.max);
            }
        }
    }
    
    let budgetFilteredHotels = '';

    if (budgetsMaxRange) {
        hotels.forEach(hotel => {
            const price = Number(hotel.newPrice.replace('$', '').replace(',', ''));

            if ( price >= budgetsMinRange && price <= budgetsMaxRange) {
                budgetFilteredHotels += hotelHTML(hotel);
            }
        })

        if (budgetFilteredHotels) {
            // console.log(budgetsMaxRange, 'in range is checked');
            showHotelsFound(budgetFilteredHotels);
        } else {
            showNoHotelsFound();
        }
        
    } else {
        showAllHotels();
    }
}

for (const budgetBox of allBudgetsBoxes) {
    budgetBox.addEventListener('change', applyBudgetFilter);
}