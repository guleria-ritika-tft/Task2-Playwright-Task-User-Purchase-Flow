'use strict';

console.log(this); //refer to Window object of Global scope

// // normal functions this=undefined
const calAge = function (birthYear) {
  console.log(2000 - birthYear);
  console.log(this); // undefined;
  console.log(this.birthYear); // Cannot read properties of undefined (reading 'birthYear')
};
calAge(2000); //as this not got called by object like in methods when we calll this

// // Arrow function
const calAge1 = birthYear => {
  console.log(2037 - birthYear);
  console.log(this); //windo object bcz it takes this of its parent that is global this here
};
calAge1(2000);

// Method
const jonas = {
  year: 2000,
  calAge2: function () {
    console.log(this); //points to jonas object Inside an object method, this refers to the object that is calling the method.
    console.log(2000 - this.year);
  },
};
jonas.calAge2(); //reason above this points to jonas bcz jonas is calling this method. this points to those object which calls it

// // Method borrowing
// const riya = {
//   year: 2020,
// };
// riya.calAge2 = jonas.calAge2;
// console.log(`hii: ${riya.calAge2()}`);

// big example
// var name = 'ritika';
const obj = {
  namee: 'riya',
  year: 2000,
  calAge2: function () {
    console.log(this); //points to jonas object
    console.log(`yayy: ${2000 - this.year}`);

    //regular fun  inside the regular function givers undefined, A function inside a method loses its object context because it is called as a regular function, so this becomes the global object (or undefined in strict mode).
    // Solution 1: use self to avoid
    // const self = this;
    // const isMillenial = function () {
    //   //   console.log(this); //undefined
    //   console.log(self);
    //   console.log(self.year);
    // };

    // Solution2: use arrow func as it uses this of its parents scope
    const isMillenial = () => {
      console.log(this); //this represents current obj bcz it is arrow fun parent
      console.log(this.year);
    };
    isMillenial();
  },

  // arrow func- direct cant use , use inside the regular func like above
  greet: () => {
    console.log(this);
    console.log(this.namee); //ritika but if i comment global name, then o/p undefined will not take then obj name
  },
};
obj.calAge2();
obj.greet();

//reason aboe to never use arrow function as method
// Arrow functions do not have their own this.
// Instead, they lexically inherit this from their surrounding (parent) scope.
// The value of this is fixed when the arrow function is created and cannot be changed using call, apply, or bind.
// Arrow functions are great for callbacks and inner functions,
// but not ideal for object methods when you need dynamic this.
