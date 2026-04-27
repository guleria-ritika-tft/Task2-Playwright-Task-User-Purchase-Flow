//2. Understanding Unions & Any(chill from type of data)
//3. Type Narrowing & Type Guards
//4. Unknown type: As of now, you dont know the type but you will eventually tell me before using it.

// Unions: Allow a variable to hold multiple specific types safely. We use unions when a value can legitimately be more than one type.
// Union restricts the types. any removes TypeScript completely.
// Union is Type-safe, Only allows specified types, Requires type checking before use, Prevents runtime errors
// ANY: No type safety, Allows any type, No checking required, Can cause runtime errors
console.log(
  "----------------------------------Unions & Any--------------------------------------------",
);
// Unions
let a: number | string = "1M";
a = 2;

let apiRequestStatus: "pending" | "success" | "error" = "pending"; //now apiRequestStatus will have ans from only these defined type
let airlineSeats: "aisle" | "middle" | "window" = "aisle";

// Any: Here data can become anything. dangerous it is. Because TypeScript stops checking errors.
// any disables TypeScript type checking.
// It should be avoided unless absolutely necessary.
// You can use any directly, but you cannot use unknown without narrowing.
const orders = ["12", "13", "14", "15"];
let currentorder: string | undefined;
for (let order of orders) {
  if (order === "13") {
    currentorder = order;
  }
  currentorder = "1";
}
console.log(currentorder);

console.log(
  "---------------------------------Type Narrowing & Type Guards------------------------------------",
);
// Type Narrowing: Because with union types, we must narrow the type before using type-specific methods.
// tell us you must find the type of data and on that basis we can return the data.
// When we do narrowdown of DataTransfer, then we will get get built method of that data acc to its type, for ex: if its string we will get string methods or if its number then we will get number built-in methods to use.

// Type narrowing is the process of reducing a union type to a more specific type using runtime checks.
// We need narrowing because with union types, TypeScript doesn’t know which exact type we are working with, so it prevents using type-specific methods until we check.
// typeof, instanceof(instanceof works only with classes.), in

// below example So TypeScript says:
// 👉 “First prove what type it is.”
// That process is called Type Narrowing.
// And the tool we use to prove it = Type Guard.

// Use 1
function getChai(kind: string | number) {
  if (typeof kind === "string") {
    //Here typeof id === "string" is a type guard.
    return `Making ${kind} chai....`;
  }
  return `order: ${kind}`;
}

console.log(
  "------------------------------------OPTIONAL: Optional parameter = Union with undefined------------------------------------------------",
);

// function greet(name?: string)
// TypeScript automatically treats it as:
// function greet(name: string | undefined)

// Use2
function serve(msg?: string) {
  if (msg) {
    return `Got this: ${msg}...`;
  }
  return "Have not got msg";
}
// Use3
function order(size: "small" | "medium" | "large" | number) {
  if (size === "small") {
    return "small size";
  }
  if (size === "medium" || size === "large") {
    return "make it little extra";
  }
  return `order size : ${size}`;
}

// Type Guards
console.log(
  "------------------------------------TYPE GUARDS--------------------------------------------",
);
// // Type guard = a technique to tell TypeScript what the type is at runtime.Type guards are user-defined functions used to perform type narrowing.
// It is a function or condition that returns a boolean and helps TypeScript narrow the type safely.

// Type Guard = A check that proves the type to TypeScript.
// below example So TypeScript says:
// 👉 “First prove what type it is.”
// That process is called Type Narrowing.
// And the tool we use to prove it = Type Guard.

class AericaPalm {
  grow() {
    return `Planted Aerica Palm`;
  }
}
class TravellerPalm {
  grow() {
    return `Planted Traveller Palm`;
  }
}

function grow(tree: AericaPalm | TravellerPalm) {
  if (tree instanceof AericaPalm) {
    return tree.grow();
  }
}

console.log(
  "------------------------------------TYPE Alias--------------------------------------------",
);
// type alias: Type alias allows us to create our own custom type name.
// we can define our own types as well except primitives using typescript and in that case Type Guardign works very well
type trees = {
  type: string;
  quantity: number;
};
function isOrder(obj: any): obj is trees {
  return (
    typeof obj === "object" &&
    obj !== null &&
    typeof obj.type === "string" &&
    typeof obj.quantity === "number"
  );
}
function serveOrder(item: trees | string) {
  if (isOrder(item)) {
    return `${item.type} and ${item.quantity}`;
  }
}

// Ex: 2: customised types rather than primitives
type MasalaChai = {
  type: "masala";
  glass: number;
};
type GingerChai = {
  type: "ginger";
  size: number;
};
type ElaichiChai = {
  type: "elaichi";
  size: number;
};

type Chai = MasalaChai | GingerChai | ElaichiChai;

function makeChai(order: Chai) {
  switch (order.type) {
    case "masala":
      return "Masala Chai...";
      break;
    case "ginger":
      return "Ginger Chai...";
      break;
    case "elaichi":
      return "Elaichi Chai...";
      break;
  }
}

// usecase to check property
function brew(order: MasalaChai | GingerChai) {
  if ("glass" in order) {
    // glass is in masalachai only
  }
}

// usecase
// function isStringArray(arr:unknown): arr is string[]{
// return ['hi','o'];
// }
