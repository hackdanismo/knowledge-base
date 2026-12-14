---
title: JavaScript
description: Documentation on the JavaScript programming language.
author: Dan Jackson
order: 1
featured: true
tags:
  - introduction
  - setup
---

# JavaScript
`JavaScript` files usually end with a `.js` file extension. The `<script>` tag is used to add a script to `HTML` and is usually added before the closing `</body>` tag.

```html
<script src="script.js"></script>
```

The `defer` attribute can be added to the `<script>` tag to control when `JavaScript` is executed. It allows the Browser to download the `JavaScript` while the `HTML` is read. The `JavaScript` code is only executed once the `HTML` has finished being parsed. Because the `JavaScript` is loaded in the background without blocking the `HTML`, the `<script>` can be moved to the `<head>` section of the page.

If working with `DOM` element, using `defer` prevents the `JavaScript` code executing before the element exists in the `DOM` preventing an error.

```html
<script src="script.js" defer></script>
```

## Functions
`Functions` are reusable blocks of code declared using the `function` keyword.

```javascript
function boo() {
    // Code to be executed when the function is called
}

boo();      // Call the function
```

`Functions` can also be written using the more modern `arrow function` syntax.

```javascript
function boo = () => {
    // Code to be executed when the function is called
}
```

To further simplify this, a function can be written using shorthand syntax without a `return` statement.

```javascript
const multiply = (x, y) => x * y;
```

This is the function not using the shorthand syntax, but has a `return` statement.

```javascript
function multiply(x, y) {
    return x * y;
}

multiply(5, 6);     // Call the function and pass values
```

### Parameters
`Parameters` are variables that allow data to be passed into a function. They are placeholder values. A function can have multiple parameters.

```javascript
const greeting = (name, age) => {
    console.log(`Hello, ${name}. You are ${age} years old.`);
}

greeting("Dan", 41);    // Call the function and pass values
```

`Default parameters` can be used in-place of values being passed as `arguments` when the function is called. A function that is called without any values will use the `default parameters`.

```javascript
const greeting = (name = "Peat", age = 9) => {
    console.log(`Hello, ${name}. You are ${age} years old.`);
}

greeting("Dan", 41);    // Call the function and pass values
```

If a function has a single `parameter`, such as `name`, the braces can be removed.

```javascript
const greeting = name => console.log("Hello, " + name);
```

A `template literal` can also be used to make the code easier to read.

```javascript
const greeting = name => console.log(`Hello, ${name}`);
```

### IIFE
An `IIFE (Immediately Invoked Function Expression)` is a `JavaScript` function that executes immediately after it has been defined. Ths does not need to be called as it executes automatically.

```javascript
(() => {
    // Code to be executed automatically
})();
```

Just like a regular function, an `IIFE` can have `parameters`.

```javascript
((name, age) => {
    console.log(`Hello, ${name}. You are ${age} years old.`);   
})("Dan", 41);
```

Global objects, such as `window` and `document`, can be passed into the function to keep them within the scope of the function and avoid being in the global scope.

```javascript
((window, document) => {
    // Code to be executed automatically
})(window, document);
```

## ES Modules
An `ES Module`, also called `ESM` or `ECMAScript Module`, is a built-in `JavaScript` feature to split code into separate files for sharing variables, functions, objects and classes. It uses two main keywords: `import` and `export`. Instead of putting all of the `JavaScript` code into a single file, we can separate the code. This makes the code easier to read, organise, debug and reuse.

A single function can be exported using the `export` keyword.

```javascript
export function add(a, b) {
    return a + b;
}
```

The `default` keyword is used to specify the main value exported from a module.

Once exported, a variable, function, object or class can be imported into a main `JavaScript` file using the `import` keyword. The `import` keyword allows us to use functionality from another file.

```javascript
import { add } from "./script.js"

console.log(add(5, 3));
```

`ES Modules` can be used in the browser. The `type` attribute is added to the `<script>` tag with the value of `module` to tell the browser the file is a `module` and uses `import` and `export`. `ES Modules` are deferred by default so the `defer` attribute is not needed and the `<script>` tag can be added to the `<head>` section of `HTML`.

`ES Modules` do not usually execute on a local machine and usually need a server to work.

```html
<script type="module" src="main.js"></script>
```

## Document
An element in `HTML` can be selected by using the `document.querySelector()` method. This selects and returns the first element matching the selector. It allows `JavaScript` to access, modify and interact with `HTML` elements.

```javascript
const button = document.querySelector(".button");

button.addEventListener("click", () => {
    console.log("Button element has been clicked.");
});
```

The element has a `class`:

```html
<button type="button" class="button">Button</button>
```

To select all matching elements, use `document.querySelectorAll()`.

```javascript
const button = document.querySelectorAll(".button");

buttons.forEach(button => {
    console.log(button);
});
```

## Objects
`Objects` are used in `JavaScript` to store related information together within a single entity. An object contains `properties` to hold data and functions called `methods`.

```javascript
const User = {
    // Properties
    name: "Dan",
    age: 41,
    isLoggedIn: true,

    // Methods
    greet() {
        console.log(`Hello, ${this.name}`);
    }
}
```

`Dot notation` is used to access property values inside of an object.

```javascript
User.name
User.age
User.isLoggedIn
```

`Methods` can be called like a function:

```javascript
User.greet();
```

Objects can also contain an array of objects. This is common in real-world applications especially when working with `APIs` and `databases`.

```javascript
const Users = [
    { name: "Dan", age: 41 },
    { name: "Peat", age: 9 },
    { name: "Ally", age: 19 },
];
```

To access a property inside the array within the object:

```javascript
Users[0].name;          // Dan
Users[1].name;          // Peat
Users[2].name;          // Ally
```

## Class
A `class` is a blueprint for creating multiple objects that share the same `properties` and `methods`. Classes are especially useful when we want to create multiple objects that behave similarly without repeating the code. The `class` keyword is used to define a class in `JavaScript`. 

With a class, a `constructor()` method is often found. This runs when a new object is created from the class.

```javascript
class ClassName {
    constructor() {
        // This special constructor method runs when we create a new object
    }
}
```

We add `properties` inside of the `constructor()` method. The `this` keyword shows that the property belongs to the object.

```javascript
class ClassName {
    constructor() {
        // Create the properties when an object is created
        this.property = property;
    }
}
```

Functions can be added to a class. A function is known as a `method`.

```javascript
class ClassName {
    constructor() {
        // Create the properties when an object is created
        this.property = property;
    }

    // Methods
    method() {
        // Code to be executed whem the method is called
    }
}
```

Once a class has been defined, an `object` can be created. This is an `instance` of the class. An instance is defined using the `new` keyword.

```javascript
const instance = new ClassName();
```

Once an instance has been created a `method` can then be called.

```javascript
instance.method();
```

A class can be exported using the `export` keyword:


```javascript
export class ClassName {
    constructor() {
        // Create the properties when an object is created
        this.property = property;
    }
}
```

To build a JavaScript library, similar to `jQuery`, a `class` could be used.

```javascript
export default class Library {
    constructor(selector) {
        this.elements = document.querySelectorAll(selector);
    }
}
```

### Static
The `static` keyword is used for `properties` and `methods` that belong to the class itself and cannot be accessed by an instance.

```javascript
class Calculator {
    // This method belongs to the class itself
    static add(a, b) {
        return a + b;
    }

    // This method belongs to the class itself
    static subtract(a, b) {
        return a - b;
    }
}

// Access the method
Calculator.add(2, 3);
```