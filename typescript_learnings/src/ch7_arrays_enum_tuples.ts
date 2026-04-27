//Array, enum and tuples

console.log(
  "----------------------------------------Array-----------------------------------------",
);
const plants: string[] = ["Aerica", "Rexona", "Traveller"];
const price: number[] = [10, 20];

const ratings: Array<number> = [1.2, 3.4];

// Array of objects
type Chai = {
  name: string;
  price: number;
};
const menu: Chai[] = [
  { name: "masla", price: 20 },
  { name: "adrak", price: 10 },
];
menu.push({ name: "ginger", price: 12 });

// Read only array- defined once and cant be modified
const cities: readonly string[] = ["NYC", "DUBLIN"];
// cities.push('YC') //not possible bcz of readonly

// Multidimesnional array
const table: number[][] = [
  [1, 2, 3],
  [4, 5, 6],
];

console.log(
  "----------------------------------------Tuples-------------------------------------------",
); //Tuples are arrays only but restrcited, also remeber the parameters order in it

let chaiTuple: [string, number];
chaiTuple = ["Masala", 20];
// chaiTuple = [2,'masala'] //error will come bcz order isn't maintained

let userInfo: [string, number, boolean?];
userInfo = ["ritika", 100];
userInfo = ["riya", 200, true];

// Tuples can be readonly: vales in readonly tuple can't be changed
const location: readonly [number, number] = [1, 2];

// Named tuple
const items: [name: string, price: number] = ["eggs", 20];

console.log(
  "----------------------------------------ENUMS-------------------------------------------",
);

// ENUMS
enum CupSize {
  SMALL,
  MEDIUM,
  LARGE,
}
const size = CupSize.LARGE;

// sometimes enum takes autoincrement value which can cause issue in the app, so prefer using string valyes
enum Numbers {
  a = 101,
  b, //automatically takes 102
  c,
}
console.log(Numbers.a);

// use string values to avoid auto incrementation
enum PlantTypes {
  AERICA = "aerica",
  REXONA = "rexona",
}

function fun(type: PlantTypes) {
  console.log(type);
}
console.log(fun(PlantTypes.AERICA));

// constant enum
const enum Sugar {
  LOW = 1,
  MEDIUM = 2,
  HIGH = 3,
}

// HETEROGENEOUS ENUM not prefered which contains different types of value, which is not good practice bcz normal enums contains same type of data
enum Random {
  ID = 1,
  NAME = "RIA",
}
