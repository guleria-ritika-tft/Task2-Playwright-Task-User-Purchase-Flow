'use strict';

// sets {}

const food = new Set(['Pizza', 'Pizza', 'Pasta', 'Pasta', 'Risotto']);
console.log(food); //{'Pizza', 'Pasta''Risotto'} ,

console.log(new Set('Riya')); //strings are also iterable

// methods
console.log(food.size);
console.log(food.has('Pizza'));
food.add('Garlic Bread');
console.log(food);
food.add('Pasta'); //ignored bcz its already there
console.log(food);
food.delete('Pasta');
console.log(food);
// food.clear(); //to delete all elements from set
console.log(food);

// how to iterate set using index- NOOO, Sets don't have indexes actually.
// There is no way of getting values out of set
// order doesn;t matter, no diuplicacy , then there is no point of retreiving value from set
// if order of values matter, use arrays

// looping or iterables in set
for (const order of food) {
  console.log(order);
}

// USE CASE OF SETS: remove duplicate values of array
const staff = ['Manager', 'Manager', 'Employee', 'CEO', 'CEO', 'CTO'];
const uniqueSet = new Set(staff);
console.log(uniqueSet); //result uniue set in {}
// want result in Array, use spread operator
const uniqueSetInArray = [...new Set(staff)];
console.log(uniqueSetInArray);
// check size
console.log(
  new Set(['Manager', 'Manager', 'Employee', 'CEO', 'CEO', 'CTO']).size,
);
console.log(new Set('Riya').size);

// intersection method gives common elements of two sets in new set
const italianFood = new Set(['pasta', 'garlic bread', 'basil']);
const mexicanFood = new Set(['basil', 'pasta', 'matcha']);

const commonFood = italianFood.intersection(mexicanFood);
console.log(commonFood);
console.log([...commonFood]); //want result in array

// union- all elements of two sets are there but all will be unique
const allUniqueFood = italianFood.union(mexicanFood);
console.log(allUniqueFood);

// difference- all in one set, not in 2nd.  removed common and give italian
const uniqueItalianSet = italianFood.difference(mexicanFood);
console.log(uniqueItalianSet);

const uniquemexicanFood = mexicanFood.difference(italianFood);
console.log(uniquemexicanFood);

// symmetric difference
const uniqueItalianAndMexicanFoods =
  italianFood.symmetricDifference(mexicanFood);
console.log(uniqueItalianAndMexicanFoods);

// check 1 set is completely different from another
console.log(italianFood.isDisjointFrom(mexicanFood));
