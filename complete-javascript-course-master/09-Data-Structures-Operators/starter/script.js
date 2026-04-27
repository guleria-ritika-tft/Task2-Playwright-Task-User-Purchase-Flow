'use strict';

// DESTRUCTURING ARRAY- destructuring an array is a shorthand syntax introduced in ES6 that allows you to "unpack" values from an array and assign them directly into individual variables in a single step
const restaurant = {
  categories: ['Indian', 'UK', 'USA'],
  starterMenu: ['Nachos', 'GarlicBread', 'Salad'],
  mainMenu: ['Pizza', 'Pasta', 'Ristoo'],

  // return multiple values from function
  order: function (starterIdx, mainIdx) {
    return [this.starterMenu[starterIdx], this.starterMenu[mainIdx]];
  },
};

const arr = [2, 3, 4];
console.log(arr);
const a = arr[0];
const b = arr[1];
const c = arr[2];
console.log(a, b, c);

// Destructing an array
const [x, y, z] = arr;
console.log(x, y, z);

const [first, second] = restaurant.categories;
console.log(first, second);

// Hole operator
let [i, , j] = restaurant.categories;
console.log(i, j);

// switching values using 3rd variable
// const temp = i;
// i = j;
// j = temp;
// console.log(i, j);

// switching values using Destructuring
[i, j] = [j, i];
console.log(i, j);

// Returning multiples values from function...
const [starter, main] = restaurant.order(0, 1);
console.log(starter, main);

// How to destructure nested arrays ...
const nested = [1, 2, [3, 4]];
const [u, , v] = nested;
console.log(u, v);

// Destructuring inner array of above example
const [g, , [l, m]] = nested;
console.log(g, l, m);

// Default values
const [p = 0, q = 0, r = 0] = [1, 2];
console.log(p, q, r);

console.log(
  '-------------------------------DESTRUCTURING OBJECTS-------------------------------------------',
);
// DESTRUCTURING OBJECTS

