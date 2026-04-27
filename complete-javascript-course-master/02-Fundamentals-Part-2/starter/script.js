// Activating Strict Mode

"use strict";

let hasDrivingLicense = false;
const passTest = true;

if (passTest) hasDrivingLicense = true;
if (hasDrivingLicense) console.log("Able to drive");

// FUNCTIONS
// 1. Function Declaration
function hello() {
  console.log("Hey, How are you?");
}
hello();

function fruitProcessor(apples, oranges) {
  console.log(apples, oranges);
  const juice = `${apples} apples and ${oranges} oranges`;
  return juice;
}

const ans = fruitProcessor(1, 2);
console.log(ans);

// 2. Function Expressions:(expression produces a values) also called Anonymous function(function without a name) so all of this is EXPRESSION and Expression produces a value.
const age = function (birthYear) {
  return 2037 - birthYear;
};
const result = age(2000);
console.log("hehe", result);

// Difference b/w Function Declarations and Function Expressions
// We can call function declaration before they are defined in the code but not in function expression bcz of HOISTING

//Function declaration
const age1 = calAge1(2000);
console.log(age1);

function calAge1(birthYear) {
  return 2037 - birthYear;
}

//Function Expressions: observe the output that will give error in func exression bcz we are calling it before defining the function

// const res = age2(2000);
// console.log(res);

// const age2 = function (birthYear){
//     return 2037-birthYear;
// }

// ARROW FUNCTIONS
const calAge = (birthYr) => 2037 - birthYr;
const answer = calAge(2000);
console.log(answer);

const yearsUntilRetirement = (birthYr, firstName) => {
  const age = 2037 - birthYr;
  const retirement = 59 - age;
  return `${firstName} retires in ${retirement} years`;
};
console.log(yearsUntilRetirement(2000, "Ritika"));

// FUNCTIONS CALLING OTHER FUNCTIONS

function cutFruitPieces(fruitQty) {
  return fruitQty * 4;
}

function grinder(applesQty, orangesQty) {
  const applePieces = cutFruitPieces(applesQty);
  const orangePieces = cutFruitPieces(orangesQty);

  const juice = `Juice contains ${applePieces} of apples and ${orangePieces} of orange`;
  return juice;
}

console.log(grinder(2, 2));

// ARRAYS
const friends = ["Ritika", "Riya", "Rishi"];
console.log(friends);
console.log(friends.length);
friends[2] = "HanumanJi";
console.log(friends);

const years = new Array("HanumanJi", "ShriRamJi");
console.log(years);
console.log(years.length - 1);

const name = "Riya";
const arr = [name, "RG", 2037 - 2000, friends];
console.log(arr);
console.log(arr.length);

// Exercise
const calculateAge = function (birthYear) {
  return 2037 - birthYear;
};
const yrs = [2001, 2002, 2003, 2004, 2005];

const a1 = calculateAge(yrs[0]);
const a2 = calculateAge(yrs[1]);
const a3 = calculateAge(yrs[yrs.length - 1]);
console.log(a1, a2, a3);

const ages = [
  calculateAge(yrs[0]),
  calculateAge(yrs[1]),
  calculateAge(yrs[yrs.length - 1]),
];
console.log(ages);

// Basic Array Methods or Operations
// 1. push: add element at the end of an array
const allGods = ["HanumanJi", "ShivJi", "RadhaKrishanJi", "SitaRamJi"];
console.log(allGods);
// Push returns length of an array
const pushReturnsLentghOfArray = allGods.push("GodIsOne");
console.log(allGods);
console.log(pushReturnsLentghOfArray);

// 2. unshift : add elements at the beginning of an array & also it returns the length of an array
allGods.unshift("JaiBhgwanJi");
console.log(allGods);

// 3. pop: Remove the last element of an array & returns the removed element
allGods.pop();
console.log(allGods);

const poppedElement = allGods.pop();
console.log(poppedElement);
console.log(allGods);

// 4. shift: Removed the first element of the array
allGods.shift();
console.log(allGods);

const popped1stElement = allGods.shift();
console.log(popped1stElement);
console.log(allGods);

// 5. indexOf: returns the index at which this written element is located
console.log(allGods.indexOf("ShivJi"));

// 6. try an element which isn't in the array you will get -1
console.log(allGods.indexOf("bob"));

// 7. includes: return true or false if value is present in the array or not. Also, performs strict equality like 23 can't be '23' if we check.
// It doesm't do Type coercion
allGods.push(23);
console.log(allGods.includes("ShivJi"));
console.log(allGods.includes("bob"));
console.log(allGods.includes(23));
console.log(allGods.includes("23"));

// Objects
const info = {
  fullName: "Ritika Guleria",
  age: "25",
  job: "Software Developer",
  beliver: ["AllGod", "HanumanJi", "ShivJi"],
};

console.log(info);

// access values through keys in 2ways
console.log(info.fullName);
console.log(info["fullName"]);

const nameKey = "Name";
console.log(info["full" + nameKey]);

// prompt
const userInterestedIn = prompt("What do you want to know?"); //job

