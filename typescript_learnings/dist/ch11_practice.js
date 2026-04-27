"use strict";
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
Object.defineProperty(exports, "__esModule", { value: true });
console.log("--------------------------------------1. Type Inference-------------------------------------------------");
const a = 10;
console.log(`Type Inference: ${a}`);
console.log("-------------------------------------2. Type Annotations--------------------------------------------------");
const b = 10;
console.log(b);
console.log("-------------------------------------3. Union Types--------------------------------------------------");
const apiResult = "Success";
console.log(apiResult);
let ans = "HEY";
console.log(ans);
console.log("-------------------------------------4. Any: disables type checking completely--------------------------------------------------");
let res = 1;
res = "sc";
console.log(res);
console.log("-------------------------------------5. Optional ? --------------------------------------------------");
const ans1 = function (name) {
    //name : string | undefined
    if (typeof name === "string") {
        return name;
    }
};
console.log(ans1());
console.log("-------------------------------------6. Type Narrowing & 7.Type Guards--------------------------------------------------");
const ans2 = function (data) {
    if (typeof data === "string") {
        return data.length;
    }
    if (typeof data === "number") {
        return data;
    }
};
const obj = "Success";
console.log(ans2("HanumanJi"));
console.log(ans2(2));
console.log(ans2(obj));
console.log("-------------------------------------8. Type Alias --------------------------------------------------");
const ans3 = function job(role) {
    if (role === "Admin") {
        return role;
    }
    else if (role === "User") {
        return role;
    }
    else {
        return "No Role!";
    }
};
console.log(ans3("Admin"));
console.log(ans3("User"));
console.log(ans3("XYZ"));
function tree(palm) {
    switch (palm.palmType) {
        case "aerica":
            return "aerica palm tree";
        case "rexona":
            return "rexona palm tree";
    }
}
//creating their objects
const palm1 = {
    palmType: "aerica",
    indoor: true,
};
console.log(tree(palm1));
//creating their objects
const palm2 = {
    palmType: "rexona",
    water: 1,
};
console.log(tree(palm2));
// Usecase3 : using classes
console.log("-------------------------------------11. Never and Exhaustive check--------------------------------------------------");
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
function haveIt(beverages) {
    if (beverages instanceof Juice) {
        return beverages.drink();
    }
    else if (beverages instanceof Water) {
        return beverages.drink();
    }
    //beverages; //never
    avoidNever(beverages);
}
function avoidNever(x) {
    throw new Error(`Unknown thing occured: ${x}`);
}
// creating objects
const juice = new Juice();
const water = new Water();
console.log(haveIt(juice));
console.log(haveIt(water));
console.log("-------------------------------------9. Type Assertion--------------------------------------------------");
const flower = "Ritika";
const calLength = flower.length;
console.log(calLength);
console.log("-------------------------------------10. Type Unknown--------------------------------------------------");
const f = "Ritika";
const calcLength = f.length;
console.log(calcLength);
console.log("-------------------------------------12. Types and Interface w functions & classes--------------------------------------------------");
class Vehicle {
    brand = "BMW";
    isLuxury = true;
}
class Vehicles {
    brand = "AUDI";
}
const obj1 = new Vehicles();
console.log(obj1);
console.log(obj1.brand);
console.log("-------------------------------------13. 14. Intersection and readonly--------------------------------------------------");
const value = {
    rupees: 1000,
    dollar: 20,
};
console.log(value);
console.log(value.dollar);
console.log("-------------------------------------15. Partial, Required, Pick--------------------------------------------------");
const aans = {
    name: "hey",
    quantity: 1,
};
console.log(aans);
console.log(aans.name);
//partial
const p = (obj) => {
    console.log(obj);
};
p({ name: "riti" });
// required
const r = (obj) => {
    console.log(obj);
};
r({ name: "ritika", quantity: 2 });
console.log("-------------------------------------16. Functions--------------------------------------------------");
console.log("-------------------------------------17. Arrays--------------------------------------------------");
const arr = ["NYC", "USA"];
console.log(arr);
const arr1 = ["NYC", "USA"];
console.log(arr1);
const arr2 = [
    [1, 2],
    [3, 4],
];
console.log(arr2);
const infoArr = [
    { city: "delhi", rank: 1 },
    { city: "nyc", rank: 1 },
];
console.log(infoArr);
console.log("-------------------------------------18. Tuples--------------------------------------------------");
const home = ["pka", 2];
console.log(home);
const homeKacha = ["kacha", 2];
console.log(homeKacha);
console.log("-------------------------------------19. Enums--------------------------------------------------");
var Varities;
(function (Varities) {
    Varities["FLOWER"] = "flowers";
    Varities["TREES"] = "tree";
})(Varities || (Varities = {}));
const ans5 = function (v) {
    console.log(v);
};
ans5(Varities.FLOWER);
console.log("-------------------------------------20. OOPS--------------------------------------------------");
class Girl {
    makeup;
    cordsets;
    classy = true;
    insecutieis = true;
    pampered = true;
    meals = 3;
    static isMarried = true;
    constructor(makeup, cordsets) {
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
console.log("-------------------------------------21. Interface--------------------------------------------------");
const x = {
    name: "riya",
    age: 25,
};
console.log(x);
console.log(x.name);
class Employee {
    start(startTime) {
        console.log(`started at: ${startTime}`);
    }
    end(endTime) {
        console.log(`ending at: ${endTime}`);
    }
}
const e = new Employee();
e.start(2);
e.end(1);
const o = {
    start(a) {
        return `started at: ${a}`;
    },
    end(b) {
        return `ending at: ${b}`;
    },
};
console.log(o.start(10));
console.log(o.end(7));
const sum = (a, b) => a + b;
console.log(sum(1, 2));
const cc = {
    a: 7,
    b: 2,
};
console.log(cc.a, cc.b);
const ans4 = {
    a: 8,
    b: 9,
};
console.log(ans4.a, ans4.b);
console.log("-----------------------------------22. Generics------------------------------------------");
function shop(item) {
    return [item];
}
console.log(shop("sprit"));
console.log(shop("20"));
console.log(shop({ pencils: 2 }));
function add(a, b) {
    return [a, b];
}
console.log(add(1, 2));
// generic constraint
function getLength(value) {
    return value.length;
}
const s = {
    box: "square",
};
console.log(s.box);
const result = {
    status: 200,
    data: { obj: "Hey there" },
};
console.log(result.data);
console.log("-----------------------------------23. Modules------------------------------------------");
// file: math.ts
// export function share(){
//   return ' hi'
// }
// file: another.ts
// import {add} from math.ts
// console.log(add());
// CHATGPT INTERVIEW
//1
function calculateTotal(price, tax) {
    return price + price * tax;
}
const total = calculateTotal(100, 0.18);
console.log(total);
function getArea(shape) {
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
function exhaustiveCheck(shape) {
    throw new Error("Shape not supported");
}
const uu = {
    name: "R",
    age: 12,
};
class DFG {
    name = "riya";
    age = 12;
}
const gh = {
    add: function (a, b) {
        console.log(a + b);
    },
};
const c = (a, b) => a - b;
const house = {
    rooms: 3,
    color: "blue",
    price: 5000000,
};
console.log(Object.keys(house));
//# sourceMappingURL=ch11_practice.js.map