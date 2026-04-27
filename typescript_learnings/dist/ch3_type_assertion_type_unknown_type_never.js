"use strict";
// Type Assertion, Type Unknown and Type Never
Object.defineProperty(exports, "__esModule", { value: true });
// 1. Type assertion
// forcefully type assertion in below example
// Usecase1
let response = "42";
let numericLength = response.length; //forcefully type assertion bcz response was still any thats why we were not able to use string length method.
let bookString = '{"name" : "Wellness Journal"}';
let bookObj = JSON.parse(bookString);
console.log(bookObj.name); //then i am sure i will use its name
// Usecase3
const inputElement = document.getElementById("username");
console.log("--------------------------Difference b/w any and unknown-------------------------------------------------------------");
// any will let us use method not give any errror until we run but unknwon will say u cant do this
let val;
val = "hi";
val = [1, 2, 3];
val = 2;
val.toUpperCase();
let newVal;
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
}
catch (e) {
    if (e instanceof Error) {
        console.log(e.message);
    }
}
// unknown
const data = "Hi";
const strData = data;
function redirect(role) {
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
function assertNever(x) {
    throw new Error("Unexpected value: " + x);
}
// usecase - func never return anything, not exist , not end ever
function neverReturn() {
    while (true) { } //infinite loop like web servers running
}
//# sourceMappingURL=ch3_type_assertion_type_unknown_type_never.js.map