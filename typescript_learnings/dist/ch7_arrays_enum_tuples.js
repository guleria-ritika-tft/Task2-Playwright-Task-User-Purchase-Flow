"use strict";
//Array, enum and tuples
Object.defineProperty(exports, "__esModule", { value: true });
console.log("----------------------------------------Array-----------------------------------------");
const plants = ["Aerica", "Rexona", "Traveller"];
const price = [10, 20];
const ratings = [1.2, 3.4];
const menu = [
    { name: "masla", price: 20 },
    { name: "adrak", price: 10 },
];
menu.push({ name: "ginger", price: 12 });
// Read only array- defined once and cant be modified
const cities = ["NYC", "DUBLIN"];
// cities.push('YC') //not possible bcz of readonly
// Multidimesnional array
const table = [
    [1, 2, 3],
    [4, 5, 6],
];
console.log("----------------------------------------Tuples-------------------------------------------"); //Tuples are arrays only but restrcited, also remeber the parameters order in it
let chaiTuple;
chaiTuple = ["Masala", 20];
// chaiTuple = [2,'masala'] //error will come bcz order isn't maintained
let userInfo;
userInfo = ["ritika", 100];
userInfo = ["riya", 200, true];
// Tuples can be readonly: vales in readonly tuple can't be changed
const location = [1, 2];
// Named tuple
const items = ["eggs", 20];
console.log("----------------------------------------ENUMS-------------------------------------------");
// ENUMS
var CupSize;
(function (CupSize) {
    CupSize[CupSize["SMALL"] = 0] = "SMALL";
    CupSize[CupSize["MEDIUM"] = 1] = "MEDIUM";
    CupSize[CupSize["LARGE"] = 2] = "LARGE";
})(CupSize || (CupSize = {}));
const size = CupSize.LARGE;
// sometimes enum takes autoincrement value which can cause issue in the app, so prefer using string valyes
var Numbers;
(function (Numbers) {
    Numbers[Numbers["a"] = 101] = "a";
    Numbers[Numbers["b"] = 102] = "b";
    Numbers[Numbers["c"] = 103] = "c";
})(Numbers || (Numbers = {}));
console.log(Numbers.a);
// use string values to avoid auto incrementation
var PlantTypes;
(function (PlantTypes) {
    PlantTypes["AERICA"] = "aerica";
    PlantTypes["REXONA"] = "rexona";
})(PlantTypes || (PlantTypes = {}));
function fun(type) {
    console.log(type);
}
console.log(fun(PlantTypes.AERICA));
// constant enum
var Sugar;
(function (Sugar) {
    Sugar[Sugar["LOW"] = 1] = "LOW";
    Sugar[Sugar["MEDIUM"] = 2] = "MEDIUM";
    Sugar[Sugar["HIGH"] = 3] = "HIGH";
})(Sugar || (Sugar = {}));
// HETEROGENEOUS ENUM not prefered which contains different types of value, which is not good practice bcz normal enums contains same type of data
var Random;
(function (Random) {
    Random[Random["ID"] = 1] = "ID";
    Random["NAME"] = "RIA";
})(Random || (Random = {}));
//# sourceMappingURL=ch7_arrays_enum_tuples.js.map