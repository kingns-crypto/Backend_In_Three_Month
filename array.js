//array methods
//index position, length, push, pop, shift, unshift, join, concat, reverse, sort, slice, splice

let students = ["Esther", "John", "Mary", "Peter", "Paul"];
//index position
console.log(students[0]);
console.log(students[4]);
console.log(students.length);

//changing the value of an array
students[2] = "Grace";
console.log(students);

//adding an element to the end of an array
students.push("David");
console.log(students);

//unshifting an element to the beginning of an array
students.unshift("Sarah");
console.log(students);

//removing the last element of an array
students.pop();
console.log(students);

//includes, indexOf, lastIndexOf
console.log(students.includes("John"));
console.log(students.indexOf("Mary"));
console.log(students.lastIndexOf("Esther"));

//join, concat
let joinedStudents = students.join(", ");
console.log(joinedStudents);

let moreStudents = ["James", "Linda"];
let allStudents = students.concat(moreStudents);
console.log(allStudents);

// reverse, sort, slice, splice
students.reverse();
console.log("this is reversed students:", students);
students.sort();
console.log("this is sorted students:", students);

console.log("this is sliced students:", students.slice(1, 4));
console.log("this is spliced students:", students.splice(2, 1));
console.log("this is remaining students:", students);

//higher order array methods
//map, filter, reduce, forEach, find, findIndex, some, every
//map method

let numbers = [1, 2, 3, 4, 5];
const squaredNumbers = numbers.map((num) => num * 2);
console.log(squaredNumbers);

//Example of map method with strings
const marketList = ["Apple", "Banana", "Orange", "Mango", "Grapes"];
const addedPrefix = marketList.map((item) => `I will buy: ${item}`);
console.log(addedPrefix);

//filter method
let digits = [1, 5, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const evenNumbers = digits.filter((num) => num % 2 === 0);
console.log(evenNumbers);

const oddNumbers = digits.filter((num) => num % 2 !== 0);
console.log(oddNumbers);

const complexion = ["dark", "fair", "medium", "dark", "fair"];
const darkComplexion = complexion.filter((item) => item === "dark");
const fairComplexion = complexion.filter((item) => item === "fair");
console.log(darkComplexion);
console.log(fairComplexion);

//find method
const findNumber = digits.find((num) => num === 5);
console.log(findNumber);

//findIndex method
const findIndexNumber = digits.findIndex((num) => num === 25);
console.log(findIndexNumber);

//some method
const hasEvenNumber = digits.some((num) => num % 2 === 0);
console.log(hasEvenNumber);

//every method
const hasAllEvenNumber = digits.every((num) => num % 2 === 0);
console.log(hasAllEvenNumber);

//forEach method
const forEachNumber = digits.forEach((num) => {
  console.log(num);
});

//reduce method
const nums = [700, 300, 500, 1000, 2000];
const sum = nums.reduce(
  (accumulator, currentValue) => accumulator + currentValue,
  0,
);
console.log(sum);

const multiply = nums.reduce(
  (accumulator, currentValue) => accumulator * currentValue,
  1,
);
console.log(multiply);
