'use strict';

// Hoisting

// 1. Hoisitng w variables

// console.log(name); //undefined output
// console.log(job); //Reference error:  Cannot access 'job' before initialization
// console.log(year); //Reference error:  Cannot access 'job' before initialization

// var name = 'Ritika';
// let job = 'Engineer';
// const year = 2000;

// Hoisitng with functions

console.log(addNum(2, 3)); //result : 5
// below 2 will give TDZ error bcz we save it in const, same for let, but var give undefined but in addArrow it give undefine console.log(addArrow) when called this otherwose message of error will be different;
// console.log(addExpression(2, 3));
// console.log(addArrow(2, 3));

// a. function declaration
function addNum(a, b) {
  return a + b;
}

// b. function expression
const addExpression = function (a, b) {
  return a + b;
};

// c. Arrow function
const addArrow = (a, b) => a + b;
// var addArrow = (a, b) => a + b;

// EXAMPLE : UNDEFINED IS FALSY VALUE IE 0
console.log(undefined);
if (!numProducts) {
  deleteShoppingCart();
}

var numProducts = 10;
function deleteShoppingCart() {
  console.log('All products deleted');
}

// window: It is an global object in JS in browser, variables creates w var can be accessible in window object, but not const , let
// write window in console and then find var variable there

var x = 1;
const y = 2;
let z = 3;

console.log(x === window.x); //true
console.log(y === window.x); //false
console.log(z === window.x); //false
