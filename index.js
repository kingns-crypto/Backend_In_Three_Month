console.log("HELLO WORLD");

var name = "John";
let age = 30;
const city = "New York";

var ourName = "COHORT-8";
let ourAge = 5;

console.log(age, ourAge);
//console.log(ourAge);

var y = 20;
y=30
var y = "Esther"
console.log(y)

let x = 10;
x=11
console.log(x)

const z = 5;
console.log(z)

// data types
/**
 * types of data in javascript
 * primitive data types: the data that is stored directly in the variable. basic data types that are not objects and have no methods
 * non-primitive data types: the data that is stored as a reference to the variable. derived from primitive data types and can have methods and properties
 * 
 * primitive data types
 * string, number, boolean, undefined, null
 * non-primitive data types
 * object, array, function
 */
let str = "Hello, World!";
let num = 42;
let bool = true;
let undef;
let nul = null;
let obj = { name: "John", age: 30 };
let arr = [1, 2, 3, 4, 5];

console.log(str, num, bool, undef, nul, obj, arr);

/**
 * strings are sequences of characters used to represent text.
 * they are enclosed in single quotes, double quotes, or backticks.
 */
//example of string
let singleQuoteString = 'This is a string in single quotes.';
let doubleQuoteString = "This is a string in double quotes.";
let backtickString = `This is a string in backticks.`;

console.log(singleQuoteString, doubleQuoteString, backtickString);

// numbers are used to represent numeric values. they can be integers or floating-point numbers.
let integer = 42;
let float = 3.14;
let addition = integer + float;
let subtraction = integer - float;
let multiplication = integer * float;
let division = integer / float;

console.log(integer, float, addition, subtraction, multiplication, division);

//boolean is a data type that can have one of two values: true or false. it is often used in conditional statements and logical operations.
let isTrue = true;
let isFalse = false;

console.log(isTrue, isFalse);

//undefined is a data type that represents the absence of a value. it is the default value of uninitialized variables.
let undefinedVariable;
console.log(undefinedVariable);

//null is a data type that represents the intentional absence of any object value. it is often used to indicate that a variable should not point to any object.
let nullVariable = null;
console.log(nullVariable);

//example of array
let fruits = ["apple", "banana", "cherry", 1, 2, 3, true, false, null, undefined];
console.log(fruits);

//object is a data type that allows you to store collections of data in key-value pairs. it can contain properties and methods.
let person = {
    name: "John",
    age: 30,
    city: "New York"
};
console.log(person.name, person.age, person.city);

//function is a data type that allows you to define reusable blocks of code. it can take parameters and return values.
function greet(name) {
    return `Hello, ${name}!`;
}
console.log(greet("Alice"));