//if/else
let age = 16;
if (age >= 18) {
    console.log("You can vote.");
} else {
    console.log("You are not old enough to vote.");
}

//else if
let score = 85;
if (score >= 90) {
    console.log("Grade: A");
} else if (score >= 80) {
    console.log("Grade: B");
} else {
    console.log("Grade: C");
}

let gender = "";

if (gender === "female") {
    console.log("You are a female. use the ladies' restroom.");
} else if (gender === "non-binary") {
    console.log("You are non-binary. use the non-binary restroom.");
} else if (gender === "trans") {
    console.log("You are a trans. use the trans restroom.");
} else {
    console.log("You are a male. use the men's restroom.");
}

//switch statement
let day = "Monday";

switch (day) {
    case "Monday":
        console.log("It's Monday.");
        break;
    case "Tuesday":
        console.log("It's Tuesday.");
        break;
    default:
        console.log("It's some other day.");
}

//loop
//for loop
for (let i = 0; i < 10; i++) {
    console.log(i);
}

let arrayOfNames = ["Alice", "Bob", "Charlie", "David", "Eve"];
for (let names = 0; names < arrayOfNames.length; names++) {
    console.log("TECHCRUSH: " + arrayOfNames[names]);
}

for (let d = 0; d <= 36; d++) {
    console.log(d * 2);
}

//class work
for (let g = 0; g <=12; g++) {
    console.log(g * 3);
    console.log(g + 3);
    console.log(g - 3);
    console.log(g / 3);
    console.log(g % 3);
}

//while loop
let count = 0;
while (count < 5) {
    console.log("While loop iteration: " + count++);
}

let loginAttempts = 0;
while (loginAttempts < 3) {
    console.log(`attempt ${loginAttempts}: Please enter your password.`);
    loginAttempts++;
}

//classwork
let scores = [85, 90, 78, 92]; 
//add 20 to each score and print the new scores using a for loop
for (let newScore = 0; newScore < scores.length; newScore++) {
    console.log(scores[newScore] + 20);
    console.log(scores[newScore] * 2);
}