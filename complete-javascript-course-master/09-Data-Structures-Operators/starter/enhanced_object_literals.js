'use strict';

// Enhanced object literals
//3rd ES6 Enhanced object literals
const weekdays = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'];

const openingHours = {
  //used key name from 3rd enhanced
  [weekdays[3]]: {
    open: 12,
    close: 22,
  },
  fri: {
    open: 11,
    close: 23,
  },
  sat: {
    open: 0, // Open 24 hours
    close: 24,
  },
};

const menu = {
  starter: ['KadaiPaneer', 'Dal Makhani', 'Dal tadka'],
  mainCourse: ['DalChawal', 'RajmaChawal', 'Chana'],
  //openingHours: openingHours,
  // 1st ES6 Enhanced object literals, just use the same name of obj you wanna add here
  openingHours,
  //2nd ES6 Enhanced object literals, use fucntions in object without wrtiing the whole syntax by this
  order(startIdx, endIdx) {
    return [this.starter[startIdx], this.mainCourse[endIdx]];
  },
};

console.log(menu);
console.log('--------------------------------');
// OPTIONAL CHAINING (?.)- if we dont use it, error will be returned if property doesnt exist, but with this we get undefined

// if (openingHours && openingHours.fri) {
//   console.log(openingHours.fri);
// }

// console.log(openingHours.mon); //error

console.log(
  '-----------------------------With OPTIONAL CHAINING-------------------------------------',
);

// With OPTIONAL CHAINING
console.log(openingHours?.mon); //undefined
console.log(openingHours?.fri);
console.log(openingHours?.fri?.open);

// EXAMPLE
const days = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'];
for (const day of days) {
  //const ans = openingHours[day].open; //error if doesn't exist
  const ans = openingHours[day]?.open;
  console.log(ans);
}

// now in some of the above open we are getting undefined, we dont want that
// use ||
for (const day of days) {
  const ans = openingHours[day]?.open || `opening hours of ${day} not defined`;
  console.log(ans);
}
// 0 case not covered, instead it feels that it is falsy so give this string
// use ?? NULL COEASING OPERATOR

for (const day of days) {
  const ans = openingHours[day]?.open ?? `opening hours of ${day} not defined`;
  console.log(ans);
}

// OPTIONAL CHAINING (?.) ON METHODS
console.log(menu.order?.(0, 1) ?? "Method doesn't exist");
// console.log(menu.func(0, 1)); //error bcz method not exist
console.log(menu.func?.(0, 1) ?? "Method doesn't exist");

// OPTIONAL CHAINING IN ARRAYS
const users = [];

// if (users.length > 0) {
//   console.log(users[0].name);
// } else {
//   console.log('EMPTY ARRAY');
// }

// console.log(users[0].name); //eror
// console.log(users[0]?.name); //undefined not error
console.log(users[0]?.name ?? 'Array is empty');

console.log(
  '------------------Looping Objects: Object Keys, Values, and Entries in indrect way----------------------',
);

// Looping Objects: Object Keys, Values, and Entries

// 1. Keys
const allKeys = Object.keys(openingHours);
console.log(allKeys);

for (const day of allKeys) {
  console.log(day);
}

// 2. Values
const allValues = Object.values(openingHours);
console.log(allValues);

// 3. enteries: Entire objects, to get both keys and values, get keys and values in arrays
const enteries = Object.entries(openingHours);
console.log(enteries);

for (const x of enteries) {
  console.log(x);
}

// 4. destructing of key and value

// for (const [key, value] of enteries) {
//   console.log(`${key} and ${value}`);
// }

for (const [key, { open, close }] of enteries) {
  console.log(`${key}: ${open}, ${close}`);
}
