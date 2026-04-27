// Type Assertion, Type Unknown and Type Never

// 1. Type assertion
// forcefully type assertion in below example

// Usecase1
let response: any = "42";
let numericLength: number = (response as string).length; //forcefully type assertion bcz response was still any thats why we were not able to use string length method.

// Usecase2
type Book = {
  name: string;
};

let bookString = '{"name" : "Wellness Journal"}';
let bookObj = JSON.parse(bookString) as Book;
console.log(bookObj.name); //then i am sure i will use its name

// Usecase3
const inputElement = document.getElementById("username") as HTMLInputElement;

console.log(
  "--------------------------Difference b/w any and unknown-------------------------------------------------------------",
);

// any will let us use method not give any errror until we run but unknwon will say u cant do this
let val: any;
val = "hi";
val = [1, 2, 3];
val = 2;
val.toUpperCase();

let newVal: unknown;
newVal = "hi";
newVal = [1, 2, 3];
newVal = 2;
// newVal.toUpperCase() //see we will get error

// if wanna do this, use guards
if (typeof newVal === "string") {
  newVal.toUpperCase();
}

// usecase
try {
} catch (e) {
  if (e instanceof Error) {
    console.log(e.message);
  }
}

// unknown
const data: unknown = "Hi";
const strData: string = data as string;

// never and exhaustive checking
type Role = "admin" | "user";

function redirect(role: Role): void {
  if (role === "admin") {
    console.log("Redirecting to admin dashboard");
    return;
  }
  if (role === "user") {
    console.log("Redirecting to user dashboard");
    return;
  }
  assertNever(role); //TypeScript does NOT automatically error here yet.we must force it to check all cases.
  // 👉 Exhaustive checking
  role; //type of role = never // it should not get access bcz above u handled every cases, if i add "superadmin" role, then role will = superadmin
}

function assertNever(x: never): never {
  throw new Error("Unexpected value: " + x);
}

// usecase - func never return anything, not exist , not end ever
function neverReturn(): never {
  while (true) {} //infinite loop like web servers running
}
