const obj = {
  name: "John",
  age: 30,
  gender: "male",
  complexion: "dark",
  department: "IT",
  isEnrolled: true,
};

let phone = {
  brand: "Apple",
  model: "iPhone 12 Pro",
  color: "Space Gray",
  price: 999,
};

phone.color = "Gold";
console.log(phone);

let student = {
  name: "Legend",
  age: 30,
  regNo: "C8/546",
  course: "BSC Computer Science",
  year: 2002,
  friends: ["Jane", "Bob", "Alice"],
};

student.gender = "male";
console.log(student);
student.course = "Node.js";
console.log(student);
student.friends[3] = "Godwin";
console.log(student);
student.goal = "To become a software developer";
console.log(student);
delete student.age;
console.log(student);

let employee = {
  name: "John Adamu",
  role: "Frontend Developer",
  salary: 450000,
  city: "Lagos",
};

const { name, role, salary, city } = employee;
console.log(name);
console.log(role);
console.log(salary);
console.log(city);

let DNA = {
  gender: "XY",
  compexion: "Dark",
};

let offspring = {
  name: "John",
  age: 30,
  ...DNA,
};
console.log(offspring);

let parents = {
  ...offspring,
  mother: "Jane",
  father: "Bob",
};
console.log(parents);

console.log(Object.keys(offspring));
console.log(Object.values(offspring));
console.log(Object.entries(offspring));

//spread operator: Expand, copy, or unpack
let arr = [1, 2, 3];
let arr2 = [...arr, 4, 5];
console.log(arr2);

let profile = { name: "Sarata", age: 22 };

//copy and add new properties
let updatedProfile = {
  ...profile,
  city: "Lagos",
};
console.log(updatedProfile);

//Rest operator: Collect, group, or pack the remaining elements
let arr1 = [1, 2, 3, 4, 5];
let [a, b, ...rest] = arr1;
console.log(a);
console.log(b);
console.log(rest);

const { hisSalary, ...account } = {
  hisName: "Emeka",
  hisAge: 25,
  hisSalary: 50000,
  hisCity: "Lagos",
};

console.log(hisSalary);
console.log(account);

//Iterating over objects
for (let key in obj) {
  console.log(`${key}: ${obj[key]}`);
}

let students = {
  name: "Royhihan",
  age: 30,
  regNo: "C8/546",
  course: "BSC Computer Science",
  year: 2002,
  friends: ["Jane", "Bob", "Alice"],
};
//1. for...in: loops through each key in the object
for (let key in students) {
  console.log(`${key}: ${students[key]}`);
}
//2. object.keys(): returns an array of keys in the object
console.log(Object.keys(students));
//3. Object.values(): returns an array of values in the object
console.log(Object.values(students));
//4. Object.entries(): returns an array of key-value pairs in the object
console.log(Object.entries(students));
