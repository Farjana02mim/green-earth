
1) What is the difference between var, let, and const?
Answer: var is function scoped but let and const are block scoped.
var can be re-declared and re-assigned, let can be re-assigned but not re-declared and const cannot be re-declared or re-assigned.
var is hoisted and initialized with undefined, let and const are hoisted but not initialized.

2) What is the difference between map(), forEach(), and filter()? 
Answer: map() returns a new array after transforming elements.
forEach() does not return anything, just executes a function on each element.
filter() returns a new array containing elements that pass a condition.

3) What are arrow functions in ES6?
Answer: Arrow functions use shorter syntax: (a, b) => a+b.
They do not have their own this, arguments, or super.

// Normal function
function add(a, b) { 
        return a+b; 
}

// Arrow function
const add = (a, b) => a + b;

4) How does destructuring assignment work in ES6?
Answer: Allows unpacking values from arrays or objects into variables.

// Array destructuring
const [a, b] = [10, 20]; // a=10, b=20

// Object destructuring
const {name, age} = {name: "Mim", age: 22}; // name="Mim", age=22

5) Explain template literals in ES6. How are they different from string concatenation?
Answer: Template literals are strings enclosed by backticks ` instead of single ' ' or double " " quotes.
They allow embedding expressions directly inside the string using ${expression} and they support multi-line strings without needing \n or string concatenation.

const name = "Mim";
const age = 22;

// Template literal
const info = `My name is ${name} and I am ${age} years old.`;

// vs normal concatenation
const info2 = "My name is " + name + " and I am " + age + " years old.";