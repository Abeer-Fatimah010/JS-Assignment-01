//-------CHAPTER 06-09-------

//-------QUESTION NO 01------

var a = 10;

console.log("Result:");

console.log("The value of a is: " + a);


console.log("The value of ++a is: " + (++a));

console.log("Now the value of a is: " + a);


console.log("The value of a++ is: " + (a++));

console.log("Now the value of a is: " + a);


console.log("The value of --a is: " + (--a));

console.log("Now the value of a is: " + a);


console.log("The value of a-- is: " + (a--));

console.log("Now the value of a is: " + a);

//-------QUESTION NO 02------

var a = 2;
var b = 1;

var result = --a - --b + ++b + b--;

console.log("a = " + a);
console.log("b = " + b);
console.log("result = " + result);

//-------QUESTION NO 03------

var name = prompt("Enter your name");

console.log("Welcome " + name);

//-------QUESTION NO 04------

//-------QUESTION NO 05------

var num = prompt("Enter a number");

if (num === "") {
    num = 5;
}


console.log(num + " x 1 = " + (num * 1));
console.log(num + " x 2 = " + (num * 2));
console.log(num + " x 3 = " + (num * 3));
console.log(num + " x 4 = " + (num * 4));
console.log(num + " x 5 = " + (num * 5));
console.log(num + " x 6 = " + (num * 6));
console.log(num + " x 7 = " + (num * 7));
console.log(num + " x 8 = " + (num * 8));
console.log(num + " x 9 = " + (num * 9));
console.log(num + " x 10 = " + (num * 10));

//-------QUESTION NO 06------

var sub1 = prompt("Subject 1");
var sub2 = prompt("Subject 2");
var sub3 = prompt("Subject 3");

var total = 100;

var marks1 = Number(prompt("Marks 1"));
var marks2 = Number(prompt("Marks 2"));
var marks3 = Number(prompt("Marks 3"));

var totalMarks = 300;

var obtained =
marks1 +
marks2 +
marks3;
var percentage =
(obtained / totalMarks) * 100;
console.log("Subjects:");
console.log(sub1 + " = " + marks1);
console.log(sub2 + " = " + marks2);
console.log(sub3 + " = " + marks3);

console.log("Total = " + obtained);
console.log("Percentage = " + percentage + "%");

//-----------END---------------