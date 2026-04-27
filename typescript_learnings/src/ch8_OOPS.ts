// EX1
class Chai {
  flavour: string;
  price: number;

  constructor(flavour: string, price: number) {
    this.flavour = flavour;
    this.price = price;
  }
}

const c = new Chai("adrak", 20);

console.log(
  "------------------------ACCESS MODIFIERS-------------------------",
);

class Plant {
  public plant: string = "Aerica";
  private _secretFertilizer: string = "omnifox"; //private accessible in class only
  private _water = 1;
  #balance = 100;
  protected shopName: string = "Nursery"; //accessible within the class and inherited class only
  readonly capacity: number = 100; //readonly property
  static quantity = 4; //static

  constructor(capacity: number) {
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
  set water(value: number) {
    if (value > 2) throw new Error("Too much");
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
abstract class Drink {
  abstract make(): void;
}

class Party extends Drink {
  make(): void {
    console.log("made drink");
  }
}

abstract class High {
  abstract high(): void;
}
class LetsParty extends High {
  high(): void {
    throw new Error("Method not implemented.");
  }
}

// compostions
class Heater {
  heat() {}
}
class ChaiMaker {
  constructor(private heater: Heater) {}

  make() {
    this.heater.heat;
  }
}
