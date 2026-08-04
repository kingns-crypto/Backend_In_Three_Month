//functions declaration

function functionName (parameters) {
    // code to be executed
}

// functions without parameters
function greetings() {
    console.log("Hello, World!");
}
greetings();

function add() {
    let t = 5;
    let p = 10;
    return t + p;
}
console.log(add());

// functions with parameters
function greetUser(name) {
    console.log("Hello, " + name + "!");
}
greetUser("Alice");


function greetMe(name, classTimes) {
    console.log(name + ", Welcome to Techcrush! Today is your " + classTimes + " class.");
}
greetMe("Bob", "4th");

function addition(q, z) {
    return q + z;
}
console.log(addition(5, 10));

//we continue
function ageCheck(age) {
    return age >= 18;
    }

    let estherAge = ageCheck(15);
    console.log(estherAge);

    function ageVerify(age){
        if(age <= 18) {
            return "GET OUT YOU ARE UNDERAGE";
    } else {
        return "BUY ONE BOTTLE FOR ME, EGBON AGBA";
    }
}

    let myAge = ageVerify(30);
    console.log(myAge);

    function luckyNumber(number) {
        if (number === 4) {
            return "CONGRATULATIONS!";
        } else {
            return "SORRY, TRY AGAIN!";
        }
    }

    let myLuckyNumber = luckyNumber(4);
    console.log(myLuckyNumber);

    //Global and Local Scope
    //Global Scope
    let score = 75;

    function globalScope(score) {
        if (score >= 50) {
            return "You passed!";
        } else {
            return "You failed!";
        }
    }
    console.log(globalScope(score));

    //Local Scope
    function localScope() {
        let fee = 45;
        if (fee >= 50) {
            return "You passed!";
        } else {
            return "You failed!";
        }
    }
    console.log(localScope());

    //class work
    let studentScore = 85;
    function studentGrade(grade) {
        if (grade >= 70 && grade <= 100) {
            return "A";
        }else if (grade >= 50 && grade <= 69) {
            return "B";
        } else {
            return "F";
        }
    }
    console.log(studentGrade(studentScore));

    //ARROW FUNCTIONS
    const greet = (name) => {
        console.log("Hello, " + name + "!");
    }
    greet("Charlie");