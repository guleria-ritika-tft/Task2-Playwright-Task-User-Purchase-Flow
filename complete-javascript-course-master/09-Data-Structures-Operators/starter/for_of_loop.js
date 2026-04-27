'use strict';

// Looping Arrays: The for-of Loop: gives the currrent element of an array and its diffiicult to get index of it

const menu = {
  starter: ['KadaiPaneer', 'Dal Makhani', 'Dal tadka'],
  mainCourse: ['DalChawal', 'RajmaChawal', 'Chana'],
};

// new way to iterate using a loop- can't use break and continue
const newMenu = [...menu.starter, ...menu.mainCourse];

for (const item of newMenu) {
  console.log(item);
}

console.log(newMenu.entries()); //in this method each element contains new array with its index and value
console.log(...newMenu.entries());

for (const [i, ele] of newMenu.entries()) {
  console.log(`${i + 1}: ${ele}`);
}
