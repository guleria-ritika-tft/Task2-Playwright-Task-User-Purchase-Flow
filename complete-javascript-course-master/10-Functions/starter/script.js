'use strict';

//1. Default Parameters

const bookings = [];

const createBooking = function (
  flightNum,
  numPassengers = 1,
  price = 100 * numPassengers,
) {
  // numPassengers = numPassengers || 1;
  // price = price || 199;

  const booking = {
    //object
    flightNum,
    numPassengers,
    price,
  };
  console.log(booking); //passing object
  bookings.push(booking);
};

createBooking('ABC11');
createBooking('ABC11', 2, undefined); //in case of undefined, it will take the default value of it ie 100

//2. How Passing Arguments Works: Value vs. Reference

// Passing by value and Passing by reference
// JS only have Passing by value not by reference, although it seems to, but in passing by reference example, we are just passing a copy of value of reference of the object stored in the heap.
// JavaScript is pass-by-value.

// For primitives, the value is the actual data.
// For objects, the value is the reference (memory address).
// So object references are passed by value, which makes it behave like pass-by-reference.
// Object lives in Heap
// A reference value lives in stack variable
// That reference value is copied when passing to function

// Pass-by-value (what JS does)
// The function receives a copy of the value.
// For objects:
// The value = reference (memory address)
// So the function gets a copy of the reference
// Pass-by-reference (what JS does NOT do)
// The function receives the original variable itself, not a copy.

// function change(obj) {
//   obj.name = "Ritika";
// }

// const person = { name: "Sam" };
// change(person);

// Memory before call:

// STACK                    HEAP
// person ───────────────► { name: "Sam" }

// When calling function:

// A copy of the reference value is created.

// STACK                    HEAP
// person ───┐
//           ├──► { name: "Sam" }
// obj   ────┘

// Now BOTH variables point to same object.

// So when function modifies object → original changes.

// This is why it feels like pass-by-reference.

//3. Pass-by-value with primitives
let developer = 'Ritika';

function change(n) {
  n = 'Sam';
}

change(developer);
console.log(developer); // Ritika

//4. Pass-by-value with objects
function change1(obj) {
  obj.nam = 'Sam';
}

const person = { nam: 'Ritika' };
change1(person);
console.log(person.nam);

//5. Higher Order Functions: HOF are the functions which accepts other function as a paramter or returns a function, OR Both
// Functions Accepting Callback Functions
const ans = function () {
  console.log('Hi');
};

document.body.addEventListener('click', ans); //ans function is passed as argument(known as callback) to higher order function ie addEventListener
//6. Callabcks: Called later when click happens. Because the function is not executed immediately. callbacks are passed in hof which will be called later on the click
// A callback is a function passed into a higher-order function to be executed later when a specific event or condition occurs.

//7. Functions Returning Functions
const greet = function (greetings) {
  return function (name) {
    console.log(`${greetings}: ${name}`);
  };
};

const store = greet('hey'); //stores the inner function it returns
store('Ritika');

// new way to call it
greet('Hello')('Riti');

// short way- 1 arrow function returning another arrow function
const greet1 = greetings => name => console.log(`${greetings}: ${name}`);
greet1('Hello')('Short way');

//8. The CALL and APPLY methods : allow us to manually set this keyword for any function call. used to set this manually, we tell JS explicitly what this keyword will be look like.

const lufthansa = {
  airline: 'Lufthansa',
  iataCode: 'LH',
  bookings: [],
  // book: function(){}
  book(flightNum, name) {
    console.log(
      `${name} booked a seat on ${this.airline}, iatacode: ${this.iataCode}${flightNum}`,
    );

    this.bookings.push({ flight: `${this.iataCode}${flightNum}`, name });
  },
};

lufthansa.book(12345, 'Ritika');
lufthansa.book(678910, 'Riya');
console.log(lufthansa);

const eurowings = {
  airline: 'Eurowings',
  iataCode: 'EU',
  bookings: [],
  // book method- will resue the one written in lufthansa obj
};

// storing the resuable book method into varible , its possible bcz of js first class functoins
const book = lufthansa.book;
// book(123,'vani') //undefined bcz it is just a normal function call and this gives undefined in this

