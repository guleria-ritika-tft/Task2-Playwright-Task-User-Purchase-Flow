// Maos is a DSA used to map values to keys

// Difference between OBJECTS & MAPS
// OBJECTS- KEYS are always in strings mostly
// MAPS- KEYS can be of any type

const rest = new Map(); //we pass key, value later. Also it returns Maps
rest.set('name', 'Riya');
rest.set(1, 'India');
console.log(rest);

rest.set('Visit', ['India', 'Rishikesh', 'Tungnath']);
console.log(rest);

rest
  .set('Visit', ['India', 'Rishikesh', 'Tungnath'])
  .set('openAt', 24)
  .set('closeAt', 12)
  .set(1, 'sd');
console.log(rest);
// Output- // maps.js:19 Map(5) {'name' => 'Riya', 1 => 'India', 'Visit' => Array(3), 'openAt' => 10, 'closeAt' => 12}

console.log(rest.get('name'));

// const time = 21;
// console.log(rest.get(time > rest.get('open') && time < rest.get('close')));

// methods
console.log(rest.has('name'));
rest.delete(1);
console.log(rest);
console.log(rest.size);

const arrKey = [1, 2];
// console.log(rest.set([1, 2], 'values '));
console.log(rest.set(arrKey, 'values '));
// console.log(rest.clear); //remove all the elements from map

// console.log(rest.get([1, 2])); //it won't work this way bcz heap has this [1,2] key different for set and get
// so we do this
// const arrKey = [1, 2];
console.log(rest.get(arrKey));

// useful in DOM
rest.set(document.querySelector('h1'), 'heading');
console.log(rest);

// Best way of creating map
const questions = new Map([
  [1, 'C'],
  [2, 'JS'],
  [3, 'C++'],
]);

console.log(questions);

for (const [key, value] of questions) {
  if (typeof key == 'number') {
    console.log(key, value);
  }
}

// Convert objects to maps
// const convertedObjToMap = new Map(Object.entries(openinghours));
// console.log(convertedObjToMap);

// Convert map to array
console.log([...questions]);

console.log(questions.entries());
console.log(questions.keys());
console.log(questions.values());

// also convert then into array
console.log([...questions.entries()]);
console.log([...questions.keys()]);
console.log([...questions.values()]);
