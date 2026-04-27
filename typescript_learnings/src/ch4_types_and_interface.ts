// Types and Interface w functions & classes
// intersection
// readonly

//1. type cannot be 1 like primitives, it can have many with structure depends upon the data
type Plant = {
  type: string;
  quantity: number;
  indoor: boolean;
};
function planting(plant: Plant) {
  console.log(plant);
}
function growing(plant: Plant) {
  console.log(plant);
}

// 2. using in class for defined type
type Maintainance = {
  water: boolean;
  fertilizer: boolean;
};
// using interface, happy with both type & interface
// type Maintainance  {
//     water: boolean;
//     fertilizer: boolean
// }
class Care implements Maintainance {
  water = true;
  fertilizer = false;
}

// 3. Customised Type literal use like above but will give error see
// type CupSize = 'small' | 'large' //cant use in class so use interface
// Solution: Use INTERFACE

interface CupSize {
  size: "small" | "large";
}
class Juice implements CupSize {
  size: "small" | "large" = "large";
}

// RECOMMEDED: IN CLASSES MAKING INTERFACES ARE RECOMMEDED OVER TYPES

// 4. EXAMPLE IN FUNC of union |
type TeaTypes = "masala" | "ginger" | "lemon";

function order(t: TeaTypes) {
  console.log(t);
}

// 5. Interesection & in TYPES
type IndianFare = { rupees: number };
type USAFare = { dollar: number };

type Fare = IndianFare & USAFare;

const ans: Fare = {
  rupees: 1000,
  dollar: 200,
};

// 6. Optional value
type User = {
  username: string;
  bio?: string;
};

const u1: User = { username: "Ritika" };
const u2: User = { username: "riya", bio: "Hello INSTA" };

// 7. Readonly
type Config = {
  readonly appName: string;
  version: number;
};
const cfg: Config = {
  appName: "YHEALTH",
  version: 1,
};

// cfg.appName = 'DHANUKA' //cant reassign readonly property after once initilaized
