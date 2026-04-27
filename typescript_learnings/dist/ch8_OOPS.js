"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// EX1
class Chai {
    flavour;
    price;
    constructor(flavour, price) {
        this.flavour = flavour;
        this.price = price;
    }
}
const c = new Chai("adrak", 20);
console.log("------------------------ACCESS MODIFIERS-------------------------");
class Plant {
    plant = "Aerica";
    _secretFertilizer = "omnifox"; //private accessible in class only
    _water = 1;
    #balance = 100;
    shopName = "Nursery"; //accessible within the class and inherited class only
    capacity = 100; //readonly property
    static quantity = 4; //static
    constructor(capacity) {
        this.capacity = capacity;
    }
    reveal() {
        return this._secretFertilizer; //accessible using method
    }
    getBalance() {
        return this.#balance;
    }
    //Controlled gates ie getters and setters: when we cant access private values direclty we use getters and setters
    get water() {
        return this._water;
    }
    set water(value) {
        if (value > 2)
            throw new Error("Too much");
        this._water = value;
    }
}
const obj = new Plant(100);
obj.reveal();
obj.water = 3; //setter //setting value
console.log(obj.water); //getter //accessing it
console.log(Plant.quantity); //accessing static using classname
// protected accessible in child
class Shop extends Plant {
    getShopName() {
        return this.shopName;
    }
}
// abstract classes: we dont want to create objects from such classes
//we write no implementation on it, just write which all methods and properties must be there
class Drink {
}
class Party extends Drink {
    make() {
        console.log("made drink");
    }
}
class High {
}
class LetsParty extends High {
    high() {
        throw new Error("Method not implemented.");
    }
}
// compostions
class Heater {
    heat() { }
}
class ChaiMaker {
    heater;
    constructor(heater) {
        this.heater = heater;
    }
    make() {
        this.heater.heat;
    }
}
//# sourceMappingURL=ch8_OOPS.js.map