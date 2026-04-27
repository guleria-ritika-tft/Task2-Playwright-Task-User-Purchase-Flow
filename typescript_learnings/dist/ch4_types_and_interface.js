"use strict";
// Types and Interface w functions & classes
// intersection
// readonly
Object.defineProperty(exports, "__esModule", { value: true });
function planting(plant) {
    console.log(plant);
}
function growing(plant) {
    console.log(plant);
}
// using interface, happy with both type & interface
// type Maintainance  {
//     water: boolean;
//     fertilizer: boolean
// }
class Care {
    water = true;
    fertilizer = false;
}
class Juice {
    size = "large";
}
function order(t) {
    console.log(t);
}
const ans = {
    rupees: 1000,
    dollar: 200,
};
const u1 = { username: "Ritika" };
const u2 = { username: "riya", bio: "Hello INSTA" };
const cfg = {
    appName: "YHEALTH",
    version: 1,
};
// cfg.appName = 'DHANUKA' //cant reassign readonly property after once initilaized
//# sourceMappingURL=ch4_types_and_interface.js.map