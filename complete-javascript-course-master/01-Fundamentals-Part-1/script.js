let js = "amazing";
if (js == "amazing") alert("Javascript is fun");
console.log(40 + 8 + 23 - 10);

let javascriptIsFun = true;
console.log(javascriptIsFun);

// typeof : shows the type of the value not the variable
console.log(typeof true); //boolean
console.log(typeof javascriptIsFun);
console.log(typeof 23);
console.log(typeof "ritika");

// dynamic typing: means we can simply change the type of the value holding by a variable at any point
javascriptIsFun = "NOOOOOO"; //string now
console.log(typeof javascriptIsFun);

// undefined
let year;
console.log(year);
console.log(typeof year);

year = 2026;
console.log(typeof year);

// null , value is null, also type of value is null
console.log(typeof null); //object: error in js which never got corrected due to legacy reasons

// let, const, var
let age = 25;
age = 26;
console.log(age);

const birthYear = 2000;
console.log(birthYear);
// birthYear=2001; // Uncaught TypeError: Assignment to constant variable.

// OPERATORS
// Math operators
// -
const now = 2037;
const ageJohn = now - 1991;
const ageSara = now - 2018;
console.log(ageSara, ageJohn);
console.log(ageJohn * 2, ageJohn / 10, 2 ** 3);

// +
const firstName = "Hanuman";
const lastName = "Ji";
console.log(firstName + " " + lastName);

// typeOf operator- gives the type of the value: completed above

// Assignment operator =, +=, *=, x++, x--
let x = 10 + 5;
console.log(x); //15
x += 10; //x=x+10
console.log(x); //25
x *= 4; //x=x*4=100
console.log(x); //100
x++; // x=x+1
console.log(x); //101
x--; // x=x-1
console.log(x);
x--;
console.log(x);

// Comparison operators // > , < ,>= ,<=

//OPERATOR PRECEDENCE: - (minus) maths operator then = from right to left, first b will get assigned w value then a will
let a, b;
a = b = 25 - 10 - 5;
console.log(a, b);

// Practice
let massMark = 78;
let heightMark = 1.69;
let massJohn = 92;
let heightJohn = 1.95;

let BMIMark = massMark / (heightMark * heightMark);
let BMIJohn = massJohn / (heightJohn * heightMark);
let markHigherBMI = BMIMark > BMIJohn;

console.log(BMIMark, BMIJohn, markHigherBMI);

// STRINGS
const name = "Ritika";
const job = "teacher";
const bornYear = 1991;
const currentYear = 2037;

const ans =
  "I'm " + name + ", a " + (currentYear - bornYear) + " years old " + job + "!";
console.log(ans);

// TEMPLATE LITERAL: write a string in a more normal way, resembles the string w the vairables we use there
const newAns = `I'm ${name} a ${currentYear - bornYear} years old ${job}!`;
console.log(newAns);

console.log("Just a regular string...");

console.log(`String with \n\multi \n\line string`);
console.log(`String
with multi
line`);

// IF ELSE
const dob = 2012;
let century;

if (dob <= 2000) {
  century = 20;
} else {
  century = 21;
}

console.log(century);

// Type Conversion : when we manually convert one type to the another.
// Type Coercion : when js automatically converts types behind the scenes for us

// Type conversion
// 1. Converting string to number
const inputYear = "1991";
console.log(Number(inputYear));
console.log(Number(inputYear), inputYear);
console.log(inputYear + 18);
console.log(Number(inputYear) + 18);

// Nan : not a number
console.log(Number("Ritika")); // this String can't be converted to a number
console.log(typeof NaN);

console.log(String(23), 23);

// Type Coercion:
console.log("I'm" + 25 + "years old");
// number will be converted to string utomatically due to type coercion, + operator will convert number to string, it happends when operator are handling two values of different types
console.log("I'm" + "25" + "years old");
// Both above examples are same

// - operator did the opposite : string will be converted to numbers
console.log("23" - "10" - 3);
// + will do oppostie: number converts to string
console.log("23" + "10" + 3);

console.log("23" * "2"); // * operator automatically converts strings to numbers, same for /
console.log("23" / "2");

let n = "1" + 1; //'11'
n = n - 1; //'11'-1 = 11-1 = 10
console.log(n);

console.log(2 + 3 + 4 + "5"); //'95' bcz + converts number to string
console.log("10" - "4" - "3" - 2 + "5"); // - converts string to number 3-2+'5' = 1+'5' = '15'

// TRUTHY AND FALSY VALUE
// Falsy values are not exaclty false, but becomes false when we try to convert them to Boolean
// 5 falsy values: 0, '', undefined, null, NaN, conversion to boolean is always implicit not explicit that means always does type coercion behind the scenes. js do that in logical operators or logical context like if - else statement
// Everything else is called truthy values.

console.log(Boolean(0));
console.log(Boolean(undefined));
console.log(Boolean(""));
console.log(Boolean("riya"));
console.log(Boolean({}));

const money = 0;
if (money) {
  //js tries coerce any value to boolean here, if automatically checks and make bool value so Boolean(0): false
  console.log("Don't spend it all");
} else {
  console.log("You will get a job");
}
// else will get executed

let height; //height is undefined
if (height) {
  console.log("YAYAA");
} else {
  console.log("else executed");
}

// EQUALITY OPERATOR
// ===, strict equality operator , will return true or false value only, it doesn't do TYPE COERCION '18' === 18 false
// ==, loose equality operator, do Type coercion, '18' == 18 true, '18' becomes 18 first then compare that 18==18 type cersion
// use strict equality operator to avoid bugs

const umr = 18;
if (umr === 18) console.log("strict equality operator");
if (umr == 18) console.log("loose equality operator"); // "18" == 18, "18" the string will be converted to 18 the number in it.

const fav = prompt("What is your favourite number?"); //23
// const fav = Number(prompt("What is your favourite number?"));

console.log(fav);
console.log(typeof fav); //string means 23 is '23'

if (fav == 23) {
  // '23' == 23 in ==, yes , type coersion happened
  console.log("Type coersion happened using ==");
} else if (fav === 22) {
  // no type coercion bcz of ===  ,  22===22 ,not '22'===22
  console.log("No type coersion happened");
} else {
  console.log("else");
}

// != loose, !== strict
if (fav !== 23) console.log("not equal");

// BOOLEAN OPERATORS, AND(&&), OR(||), NOT! (it inverts)
// ! opertor has precedence over  OR, AND

// LOGICAL OPERATORS

const hasDriverLicense = true;
const hasGoodVision = false;

console.log(hasDriverLicense && hasGoodVision);
console.log(hasDriverLicense || hasGoodVision);
console.log(!hasDriverLicense);

if (hasDriverLicense && hasGoodVision) {
  console.log("Sara is able to drive");
} else {
  console.log("Risky");
}

// SWITCH STATEMENT
const day = "Monday";

switch (day) {
  case "Monday": //day === 'Monday' ,uses strict operator ===
    console.log("Monday");
    break;
  case "Tuesday":
    console.log("Tuesday");
    break;
  case "Wednesday":
    console.log("Wednesday");
    break;
  case "Thursday":
    console.log("Thursday");
    break;
  case "Friday":
    console.log("Friday");
    break;
  case "Saturday":
    console.log("Saturday");
    break;
  case "Sunday":
    console.log("Sunday");
    break;
  default:
    console.log("invalid");
    break;
}

// Expressions and Statements
// Expressions produces value, 3+4, true && false && !false
// Statements doesn't produce values like if

// CONDITIONAL TERNARY OPERATOR: can write all in 1 line
const number = 18;
number >= 18 ? console.log("wow") : console.log("noo");
