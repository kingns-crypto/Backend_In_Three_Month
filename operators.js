// Arithmetic Operators
let x = 50;
let y = 5;

console.log(x + y);
console.log(x - y);
console.log(x * y);
console.log(x / y);
console.log(x % y);

//comparison operators
let a = 10;
let b = 20;

console.log(a == b);
console.log(a != b);
console.log(a > b);
console.log(a < b);
console.log(a >= b);
console.log(a <= b);

//logical operators
let isAdult = true;
let hasID = false;
let p = isAdult;
let q = hasID;

console.log(p && q);
console.log(p || q);
console.log(!p);

//assignment operators
let c = 20;
console.log(c += 5);
console.log(c -= 10);
console.log(c *= 2);
console.log(c /= 2);
console.log(c %= 2);

//ternary operator
let age = 18;
let canVote = (age >= 18) ? "Yes" : "No";
console.log(canVote);

//typeof operator
let value = 10;
console.log(typeof value);

//void operator
let result = void 0;
console.log(result);

//delete operator
let obj = { name: "John", age: 30 };
delete obj.age;
console.log(obj);

//in operator
let person = { name: "John", age: 30 };
console.log("name" in person);
console.log("gender" in person);

//instanceof operator
let date = new Date();
console.log(date instanceof Date);
console.log(date instanceof Object);

//new operator
function Person(name, age) {
    this.name = name;
    this.age = age;
}
let john = new Person("John", 30);
console.log(john);

//this operator
let obj2 = {
    name: "John",
    age: 30
};
console.log(obj2);