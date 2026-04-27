// Creating and Integrating Custom Modules in Node.js Projects
// CUSTOM MODULES -> 1. NAMED MODULES , 2. DEFAULT MODULES

// 1. NAMED MODULES
// const value = require("./math"); // ./current directory , ../1 directory up
// console.log(value);
// console.log(value.add(2, 3));

// if we dont want to use value, then destructure it
// const { add, sub, mul, div } = require("./math"); //../lib/test
// console.log(add(2, 3));

//  2. DEFAULT MODULES: need to use module of wrapper
// There can only be 1 default export in 1 module, default exports dont have any name
const value = require("./math");
value();
