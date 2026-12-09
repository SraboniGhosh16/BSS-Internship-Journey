// ---------------- NOTES ----------------
/*
Objects:
An object in JavaScript is an instance of a class that represents a real-world entity.
It holds its own data and can access the methods defined within its class.

Classes:
A class in JavaScript is a blueprint used to create objects that share similar properties and methods.
It’s a cleaner, more structured way to implement object-oriented programming compared to the older prototype-based approach.

We can RECREATE Objects based on a Class.

my understanding:
Basic HTML: To add Elements/List of Elements in the Browser, we can use <li>/<ul> in HTML, then fetch them using DOM to manipulate them.
Basic Objects: A better approach to manipulate the Elements/List of Elements is to use Objects (first Get the Elements then Pass them to Another Function to Render/display them in the DOM).
Objects Literals: A more Efficient way is to use Object Literals, where we can Pass a List of Products as a Property of the Object & then add Render method inside the Object itself.
Class Based Objects: The most Efficient approach. A reusable CLASS (blueprint/factory) that lets us generate multiple independent OBJECTS (instances) with new Elements and methods.

Static Field/Property/Method:
- Defined with static keyword
- Only accessible on class itself not on instance/object
- Typically used in helper classes, global configuration etc.
Instance Field/Property/Method:
- Defined without static keyword
- Only accessible on instances/objects based on class
- Used for core, reusable logic

Inheritance:
- Inheritance in JavaScript allows one object or class to reuse and extend the properties and methods of another.


Public Fields, Properties & Methods:
- Accessible OUTSIDE of the class/object
- The things we work with in our other code
- eg., product.buy()
Private Fields, Properties & Methods:
- Accessible ONLY INSIDE of the class/object
- The things we work with in our class only (to split & reuse code)
- eg., Hard-coded/fallback values, reused class-specific logic (have to use #)

*/

// ---------------- PRACTICES on Console ----------------
class Person {
    name = 'Max';
}
const p = new Person();
console.log(p);
console.log(typeof(p));  // shows 'object' even though it is type of Person class
// (but still JS keeps in mind that it is based on class)

// we can check if an OBJECT is created based on that CLASS/TYPE or not by using: instaneof
console.log(p instanceof Person);

// Object Descriptors
const person = {name: 'Max', greet() {
    console.log(this.name)
}};
console.log(person);
console.log(person.greet());
console.log(Object.getOwnPropertyDescriptors(person));  // outputs a new object with this object's metadata (the metadata that are shown below)
// to lock down a property:
Object.defineProperty(person, 'name', {
    configurable: true,   // configurable/delete/pop
    enumerable: true,  // readable
    value: person.name,   // value
    writable: false   // editable
});
// now we cannot change the name
console.log(person);






// ---------------- CODE with Notes ----------------
/* const products = [
    {
        title: 'A Pillow',
        imageUrl: 'https://m.media-amazon.com/images/I/61pO8M2D31L._AC_SL1500_.jpg',
        price: 19.99,
        description: 'A Soft Pillow!'
    },
    {
        title: 'A Carpet',
        imageUrl: 'https://m.media-amazon.com/images/I/812nx8QYucL._AC_SL1500_.jpg',
        price: 89.99,
        description: 'A Carpet which You might Like or Not.'
    }
]; */

// Moving the products Array into productList Object (as a Property of productList)
// Then add render method to it. This is called:
// Object Literals
/* const productList = {
    products: [
        {
            title: 'A Pillow',
            imageUrl: 'https://m.media-amazon.com/images/I/71WsvCrHXgL._AC_SL1500_.jpg',
            price: 19.99,
            description: 'A Soft Pillow!'
        },
        {
            title: 'A Carpet',
            imageUrl: 'https://m.media-amazon.com/images/I/812nx8QYucL._AC_SL1500_.jpg',
            price: 89.99,
            description: 'A Carpet which You might Like or Not.'
        }
    ],
    render() {
        const renderHook = document.getElementById('app');   // where we want to render everything
        const prodList = document.createElement('ul');   // creating an Unordered List to render the List of Products
        prodList.className = 'product-list';   // adding a styled className to it
        
        for (const prod of this.products) {
            const prodEl = document.createElement('li');   // creating a List to render each item of the List of Products
            prodEl.className = 'product-item';   // adding a styled className to it

            prodEl.innerHTML = `
                <div>
                    <img src="${prod.imageUrl}" alt="${prod.title}">
                    <div class="product-item__content">
                        <h2>${prod.title}</h2>
                        <h3>\$${prod.price}</h3>
                        <p>${prod.description}</p>
                        <button>Add to Cart</button>
                    </div>
                </div>
            `;
            prodList.append(prodEl);
        }
        renderHook.append(prodList);
    }
};
productList.render(); */


