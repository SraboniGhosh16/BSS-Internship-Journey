/* Local Storage
- Easy to use Key value storage
- Store Basic Data
- Methods:
localStorage.clear(): clears the local Storage
localStorage.key(indexNumber): gets the Key at that indexed
localStorage.length: shows the length of the Storage
localStorage.removeItem(keyValue): removes the item with that Key
localStorage.setItem(key, value): adds the item with Key & Value

- Both Key & Value stored in Local Storage have to be in String
- Local Storage can easily be Modified/Removed from the Browser Application Storage


Session Storage
- Session Storage as long as a Window/Tab is Active, even after Relading the Page,
but when the Tab is closed, and it is re-opened, Session Storage is Cleared.

- Local Storage survives this. 
Local Stoage is never cleared automatically Unless it is cleared by the User manually.
*/


const userId = 'u123';
// localStorage.setItem('uid', userId);
const user = {
    name: 'Max',
    age: 25,
    hobbies: ['Sports', 'Reading']
};

const storeBtn = document.getElementById('store-btn');
const retrBtn = document.getElementById('retrieve-btn');

storeBtn.addEventListener('click', () => {
    // localStorage.setItem('uid', userId);    // setting an item, string value
    sessionStorage.setItem('uid', userId);
    localStorage.setItem('user', JSON.stringify(user));    // setting an item, object converted to string value
});

retrBtn.addEventListener('click', () => {
    const extractedId = sessionStorage.getItem('uid');    // getting an item
    const extractedUser = JSON.parse(localStorage.getItem('user'));
    console.log(extractedUser);
    if (extractedId) {
        console.log('Got the ID -', extractedId);
    } else {
        console.log('Could Not Find ID.');
    }
});