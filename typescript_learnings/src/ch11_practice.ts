// 1. Type Inference
// 2. Type Annotations
// 3. Union Types
// 4. Any
// 5. Optional ?
// 6. Type Narrowing
// 7. Type Guards
// 8. Type Alias
// 9. Type Assertion
// 10. Type Unknown
// 11. Never and Exhaustive check
// 12. Types and Interfaces with functions & classes
// 13. Intersection
// 14. Readonly
// 15. Partial, Required, Pick in objects
// 16. Functions
// 17. Arrays
// 18. Tuples
// 19. Enums
// 20. OOPS
// 21. Interface
// 22. Generics, Generic constraint
// 23. Modules: Modules help split code into multiple files.
// 24. keyOf

console.log(
  "--------------------------------------1. Type Inference-------------------------------------------------",
);

const a = 10;
console.log(`Type Inference: ${a}`);

console.log(
  "-------------------------------------2. Type Annotations--------------------------------------------------",
);

const b: number = 10;
console.log(b);

console.log(
  "-------------------------------------3. Union Types--------------------------------------------------",
);

const apiResult: "Success" | "Loading" | "Erorr" = "Success";
console.log(apiResult);

let ans: string | number = "HEY";
console.log(ans);

console.log(
  "-------------------------------------4. Any: disables type checking completely--------------------------------------------------",
);

let res: any = 1;
res = "sc";
console.log(res);

console.log(
  "-------------------------------------5. Optional ? --------------------------------------------------",
);

const ans1 = function (name?: string) {
  //name : string | undefined
  if (typeof name === "string") {
    return name;
  }
};
console.log(ans1());

console.log(
  "-------------------------------------6. Type Narrowing & 7.Type Guards--------------------------------------------------",
);
const ans2 = function (data: string | number | "Success") {
  if (typeof data === "string") {
    return data.length;
  }
  if (typeof data === "number") {
    return data;
  }
};
const obj: "Success" = "Success";

console.log(ans2("HanumanJi"));
console.log(ans2(2));
console.log(ans2(obj));

console.log(
  "-------------------------------------8. Type Alias --------------------------------------------------",
);

//Usecase1
type Role = "User" | "Admin";

const ans3 = function job(role: Role | string) {
  if (role === "Admin") {
    return role;
  } else if (role === "User") {
    return role;
  } else {
    return "No Role!";
  }
};

console.log(ans3("Admin"));
console.log(ans3("User"));
console.log(ans3("XYZ"));

//Usecase2
type aerica = {
  palmType: "aerica";
  indoor: boolean;
};

type rexona = {
  palmType: "rexona";
  water: number;
};

type Palm = rexona | aerica;

function tree(palm: Palm) {
  switch (palm.palmType) {
    case "aerica":
      return "aerica palm tree";
    case "rexona":
      return "rexona palm tree";
  }
}

//creating their objects
const palm1: aerica = {
  palmType: "aerica",
  indoor: true,
};
console.log(tree(palm1));

//creating their objects
const palm2: rexona = {
  palmType: "rexona",
  water: 1,
};
console.log(tree(palm2));

// Usecase3 : using classes
console.log(
  "-------------------------------------11. Never and Exhaustive check--------------------------------------------------",
);

class Juice {
  drink() {
    return "drinking juice";
  }
}
class Water {
  drink() {
    return "drinking water";
  }
}

type Beverages = Juice | Water;

function haveIt(beverages: Beverages) {
  if (beverages instanceof Juice) {
    return beverages.drink();
  } else if (beverages instanceof Water) {
    return beverages.drink();
  }
  //beverages; //never
  avoidNever(beverages);
}
function avoidNever(x: never): never {
  throw new Error(`Unknown thing occured: ${x}`);
}

// creating objects
const juice = new Juice();
const water = new Water();

console.log(haveIt(juice));
console.log(haveIt(water));

console.log(
  "-------------------------------------9. Type Assertion--------------------------------------------------",
);

const flower: any = "Ritika";
const calLength: number = (flower as string).length;
console.log(calLength);

console.log(
  "-------------------------------------10. Type Unknown--------------------------------------------------",
);

const f: unknown = "Ritika";
const calcLength: number = (f as string).length;
console.log(calcLength);

console.log(
  "-------------------------------------12. Types and Interface w functions & classes--------------------------------------------------",
);

type Car = {
  brand: string;
  isLuxury: boolean;
};

class Vehicle implements Car {
  brand = "BMW";
  isLuxury = true;
}

// better to use interface over customzised types
interface Cars {
  brand: "BMW" | "AUDI";
}
class Vehicles implements Cars {
  brand: "BMW" | "AUDI" = "AUDI";
}

const obj1 = new Vehicles();
console.log(obj1);
console.log(obj1.brand);

console.log(
  "-------------------------------------13. 14. Intersection and readonly--------------------------------------------------",
);

type Indian = {
  rupees: number;
};

type USA = {
  readonly dollar?: number;
};

type Curreny = Indian & USA;

const value: Curreny = {
  rupees: 1000,
  dollar: 20,
};
console.log(value);
console.log(value.dollar);

console.log(
  "-------------------------------------15. Partial, Required, Pick--------------------------------------------------",
);

type Chocolate = {
  name: string;
  quantity: number;
};

//pick
type all = Pick<Chocolate, "name" | "quantity">;
const aans: all = {
  name: "hey",
  quantity: 1,
};
console.log(aans);
console.log(aans.name);

//partial
const p = (obj: Partial<Chocolate>) => {
  console.log(obj);
};
p({ name: "riti" });

// required
const r = (obj: Required<Chocolate>) => {
  console.log(obj);
};
r({ name: "ritika", quantity: 2 });