// Creating a Class with Fields and Constructor Method (a method that executes automatically when a new object is created using 'new' keyword)
// Then create new Objects based on the Class. this is called:
// Class Based Objects
// Class for constructing the Product (Let's remember it as Class 1 for notes)
class Product {
    title = 'DEFAULT';    // these are the class fields
    imageUrl;    // class fields can be skipped if we use this method for all the fields to construct them
    description;    // basically when we assign the values of them in the constructor method, we do not need to define the fields earlier
    price;

    // the constructor method
    constructor(title, imageUrl, description, price) {
        this.title = title;   // these are class properties. these properties belongs to each individual object/instance where it is created using 'new' keyword
        this.imageUrl = imageUrl;
        this.description = description;
        this.price = price;
    }
    // we can add multiple class methods
}

// console.log(new Product());  // we can pass properties here too, but that would again be difficult to handle
// that's why we create new Objects (multiple) inside Object Literals, where we can give methods too

// Object Literals with new Objects based on the Classes
/* const productListOL = {
    products: [
        new Product(
            'A Pillow',
            'https://m.media-amazon.com/images/I/71WsvCrHXgL._AC_SL1500_.jpg',
            'A Soft Pillow!',
            19.99
        ),
        new Product(
            'A Carpet',
            'https://m.media-amazon.com/images/I/812nx8QYucL._AC_SL1500_.jpg',
            'A Carpet which You might Like or Not.',
            89.99
        )
    ],
    render() {
        const renderHook = document.getElementById('app');   // where we want to render everything
        const prodList = document.createElement('ul');   // creating an Unordered List to render the List of Products
        prodList.className = 'product-list';   // adding a styled className to it
        
        for (const prod of this.products) {
            const prodEl = document.createElement('li');   // creating a List to render each item of the List of Products
            prodEl.className = 'product-item';   // adding a styled className to it

            prodEl.innerHTML = `
                <div>
                    <img src="${prod.imageUrl}" alt="${prod.title}">
                    <div class="product-item__content">
                        <h2>${prod.title}</h2>
                        <h3>\$${prod.price}</h3>
                        <p>${prod.description}</p>
                        <button>Add to Cart</button>
                    </div>
                </div>
            `;
            prodList.append(prodEl);
        }
        renderHook.append(prodList);
    }
};
productListOL.render(); */

class ElementAttribute {
    constructor(attrName, attrValue) {
        this.name = attrName;
        this.value = attrValue;
    }
}

// Class for Performing For Inheritance (to reuse/extend the properties & methods by another)
class Component {
    constructor(renderHookId, shouldRender = true) {
        this.hookId = renderHookId;
        if (shouldRender) {
            this.render();
        }
    }

    render() {}

    createRootElement(tag, cssClass, attributes) {
        const rootElement = document.createElement(tag);
        if (cssClass) {
            rootElement.className = cssClass;
        }
        if (attributes && attributes.length > 0) {
            for (const attr of attributes) {
                rootElement.setAttribute(attr.name, attr.value);
            }
        }
        document.getElementById(this.hookId).append(rootElement);
        return rootElement;
    }
}


// Using multiple Classes

// Class for Rendering a Single Product Item  (Let's remember it as Class 2 for notes)
class ProductItem extends Component {
    constructor(product, renderHookId) {     // accepting overall product details to construct it
        super(renderHookId, false);
        this.product = product;    // adds a new product property to the eventually created objects
        this.render();
    }

    // method to listen to the Add to Cart Button for Each Product
    addToCart() {
        console.log('Adding Product to the Cart...');
        console.log(this.product);   // as we used bind while calling this function, 'this' here will refer to what it was referring to from where it was called
        App.addProductToCart(this.product);
    }

    // to render a single item
    render() {
        const prodEl = this.createRootElement('li', 'product-item');
        // const prodEl = document.createElement('li');   // creating a List to render each item of the List of Products
        // prodEl.className = 'product-item';   // adding a styled className to it

        prodEl.innerHTML = `
            <div>
                <img src="${this.product.imageUrl}" alt="${this.product.title}">
                <div class="product-item__content">
                    <h2>${this.product.title}</h2>
                    <h3>\$${this.product.price}</h3>
                    <p>${this.product.description}</p>
                    <button>Add to Cart</button>
                </div>
            </div>
        `;

        const addCartButton = prodEl.querySelector('button');
        addCartButton.addEventListener('click', this.addToCart.bind(this));  // binding 'this' so that it can refer to exactly what it is refering here

        // return prodEl;
    }
}

