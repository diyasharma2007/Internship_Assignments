// Q1. Difference between var, let and const

function variablesDemo() {
    var name = "Diya";
    let age = 19;
    const college = "ABC College";

    console.log("Name:", name);
    console.log("Age:", age);
    console.log("College:", college);
}

variablesDemo();


// Q2. Create an array of fruits and return the second fruit

let fruits = ["Apple", "Mango", "Banana", "Orange", "Grapes"];

function getSecondFruit() {
    return fruits[1];
}

console.log("Q2 - Second Fruit:", getSecondFruit());


// Q3. Use push() and pop() on an array

function modifyArray(arr) {
    arr.push("New Element");
    arr.pop();

    return arr;
}

console.log("Q3 - Modified Array:", modifyArray([10, 20, 30]));


// Q4. Use map() to square each number

let numbers1 = [2, 3, 4, 5];

function squareNumbers(arr) {
    return arr.map(num => num * num);
}

console.log("Q4 - Squared Numbers:", squareNumbers(numbers1));


// Q5. Use filter() to get odd numbers

let numbers2 = [1, 2, 3, 4, 5, 6, 7, 8, 9];

function getOddNumbers(arr) {
    return arr.filter(num => num % 2 !== 0);
}

console.log("Q5 - Odd Numbers:", getOddNumbers(numbers2));


// Q6. Create a person object and display a greeting

let person = {
    name: "Diya",
    age: 19,
    occupation: "Student"
};

function greetPerson() {
    console.log("Hello! My name is " + person.name);
    console.log("I am " + person.age + " years old and I am a " + person.occupation);
}

console.log("Q6 - Person Greeting:");
greetPerson();


// Q7. Calculate the area of a rectangle

function rectangleArea(rectangle) {
    return rectangle.width * rectangle.height;
}

let rectangle = {
    width: 10,
    height: 5
};

console.log("Q7 - Rectangle Area:", rectangleArea(rectangle));


// Q8. Return the keys of an object using Object.keys()

let student = {
    name: "Diya",
    age: 19,
    course: "CSE",
    college: "ABC College"
};

function getObjectKeys(obj) {
    return Object.keys(obj);
}

console.log("Q8 - Object Keys:", getObjectKeys(student));


// Q9. Merge two objects using Object.assign()

function mergeObjects(obj1, obj2) {
    return Object.assign({}, obj1, obj2);
}

let object1 = {
    name: "Diya",
    age: 19
};

let object2 = {
    course: "CSE",
    college: "ABC College"
};

console.log("Q9 - Merged Object:", mergeObjects(object1, object2));


// Q10. Calculate the sum using reduce()

let numbers3 = [10, 20, 30, 40];

function calculateSum(arr) {
    return arr.reduce((total, num) => total + num, 0);
}

console.log("Q10 - Sum:", calculateSum(numbers3));