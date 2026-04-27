"use strict";
// Generics are templates , make code resuable
// we can make GENERIC TYPES AND GENERIC INTERFACE
// used in API Response, form states
Object.defineProperty(exports, "__esModule", { value: true });
// EX1
function shop(item) {
    return [item];
}
shop("Bangles");
shop(3);
shop({ pots: 2 });
// EX2
function pair(a, b) {
    return [a, b];
}
pair("pizza", "coke");
pair(20, { name: "Riya" });
pair(4, 2);
const square = {
    content: "SQUARE BOX",
};
const shape = {
    content: 1,
};
const result = {
    status: 200,
    data: { obj: "riya" },
};
//# sourceMappingURL=ch10_generics.js.map