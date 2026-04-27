"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let tea;
tea = {
    name: "elaichi",
    price: 20,
    isHot: true,
};
const adrakChai = {
    name: "adrak",
    price: 30,
    ingredients: ["ginger", "sugar", "water", "milk"],
};
const u = {
    username: "chai",
    password: 123,
};
let smallCup = {
    size: "200ml",
};
let bigCup = {
    size: "500ml",
    material: "steel", //defined new property in it, not of Cup type
};
smallCup = bigCup; //bare minimum property of smallcup fulfilled while assigning big cup so we can assign it and add new proprty
const plantObj = (update) => {
    console.log("updating...", update);
};
plantObj({ name: "aerica" });
plantObj({ isMaintained: true });
// we can also pass empty object in partial ex
plantObj({}); //but this will create problem
const placeOrder = (order) => {
    console.log(order);
};
placeOrder({
    name: "Nestle",
    quantity: 2,
});
const c = {
    name: "Lemon",
    price: 30,
};
//# sourceMappingURL=ch5_objects.js.map