
//Problem 1:
let input = prompt("Enter a character:");
let code = input.charCodeAt(0);

if (code >= 48 && code <= 57) {
    alert("It is a number");
} else if (code >= 65 && code <= 90) {
    alert("It is an UPPERCASE letter");
} else if (code >= 97 && code <= 122) {
    alert("It is a lowercase letter");
} else {
    alert("Unknown character");
}
//Problem 2:

let num1 = +prompt("Enter first number:");
let num2 = +prompt("Enter second number:");

if (num1 > num2) {
    alert(num1 + " is larger");
} else if (num2 > num1) {
    alert(num2 + " is larger");
} else {
    alert("Both numbers are equal");
}
//Problem 3:
 let num = +prompt("Enter a number:");

if (num > 0) {
    alert("Positive number");
} else if (num < 0) {
    alert("Negative number");
} else {
    alert("Zero");
}
//Problem 4:
let char = prompt("Enter a single character:");

if (char === "a" || char === "e" || char === "i" || char === "o" || char === "u" ||
    char === "A" || char === "E" || char === "I" || char === "O" || char === "U") {
    alert(true);
} else {
    alert(false);
}
//Problem 5:
let correctPassword = "12345";
let
if (!userPassword) {
    alert("Please enter your password");
} else if (userPassword === correctPassword) {
    alert("Correct! The password you entered matches the original password");
} else {
    alert("Incorrect password");
}
//Problem 6:
let greeting;
let hour = 13;

if (hour < 18) {
    greeting = "Good day";
} else {
    greeting = "Good evening";
}

alert(greeting);
//Problem 7:
let time = +prompt("Enter time in 24-hour format (e.g. 1900):");

if (time >= 0 && time < 1200) {
    alert("Good morning");
} else if (time >= 1200 && time < 1700) {
    alert("Good afternoon");
} else if (time >= 1700 && time < 2100) {
    alert("Good evening");
} else if (time >= 2100 && time <= 2359) {
    alert("Good night");
} else {
    alert("Invalid time");
}