console.log(
  "-------------------------------------16. Functions--------------------------------------------------",
);

console.log(
  "-------------------------------------17. Arrays--------------------------------------------------",
);

const arr: readonly string[] = ["NYC", "USA"];
console.log(arr);

const arr1: Array<string> = ["NYC", "USA"];
console.log(arr1);

const arr2: number[][] = [
  [1, 2],
  [3, 4],
];
console.log(arr2);

type info = {
  city: string;
  rank: number;
};
const infoArr: info[] = [
  { city: "delhi", rank: 1 },
  { city: "nyc", rank: 1 },
];
console.log(infoArr);

console.log(
  "-------------------------------------18. Tuples--------------------------------------------------",
);

const home: readonly [string, number] = ["pka", 2];
console.log(home);

const homeKacha: readonly [homeType: string, quanity: number] = ["kacha", 2];
console.log(homeKacha);

console.log(
  "-------------------------------------19. Enums--------------------------------------------------",
);

enum Varities {
  FLOWER = "flowers",
  TREES = "tree",
}

const ans5 = function (v: Varities) {
  console.log(v);
};
ans5(Varities.FLOWER);

console.log(
  "-------------------------------------20. OOPS--------------------------------------------------",
);

class Girl {
  makeup: boolean;
  cordsets: number;
  public classy: boolean = true;
  private insecutieis: boolean = true;
  protected pampered: boolean = true;
  readonly meals: number = 3;
  static isMarried: boolean = true;

  constructor(makeup: boolean, cordsets: number) {
    this.makeup = makeup;
    this.cordsets = cordsets;
  }

  classiness() {
    return this.classiness;
  }
  insecurity() {
    return this.insecurity;
  }
}

console.log(
  "-------------------------------------21. Interface--------------------------------------------------",
);

interface Person {
  name: string;
  readonly age: number;
  working?: boolean;
}

const x: Person = {
  name: "riya",
  age: 25,
};

console.log(x);
console.log(x.name);

// normal function
interface Office {
  start(startTime: number): void;
  end(endTime: number): void;
}
class Employee implements Office {
  start(startTime: number): void {
    console.log(`started at: ${startTime}`);
  }
  end(endTime: number): void {
    console.log(`ending at: ${endTime}`);
  }
}
const e = new Employee();
e.start(2);
e.end(1);

const o: Office = {
  start(a) {
    return `started at: ${a}`;
  },
  end(b) {
    return `ending at: ${b}`;
  },
};
console.log(o.start(10));
console.log(o.end(7));

// callable functions
interface Add {
  (a: number, b: number): number;
}
const sum: Add = (a, b) => a + b;
console.log(sum(1, 2));

// ex4
interface A {
  a: number;
}
interface B {
  b: number;
}
interface C extends A, B {}

const cc: C = {
  a: 7,
  b: 2,
};

console.log(cc.a, cc.b);

// ex5
interface RR {
  a: number;
}
interface RR {
  b: number;
}
const ans4: RR = {
  a: 8,
  b: 9,
};
console.log(ans4.a, ans4.b);

console.log(
  "-----------------------------------22. Generics------------------------------------------",
);

function shop<T>(item: T): T[] {
  return [item];
}
console.log(shop("sprit"));
console.log(shop("20"));
console.log(shop({ pencils: 2 }));

function add<A, B>(a: A, b: B): [A, B] {
  return [a, b];
}
console.log(add<number, number>(1, 2));

// generic constraint
function getLength<T extends { length: number }>(value: T): number {
  return value.length;
}

// GENERICS WITH INTERFACE
interface Shape<T> {
  box: T;
}
const s: Shape<string> = {
  box: "square",
};
console.log(s.box);

// API
interface API<T> {
  status: number;
  data: T;
}

const result: API<{ obj: string }> = {
  status: 200,
  data: { obj: "Hey there" },
};

console.log(result.data);

console.log(
  "-----------------------------------23. Modules------------------------------------------",
);

// file: math.ts
// export function share(){
//   return ' hi'
// }

// file: another.ts
// import {add} from math.ts
// console.log(add());

// CHATGPT INTERVIEW
//1
function calculateTotal(price: number, tax: number): number {
  return price + price * tax;
}
const total = calculateTotal(100, 0.18);
console.log(total);

//2
type Circle = {
  type: "circle";
  radius: number;
};

type Square = {
  type: "square";
  side: number;
};

type Rectangle = {
  type: "rectangle";
  width: number;
  height: number;
};

type Shapee = Circle | Square | Rectangle;

function getArea(shape: Shapee): number {
  // implement
  switch (shape.type) {
    case "circle":
      return Math.PI * shape.radius * shape.radius;
    case "square":
      return shape.side * shape.side;
    case "rectangle":
      return shape.width * shape.height;
    default:
      exhaustiveCheck(shape);
  }
}

function exhaustiveCheck(shape: never): never {
  throw new Error("Shape not supported");
}

// interface
interface User {
  name: string;
  age: number;
}

const uu: User = {
  name: "R",
  age: 12,
};

class DFG implements User {
  name: string = "riya";
  age: number = 12;
}

interface ADDDD {
  add(a: number, b: number): void;
}
const gh: ADDDD = {
  add: function (a: number, b: number): void {
    console.log(a + b);
  },
};
interface Sub {
  (a: number, b: number): number;
}
const c: Sub = (a, b) => a - b;

// key of
type House = {
  rooms: number;
  color: string;
  price: number;
};

type HouseKeys = keyof House;

const house = {
  rooms: 3,
  color: "blue",
  price: 5000000,
};
console.log(Object.keys(house));
