'use strict';

// Ex:1
// defined calcAge in Global scope
function calcAge(birthYear) {
  const age = 2037 - birthYear;
  console.log(firstName);
  return age;
}

const firstName = 'Ritika'; //calcAge func is called after that, so it is accessbile as it is in global scope and full name is also in global scope and define before caling a function
calcAge(2000);

//  Reference error because declared later after func call, cant access it before initialization
// const firstName = 'Ritika';

// Ex:2
function cal(birthYear) {
  const age = 2037 - birthYear;

  //this fun has its own scope
  function printAge() {
    const output = `${name} are ${age}, born in ${birthYear} `; //can access its parents scope variables and global scope variables using variable lookup, same for paramters
    console.log(output);

    let a = '10';
    // console.log(a);

    // block scope
    if (birthYear >= 1981 && birthYear <= 1996) {
      //   var millenial = true; //can access outside
      //   const str = true; //cannpt access outside the block scope

      //   creating same variable as defined in outer scope
      const output = 'New output'; //it will not get refined, it will take output of its scope not inner scope
      //   reassigning
      a = '20'; // a redefined here bcz of let, will changed in outerscope too

      // functions are also block scoped
      function add(a, b) {
        return a + b;
      }
    }
    // console.log(str); //reference error bcz accesing out of scope
    // console.log(add(2, 3)); //reference error accesing out of scope
    // console.log(output);
    // console.log(a); //20
  }
  printAge();
  return age;
}

const name = 'Ritika'; //define in global scope
cal(2000);

// in Global scope we can't access any  variable of other scope and same for functions
// console.log(age);
// printAge();
