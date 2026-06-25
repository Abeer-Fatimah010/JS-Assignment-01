//-------CHAPTER 09-11-------

//-------QUESTION NO 01------

var city = prompt("Enter city");

if (city === "Karachi") {
console.log("Welcome to city of lights");
}
//-------QUESTION NO 02------

var gender = prompt("Enter gender");

if (gender === "male") {
console.log("Good Morning Sir");
}

if (gender === "female") {
console.log("Good Morning Ma'am");
}
//-------QUESTION NO 03------

var signal = prompt("Enter signal color");

if (signal === "red") {
console.log("Must Stop");
}

if (signal === "yellow") {
console.log("Ready to move");
}

if (signal === "green") {
console.log("Move now");
}

//-------QUESTION NO 04------

var fuel = Number(prompt("Fuel"));

if (fuel < 0.25) {
console.log("Please refill the fuel in your car");
}

//-------QUESTION NO 05------

var a = 4;

if (++a === 5) {
console.log("given condition for variable a is true");
}

var b = 82;

if (b++ === 83) {
console.log("given condition for variable b is true");
}

//-------QUESTION NO 06------

var total = Number(prompt("Total marks"));

var sub1 = Number(prompt("Subject 1"));
var sub2 = Number(prompt("Subject 2"));
var sub3 = Number(prompt("Subject 3"));

var obtained = sub1 + sub2 + sub3;

var percentage =
(obtained / total) * 100;

console.log("Percentage = " + percentage);

if (percentage >= 80) {
console.log("Grade A+");
}

if (percentage >= 70 && percentage < 80) {
console.log("Grade A");
}

if (percentage < 70) {
console.log("Grade B");
}

//-------QUESTION NO 07------

var secret = 7;

var guess =
Number(prompt("Guess number"));

if (guess === secret) {
console.log("Bingo Correct Answer");
}

if (guess + 1 === secret) {
console.log("Close enough");
}

//-------QUESTION NO 08------

var num =
Number(prompt("Enter number"));

if (num % 3 === 0) {
console.log("Number divisible by 3");
}

//-------QUESTION NO 09------

var number =
Number(prompt("Enter number"));

if (number % 2 === 0) {
console.log("Even");
}

if (number % 2 !== 0) {
console.log("Odd");
}

//-------QUESTION NO 10------

var temp =
Number(prompt("Temperature"));

if (temp > 40) {
console.log("It is too hot outside");
}

else if (temp > 30) {
console.log("Weather today is Normal");
}

else if (temp > 20) {
console.log("Today's Weather is cool");
}

else {
console.log("OMG Today weather is so Cool");
}

//-------QUESTION NO 11------

var first =
Number(prompt("First"));

var second =
Number(prompt("Second"));

var op =
prompt("Operation");

if (op === "+") {
console.log(first + second);
}

if (op === "-") {
console.log(first - second);
}

if (op === "*") {
console.log(first * second);
}

if (op === "/") {
console.log(first / second);
}

if (op === "%") {
console.log(first % second);
}

//-----------END---------------