// use CALL we tell JS explicitly what this keyword will be look like.
book.call(eurowings, 12, 'Amrit'); //this points to eurowings object now explicitly so it will work.
console.log(eurowings);

book.call(lufthansa, 13, 'Amritvani'); // this points to lufthansa
console.log(lufthansa);

const swiss = {
  airline: 'Swiss Air Lines',
  iataCode: 'SW',
  bookings: [],
};
book.call(swiss, 14, 'Sweetie');
console.log(swiss);

// APPLY does the same things as CALL method, DIFFERENCE: Doesn't receive a list of arguments after this, instead, it takes array of arguments.
const flightArr = [890, 'GORGIA'];
book.apply(swiss, flightArr);
console.log(swiss);

// APPLY METHOD IS NOT IN JS ANYMORE, Instead we use this below or WE use BETTER ONE IE BIND
book.call(swiss, ...flightArr);
console.log(swiss);

// 9. BIND METHOD: Also allow us to manually set this keyword for any function call. Do the same thing as above but more preferaable bcz of its more use cases
// DIFFERENCE: BIND doesn't immediatly call the function. Instead it returns a new function where this keyword is bound.
// call() → calls function immediately
// apply() → calls function immediately
// bind() → does NOT call the function, it returns a new function with this permanently bound

const bookEW = book.bind(eurowings); //This will not call book function immediately. Instead, it will return a new function where this always sets to eurowings.
bookEW(11, 'Palindrome'); // bookEW has this eurowings alreayd, so now it looks like simple function call w parameters passed in it.
console.log(eurowings);

const bookLH = book.bind(lufthansa);
bookLH(22, 'Namste');
console.log(lufthansa);

const bookSW = book.bind(swiss);
bookSW(33, 'swissy');
console.log(swiss);

// we can pass multiple arguments after this too, they will be considered as arguments, rest will be sepcify in 2nd call
const bookEW1 = book.bind(eurowings, 44);
bookEW1('Not Palindrome');
console.log(eurowings);

// BIND WITH EVENT LISTENERS
lufthansa.planes = 100; //new property
lufthansa.buyPlane = function () {
  //new function
  console.log(this);
  this.planes++;
  console.log(this.planes);
};
// lufthansa.buyPlane();
document
  .querySelector('.buy')
  .addEventListener('click', lufthansa.buyPlane.bind(lufthansa)); //bind this = lufthansa, otherwise pointin g to .buy element

// Partial application
const addTax = (rate, value) => value + value * rate;
console.log(addTax(0.1, 200));

const addVAT = addTax.bind(null, 0.23); //this = null, rate argument = 0.23
console.log(addVAT(100)); //value = 100

// 10. Immediately Invoked Function Expressions (IIFE)
// we sometimes need a function in JS that is only called once immediately and never again. So, a function that disappears right after its called once.
// An IIFE (Immediately Invoked Function Expression) is a function that:

// is executed immediately after it is created
// creates its own private scope
// helps avoid global scope pollution

// wrap func in () make it expression then call at the end
(function () {
  console.log('This will only run once');
})();

(() => console.log('This will ALSO never run again!'))();

// func create scope and variable of 1 scope not accesible outside or in another func, so its used for security

// variable declared with let and const create scope in block

{
  const isPrivate1 = 12; //not accesbile outside this scope
  var notPrivate = 11; //accssible outside
}

// console.log(isPrivate1);
// console.log(notPrivate);

console.log('-----------------Closure----------------------------');

// A clouser gives a func access to all the variables of its parents func, even after parent func has returned. The func keeps reference to its outer scope (where variabke was created) , which preserves the scope chain throughout time
// CLosure: Closure makes a function remember all the variables that exists on the function birth place, doesn't matter the function which contains that variable has been popped out of the execution cintext. But avraible still stroes in the memory
// we do not create create closure manually we just need to understand in the code that where can it exist
// A clousre is the closed over env of the execution context in which the func was createRef, even after that execution context pops out of the stack
const secureBooking = function () {
  let passengerCount = 0;

  return function () {
    passengerCount++;
    console.log(`${passengerCount} passengers`);
  };
};

const booker = secureBooking();
booker();
booker();
booker();
