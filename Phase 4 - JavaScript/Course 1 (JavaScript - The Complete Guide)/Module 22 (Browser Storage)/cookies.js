// Cookies
// By default Cookies expires when the Session ends
// But we can adjust the expiry data (expires=date) or time (max-age=seconds)

const storeBtn = document.getElementById('store-btn');
const retrBtn = document.getElementById('retrieve-btn');

storeBtn.addEventListener('click', () => {
    const userId = 'u123';
    const user = {
        name: 'Max',
        age: 25,
        hobbies: ['Sports', 'Reading']
    };
    // document.cookie = `uid = ${userId}`;    // adds new data to Cooking
    document.cookie = `uid = ${userId}; max-age=5`;    // setting expiry time
    
    document.cookie = `user = ${JSON.stringify(user)}`;
});

retrBtn.addEventListener('click', () => {
    console.log(document.cookie);    // display all the cookies in a line separated by semicolon
    console.log(document.cookie.split(';'));    // splits the line on the semicolon into separate item in an array, but has whitespaces
    
    // to remove the whitespaces in the splitted data:
    const cookieData = document.cookie.split(';');
    const data = cookieData.map( i => {
        return i.trim();
    });
    console.log(data);
    // Getting the Data
    console.log(data[0].split('=')[1]);   // the user id value
    console.log(data[1].split('=')[1]);   // the user value

    // but getting data using index value is not effictive, if any value has expiry time
    // because by default the cookies stays until the session end or user removes them,
    // but if any cookie has expiry time, after reloading the page, it will again be added at the end
    // so we should search for a cookie by the key value
    
});