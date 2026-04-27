// Remember, we're gonna use strict mode in all scripts now!
'use strict';

const x = 23;
if (x == 23) console.log('YESS!!');

// prettier by deault use double quoter so in .prettierrc file , i set something to use single quotes
// similary in arrow function it uses () for params, to void it, write "arrowParens": "avoid" choose always or avoid in .prettierrc file

const calcAge = birthYear => 2037 - birthYear;

// In vs code, we can confiugure snippets which can take working on monotnous snippets away from us.
// code -> user snippets-> made ritika.code-snippets and wrote cl for console.log() if we use this in it($1), auto-completion doesn't work in vs code
// write cl get below
console.log(x);
console.log(1234567);

// Use LIVE SERVER through - VS CODE EXTENSION 0R professional: NODE.JS which is javascript runtime  thenUSE NPM package called LIVE SERVER there, nodejs is a way of runnning javascript outside of the browser, also its a way to run developemnt tools
// Ww use Live Server to avoid manually reloading the browser to see the updated output
console.log(8);

// Challenge 1: Find Temp Altitude ie max-min of an array
const temperatures = [3, -2, -6, -1, 'error', 9, 13, 17, 12, 5];

const calTempAltitude = function (temps) {
  let max = temps[0];
  let min = temps[0];

  for (let i = 0; i < temps.length; i++) {
    const curTemp = temps[i];

    if (typeof curTemp !== 'number') continue;

    // Finding max
    if (curTemp > max) {
      max = curTemp;
    }

    // Finding min
    if (curTemp < min) min = curTemp;
  }
  console.log(max, min);
  return max - min;
};

const ans = calTempAltitude(temperatures);
console.log(`Temp Alittude: ${ans}`);

// Challenge 2: Use 2 arrays in the above problem , HINT: Merge both of them
const calTempAltitudeNew = function (temps1, temps2) {
  const temps = temps1.concat(temps2);
  console.log(`Concatenated Array: ${temps}`);
  let max = temps[0];
  let min = temps[0];

  for (let i = 0; i < temps.length; i++) {
    debugger;
    const curTemp = temps[i];

    debugger;
    if (typeof curTemp !== 'number') continue;

    // Finding max
    if (curTemp > max) {
      debugger;
      max = curTemp;
    }

    // Finding min
    if (curTemp < min) {
      debugger;
      min = curTemp;
    }
  }
  console.log(max, min);
  debugger;
  return max - min;
};

const ansNew = calTempAltitudeNew([1, 2, 3], [4, 5, 6]);
console.log(`New Temp Alittude: ${ansNew}`);
