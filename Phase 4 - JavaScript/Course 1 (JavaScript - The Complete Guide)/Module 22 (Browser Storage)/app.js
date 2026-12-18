// IndexDB

const storeBtn = document.getElementById('store-btn');
const retrBtn = document.getElementById('retrieve-btn');

// Creating or Opening a Storage Connection, which returns a Request
const dbRequest = indexedDB.open('StorageDummy', 1);    // indexedDB.open('databaseName', version);

let db;    // to configure the database

// To check if Request is Accepted
dbRequest.onsuccess = function(event) {
    db = event.target.result;    // to configure the database
};

// To check if Request is Accepted and Interact with the Database
dbRequest.onupgradeneeded = function(event) {
    db = event.target.result;    // to configure the database

    const objStore = db.createObjectStore('products', {keyPath: 'id'});

    objStore.transaction.oncomplete = function(event) {
        const productsStore = db.transaction('products', 'readwrite').objectStore('products');

        productsStore.add({id: 'p1', title: 'The First Product', price: 12.99, tags: ['Expensive', 'Luxury']});
    };
};
// Request Declined
dbRequest.onerror = function(event) {
    console.log(event);
};

storeBtn.addEventListener('click', () => {
    if (!db) {
        return;
    }

    const productsStore = db.transaction('products', 'readwrite').objectStore('products');

    productsStore.add({id: 'p2', title: 'The Second Product', price: 4.99, tags: ['Cheap', 'Regular']});
});

retrBtn.addEventListener('click', () => {
    const productsStore = db.transaction('products', 'readwrite').objectStore('products');

    const request = productsStore.get('p2');

    request.onsuccess = function() {
        console.log(request.result);
    };
});