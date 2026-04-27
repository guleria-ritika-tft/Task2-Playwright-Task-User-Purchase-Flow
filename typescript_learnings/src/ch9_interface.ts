//interface give shape and structure to data or object(templates). It doesn't generate any code. used mostly in methods and functions

//EX1
interface Chai {
  flavor: string;
  price: number;
  milk?: boolean;
}

const masala: Chai = {
  flavor: "masala",
  price: 10,
};

//EX2
interface Shop {
  readonly id: number;
  name: string;
}

const s: Shop = {
  id: 1,
  name: "chai",
};
// s.id = 2;

// EX3: callable like a function.
interface Discount {
  (price: number): number;
}

const apply: Discount = (p) => p * 0.5;

// EX4: normal func
interface Office {
  start(): void;
  stop(employee: boolean): void;
}

const o: Office = {
  start() {
    console.log("started");
  },
  stop(employee) {
    console.log("stopped", employee);
  },
};

console.log(
  "-------------------------INDEX SIGNATURE------------------------------------------",
);

interface Ratings {
  [stars: string]: number;
}
const ratings: Ratings = {
  oneStar: 1,
  twoStart: 2,
};

interface MathOperations {
  [key: string]: (a: number, b: number) => number;
}

const mathOps: MathOperations = {
  add: (a, b) => a + b,
  multiply: (a, b) => a * b,
};

// Interface w the same name combines or merge eachother

interface User {
  name: string;
}
interface User {
  age: number;
}

const p: User = {
  name: "riya",
  age: 2,
};

// Interface extending

interface A {
  a: string;
}
interface B {
  b: string;
}
interface C extends A, B {}
