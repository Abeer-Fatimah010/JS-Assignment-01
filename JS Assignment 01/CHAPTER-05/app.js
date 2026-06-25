//-------CHAPTER 05-------

//-------QUESTION NO 01------

var num1 = 3;
var num2 = 5;
var sum = num1 + num2;

alert("Sum of " + num1 + " and " + num2 + " is " + sum);

//-------QUESTION NO 02------

var num1 = 3;
var num2 = 5;

var subtraction = num1 - num2;
console.log("Subtraction of 3 and 5 is " + subtraction);

var multiplication = num1 * num2;
console.log("Multiplication of 3 and 5 is " + multiplication);

var division = num1 / num2;
console.log("Division of 3 and 5 is " + division);

var modulus = num1 % num2;
console.log("Modulus of 3 and 5 is " + modulus);

//-------QUESTION NO 03------

//a
var num;

//b
console.log("Value after variable declaration is: " + num);

//c
num = 5;

//d
console.log("Initial value: " + num);

//e
num++;

//f
console.log("Value after increment is: " + num);

//g
num = num + 7;

//h
console.log("Value after addition is: " + num);

//i
num--;

//j
console.log("Value after decrement is: " + num);

//k
var remainder = num % 3;

//l
console.log("The remainder is : " + remainder);


//-------QUESTION NO 04------

var ticket = 600;

var total = ticket * 5;

console.log("Total cost to buy 5 tickets to a movie is " + total + " PKR");

//-------QUESTION NO 05------

var table = 4;

console.log(table + " x 1 = " + (table * 1));

console.log(table + " x 2 = " + (table * 2));

console.log(table + " x 3 = " + (table * 3));

console.log(table + " x 4 = " + (table * 4));

console.log(table + " x 5 = " + (table * 5));

console.log(table + " x 6 = " + (table * 6));

console.log(table + " x 7 = " + (table * 7));

console.log(table + " x 8 = " + (table * 8));

console.log(table + " x 9 = " + (table * 9));

console.log(table + " x 10 = " + (table * 10));

//-------QUESTION NO 06------

var celsius = 25;

var fahrenheit = (celsius * 9 / 5) + 32;


console.log(celsius + "°C is " + fahrenheit + "°F");


var f = 70;

var c = (f - 32) * 5 / 9;

console.log(f + "°F is " + c + "°C");

//-------QUESTION NO 07------

var item1 = 650;
var item2 = 100;
var quantity1 = 3;
var quantity2 = 7;
var shipping = 100;

var totalCost =
(item1 * quantity1) +
(item2 * quantity2) +
shipping;

console.log("Total cost = " + totalCost);


//-------QUESTION NO 08------

var totalMarks = 980;

var obtained = 804;

var percentage =

(obtained / totalMarks) * 100;

console.log("Percentage = " + percentage + "%");

//-------QUESTION NO 09------

var dollar = 10;
var riyal = 25;

var total = dollar * 104.80 + riyal * 28;

console.log("Total Currency in PKR: " + total);

//-------QUESTION NO 10------

var num = 10;

var result = ((num + 5) * 10) / 2;

console.log("Result is: " + result);

//-------QUESTION NO 11------

var currentYear = 2016;

var birthYear = 1992;

var age = currentYear - birthYear;

console.log("Current Year: " + currentYear);

console.log("Birth Year: " + birthYear);

console.log("Your Age is: " + age);


//-------QUESTION NO 12------

var radius = 20;
var pi = 3.142;

var circumference = 2 * pi * radius;

var area = pi * radius * radius;


console.log("Radius of a circle: " + radius);

console.log("The circumference is: " + circumference);

console.log("The area is: " + area);

//-------QUESTION NO 13------

var snack = "Chocolate Chip";
var currentAge = 15;
var maxAge = 65;
var snacksPerDay = 3;


var totalNeeded = (maxAge - currentAge) * snacksPerDay;

console.log("Favourite Snack: " + snack);

console.log("Current Age: " + currentAge);

console.log("Estimated Maximum Age: " + maxAge);

console.log("Amount of snacks per day: " + snacksPerDay);

console.log("You will need " + totalNeeded + " " + snack + " to last you until the ripe old age of " + maxAge);

//-----------END---------------