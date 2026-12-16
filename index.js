// String number boolean

let name1 = "John Doe";
let age = 30;
let isStudent = true;
let surname = "jane doe";
const pi = 3.14;        // PI = 3.14159; // This will cause an error because PI is a constant

let a = "1";
let b = "1";
let c = a+b;
console.log("Name:", name1);
console.log("Age:", age);
console.log("Surname:", surname);
console.log("name1 + surname:", name1 + surname);
console.log(c);

let num1 = 100
let num2 = 20
let sum = num1 + num2
console.log(sum)

//if - else condition
if (num1 < num2) {
    console.log("num1 is less than num2");
}else if (num1 > num2) {
    console.log("num1 is greater than num2");
}

//if else if condition
if (num1 < num2) {
    console.log("num1 is less than num2");
}else if (num1 > num2) {
    console.log("num1 is greater than num2");
}else {
    console.log("num1 is equal to num2");
}

let score = 85;
if (score >= 90) {
    console.log("Grade: A");
}else if (score >= 80) {
    console.log("Grade: B");
}else if (score >= 70) {
    console.log("Grade: C");
}else if (score >= 60) {
    console.log("Grade: D");
}else {
    console.log("Grade: F");
}