// Data needed for first part of the section
const restaurant1 = {
  name: 'Classico Italiano',
  location: 'Via Angelo Tavanti 23, Firenze, Italy',
  categories: ['Italian', 'Pizzeria', 'Vegetarian', 'Organic'],
  starterMenu: ['Focaccia', 'Bruschetta', 'Garlic Bread', 'Caprese Salad'],
  mainMenu: ['Pizza', 'Pasta', 'Risotto'],
  openingHours: {
    thu: {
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
  },
  // object passing as argument
  orderDelivery: function (obj) {
    console.log(obj);
  },

  od: function ({ name, age, address = 'dah' }) {
    //destructing objects passed as arguments
    console.log(name, age, address);
  },

  orderPasta: function (ingredient1, ingredient2, ingredient3) {
    console.log(
      `Pasta is ready with ${ingredient1}, ${ingredient2}, ${ingredient3}`,
    );
  },

  orderPizza: function (mainIngredients, ...others) {
    console.log(mainIngredients);
    console.log(others);
  },
};

//1. Destructing object
const { name, categories, openingHours } = restaurant1;
console.log(name, categories, openingHours);

// 2. Destructuring object but with new names
const {
  name: restaurantName,
  categories: tags,
  openingHours: hours,
} = restaurant1;

console.log(restaurantName, tags, hours);

// 3. Giving default values to objects and adding new object
const { menu = [], starterMenu: starters = [] } = restaurant1;
console.log(menu, starters);

// 4. Mutating variables while destructuring objects
let aa = 1;
let bb = 2;
const obj = { aa: 11, bb: 22, cc: 33 };
({ aa, bb } = obj);
console.log(aa, bb);

// 5. Destructuring Nested objects
const { fri } = restaurant1.openingHours;
console.log(fri);

const {
  fri: { open, close },
} = restaurant1.openingHours;
console.log(open, close);

const {
  fri: { open: oo, close: cc },
} = restaurant1.openingHours;
console.log(oo, cc);

// 6. object destructung passed as argument in function
restaurant1.orderDelivery({
  time: '12:00',
  address: 'Dah',
});

// 7. object arguments pass as arguments
console.log(restaurant1.od({ name: 'riya', age: 26 }));

console.log(
  '--------------------------------------Spread operator--------------------------------------------',
);

// Spread operator: It is used to unpack all array elements at once or expand an array into individual elements. Use: We use it on arrays or in functions when we pass multiple values into a function. It works on arrays. Spread operator works on all iterables.
// Iterables: arrays, sets, maps, strings. NOT OBJECTS

const arr1 = [1, 2, 3];
console.log(...arr1); //Spread operator helps us to get elements individually
const arr2 = [0, ...arr1]; //we can copy one array elements into another
console.log(arr2); //gives result in aray
console.log(...arr2); //gives expanded elemetns of array

console.log(...restaurant1.mainMenu);
const newMenuInNewArray = [...restaurant1.mainMenu, 'addingNewDish'];
console.log(newMenuInNewArray);
console.log(...newMenuInNewArray);

// Copy array:shallow copy using spread operator
const arrCopy = [...arr1];
console.log(arrCopy);

// Join or merge 2 arrays
const mergedArrays = [...arr1, ...arr2];
console.log(mergedArrays);

// Spread operator works on all ITERABLES
// 1. Strings
const str = 'Riya';
console.log(...str); //characters in expanded form will get
const letters = [...str]; //copying it in another array
console.log(letters);

const lettersWMerge = [...str, ' , ', 'HAHAHA'];
console.log(lettersWMerge);

// write a function in restaurant1 that accepts multiple arguments and use spread operator to passs those arguments

const ingredients = [
  prompt('Enter Ingredient 1'),
  prompt('Enter Ingredient 2'),
  prompt('Enter Ingredient 3'),
];
console.log(ingredients);
console.log(...ingredients);

// restaurant1.orderPasta(ingredients[0],ingredients[1],ingredients[2]);
restaurant1.orderPasta(...ingredients);

console.log(
  '------------------------------------Spread operator with objects, although objects are not iterables------------------------------------------',
);
// Spread operator with objects, although objects are not iterables, still we can copy the whole object in new object using spread operator. shallow copy
// copying 1 object into and making new object with some new keys in it
const newRestaurant = {
  foundedYear: 2022,
  ...restaurant1,
  successRate: '90%',
};
console.log(newRestaurant);
newRestaurant.name = 'Ritika'; //chaging value of the key
console.log(newRestaurant);

console.log(
  '----------------------------------REST PATTERN AND PARAMETERS----------------------------------------------',
);

// REST PATTERN AND PARAMETERS
// REST PATTERN: do opposite of spread operator, it collects multiple elements and condense them into an array
// A.) REST FOR DESTRUCTURING

//1. SPREAD, ON RIGHT SIDE OF =
const arrr = [1, 2, ...[3, 4]];
console.log(arrr);

//2. REST, LEFT SIDE OF =

const [mm, n, ...others] = [1, 2, 3, 4, 5];
console.log(mm, n, others); //[1,2,[3,4,5]]

// all rest elements will store in it- ...otherFood
const [Pizza, , Ristto, ...otherFood] = [
  ...restaurant.mainMenu,
  ...restaurant.starterMenu,
];
console.log(Pizza, Ristto, otherFood);

// 3. Objects using rest
const { sat, ...weekdays } = restaurant1.openingHours;
console.log(sat, weekdays);
console.log(weekdays);

// B) REST for FUNCTIONS
const add = function (...numbers) {
  let sum = 0;
  for (let i = 0; i < numbers.length; i++) {
    sum += numbers[i];
  }
  console.log(sum);
};

add(2, 3);
add(1, 2, 3);

const value = [12, 13, 14];
add(...value); //spread operator will expand values, and  function (...numbers) will pack them in array

restaurant1.orderPizza('mushroom', 'onion', 'olives', 'spinach'); //first value will store in first arguementm, and rest willl be in array of rest
restaurant1.orderPizza('mushroom'); //first will be in first arguement, rest will have []

// Data needed for a later exercise
// const flights =
//   '_Delayed_Departure;fao93766109;txl2133758440;11:25+_Arrival;bru0943384722;fao93766109;11:45+_Delayed_Arrival;hel7439299980;fao93766109;12:05+_Departure;fao93766109;lis2323639855;12:30';

// const italianFoods = new Set([
//   'pasta',
//   'gnocchi',
//   'tomatoes',
//   'olive oil',
//   'garlic',
//   'basil',
// ]);

// const mexicanFoods = new Set([
//   'tortillas',
//   'beans',
//   'rice',
//   'tomatoes',
//   'avocado',
//   'garlic',
// ]);