// Class for Rendering the Product List  (Let's remember it as Class 3 for notes)
class ProductList extends Component {
    products = [
        new Product(
            'A Pillow',
            'https://m.media-amazon.com/images/I/71WsvCrHXgL._AC_SL1500_.jpg',
            'A Soft Pillow!',
            19.99
        ),
        new Product(
            'A Carpet',
            'https://m.media-amazon.com/images/I/812nx8QYucL._AC_SL1500_.jpg',
            'A Carpet which You might Like or Not.',
            89.99
        )
    ];   // class field. using Class 1 as the blueprint to construct the Product structure

    // constructor method
    constructor(renderHookId) {
        super(renderHookId, false);
        this.render();
    }    // products field is magically added as a property during the construction process anyways, so we do not need to assign them manually.



    // render method
    render() {
        // const renderHook = document.getElementById('app');   // where we want to render everything
        // const prodList = document.createElement('ul');   // creating an Unordered List to render the List of Products
        // prodList.className = 'product-list';   // adding a styled className to it
        
        this.createRootElement('ul', 'product-list', [new ElementAttribute('id', 'prod-list')]);

        for (const prod of this.products) {
            // const productItem = new ProductItem(prod, 'prod-list');   // using Class 2 as the blueprint to contruct and render single product
            // const prodEl = productItem.render();
            // prodList.append(prodEl);
            // productItem.render();

            new ProductItem(prod, 'prod-list'); // the extended parent class will call render
        }
        // renderHook.append(prodList);
        // return prodList;
    }
}

// Class for Rendering the Added Products to the Screen
class ShoppingCart extends Component {
    items = [];

    set cartItems(value) {
        this.items = value;
        this.totalOutput.innerHTML = `<h2>Total: \$${this.totalAmount.toFixed(2)}</h2>`;  // toFixed(): fixes the range of decimal places
    }

    get totalAmount() {
        const sum = this.items.reduce((prevValue, curItem) => {
            return prevValue + curItem.price;
        }, 0);
        return sum;
    }

    addProduct(product) {
        const updatedItems = [...this.items];
        updatedItems.push(product);
        this.cartItems = updatedItems;
    }

    constructor(renderHookId) {
        super(renderHookId, false);   // calls the constructor in the parent class
        this.render();
    }

    orderProducts() {
        console.log('Ordering....');
        console.log(this.items);
    }

    render() {
        const cartEl = this.createRootElement('section', 'cart');
        // as we are extending this class with Components class, we can just do this instead of manually creating elements
        // const cartEl = document.createElement('section');
        // cartEl.className = 'cart';
        cartEl.innerHTML = `
            <h2>Total: \$${0}</h2>
            <button>Order Now!</button>
        `;
        const orderButton = cartEl.querySelector('button');
        orderButton.addEventListener('click', this.orderProducts.bind(this));

        this.totalOutput = cartEl.querySelector('h2');
        // return cartEl;
    }
}

class Shop {
    constructor() {
        this.render();  // we need nothing else from the base class, so no point to extend this too
    }

    render() {
        // const renderHook = document.getElementById('app');   // where we want to render everything

        // this.cart = new ShoppingCart('app');  // this is a property of shop, so it can be accessed by the classes that calls this class
        // forwarding 'app' as a string for renderHookId
        // const cartEl = this.cart.render();

        // const productList = new ProductList();
        // const prodListEl = productList.render();
        

        // renderHook.append(cartEl);
        // renderHook.append(prodListEl);

        // this.cart = new ShoppingCart('app');
        // this.cart.render();
        // const productList = new ProductList('app');
        // productList.render();
        
        // we no-longer need to construct, then store and then manually call render everything
        // instead we'll use the extended class to do this for every sub-class
        this.cart = new ShoppingCart('app');
        new ProductList('app');
    }
}

class App {
    static cart;

    static init() {
        const shop = new Shop();
        // shop.render();  // the extended parent class will call render
        this.cart = shop.cart;   // goes from App -> Shop -> ShoppingCart class
    }

    static addProductToCart(product) {
        this.cart.addProduct(product);
    }
}

App.init();
// No need to initialize, because init method is static,
// so the object will be created without initializing based on the class App

// const productList = new ProductList();
// productList.render();
// const shop = new Shop();
// shop.render();