if (info[userInterestedIn]) {
  console.log(info[userInterestedIn]); //give value of the key job, if unknown key then undefined will be the output
}

// add keys
info.domain = "AI and Mobile App development";
info["experience"] = "4 years";

console.log(info);
console.log(
  `${info.fullName} is ${info.age} years old, working as ${info.job}. She is a believer of God and belives most in ${info.beliver.length} and ${info.beliver[1]} and all Gods`,
);

// OBJECT METHODS
//can pass function as a value bcz its an expression which can produce value.
// this keyword

const manvay = {
  firstName: "Manvay",
  lastName: "Harchand",
  birthYear: 2013,
  hasDriversLicense: false,
  // calcAge: function(birthYear){
  //     return 2037 - birthYear;
  // },
  // calcAge: function (){
  //     console.log(this);
  //     return 2037 - this.birthYear;
  // },
  calcAge: function () {
    this.age = 2037 - this.birthYear;
    return this.age;
  },
  getSummary: function () {
    return `${this.firstName} is a ${this.calcAge()} years old and he has ${this.hasDriversLicense ? "a" : "no"} driver's license`;
  },
};
console.log(manvay.calcAge());
// console.log(manvay['calcAge'](1991));

console.log(manvay.age); //direct access of age property of manvay

console.log(manvay.getSummary());

// LOOPS
//1. for
for (let i = 1; i <= 10; i++) {
  console.log(`${i}`);
}

// 2. LOOPING ARRAYS
const randomThings = ["Riya", 12, 2037 - 2000, ["jai", "peter"], true];
const types = [];

console.log(randomThings[0]);
console.log(randomThings[1]);

for (let i = 0; i < randomThings.length; i++) {
  console.log(randomThings[i], typeof randomThings[i]);
  // types[i] = typeof randomThings[i];
  types.push(typeof randomThings[i]);
}
console.log(types);

const yeears = [2000, 2002, 2005, 2013, 2014];
const currentAges = [];

for (let i = 0; i < yeears.length; i++) {
  currentAges.push(2037 - yeears[i]);
}
console.log(currentAges);

// continue- skips that iteration from the loop where it is used to check if condition true or false
console.log("----continue----only show strings in below example-----");
for (let i = 0; i < randomThings.length; i++) {
  if (typeof randomThings[i] !== "string") continue;
  console.log(randomThings[i], typeof randomThings[i]);
}

// break- exit the whole loop then and there only where it is used
for (let i = 0; i < randomThings.length; i++) {
  if (typeof randomThings[i] === "number") break;
  console.log(randomThings[i], typeof randomThings[i]);
}

// looping backwards, and nested loops

for (let i = randomThings.length - 1; i >= 0; i--) {
  console.log(i, randomThings[i]);
}

for (let i = 1; i < 4; i++) {
  console.log(`------Exercise $(i)--------`);
  for (let j = 1; j < 6; j++) {
    console.log(`Exercise no. ${i} and lifting weight for ${j}`);
  }
}

// while loop

let rep = 1;
while (rep <= 10) {
  console.log(`Hi: ${rep}`);
  rep++;
}

let dice = Math.trunc(Math.random() * 6) + 1;

while (dice !== 6) {
  console.log(`You rolled a ${dice}`);
  dice = Math.trunc(Math.random() * 6) + 1;
  if (dice === 6) console.log("Loop is about to end...");
}

// coding exercise
const mark = {
  fullName: "Mark Miller",
  mass: 78,
  height: 1.69,
  calcBMI: function () {
    this.bmi = this.mass / this.height ** 2;
    return this.bmi;
  },
};

const john = {
  fullName: "John Smith",
  mass: 92,
  height: 1.95,
  calcBMI: function () {
    this.bmi = this.mass / this.height ** 2;
    return this.bmi;
  },
};

mark.calcBMI();
john.calcBMI();
console.log(mark.bmi, john.bmi);

if (mark.bmi > john.bmi) {
  console.log(
    `${mark.fullName}'s BMI (${mark.bmi}) is higher than ${john.fullName}'s ${john.bmi}`,
  );
} else if (john.bmi > mark.bmi) {
  console.log(
    `${john.fullName}'s BMI (${john.bmi}) is higher than ${mark.fullName}'s ${mark.bmi}`,
  );
}

// coding exercise

const calcTip = function (bill) {
  return bill >= 50 && bill <= 300 ? bill * 0.15 : bill * 0.2;
};

const bills = [22, 295, 176, 440, 37, 105, 10, 1100, 86, 52];
const tips = [];
const totals = [];

for (let i = 0; i < bills.length; i++) {
  const tip = calcTip(bills[i]);
  tips.push(tip);
  totals.push(tip + bills[i]);
}

console.log(bills, tips, totals);

const calcAverage = function (arr) {
  let sum = 0;
  for (let i = 0; i < arr.length; i++) {
    sum += arr[i];
  }
  return sum / arr.length;
};

console.log(calcAverage([2, 3, 7]));
console.log(calcAverage(totals));
console.log(calcAverage(tips));
