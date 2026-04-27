let tea: {
  name: string;
  price: number;
  isHot: boolean;
};
tea = {
  name: "elaichi",
  price: 20,
  isHot: true,
};

// Alias object of types
// Example1
type Tea = {
  name: string;
  price: number;
  ingredients: string[];
};

const adrakChai: Tea = {
  name: "adrak",
  price: 30,
  ingredients: ["ginger", "sugar", "water", "milk"],
};

// Example2
type User = {
  username: string;
  password: number;
};
const u: User = {
  username: "chai",
  password: 123,
};

// dug typing
type Cup = {
  size: string;
};

let smallCup: Cup = {
  size: "200ml",
};
let bigCup = {
  size: "500ml",
  material: "steel", //defined new property in it, not of Cup type
};

smallCup = bigCup; //bare minimum property of smallcup fulfilled while assigning big cup so we can assign it and add new proprty

// Split out data types
type Item = { name: string; quantity: number };
type Address = { street: string; pin: number };

type Order = {
  id: string;
  item: Item[];
  address: Address;
};

// Partial: if want to use some properties of types use partial, this way u dont need to use all properties
type Plant = {
  name: string;
  quantity: number;
  isMaintained: boolean;
};
const plantObj = (update: Partial<Plant>) => {
  console.log("updating...", update);
};
plantObj({ name: "aerica" });
plantObj({ isMaintained: true });
// we can also pass empty object in partial ex
plantObj({}); //but this will create problem

// Required: use all properties
type CoffeeOrder = {
  name?: string;
  quantity?: number;
};
const placeOrder = (order: Required<CoffeeOrder>) => {
  console.log(order);
};
placeOrder({
  name: "Nestle",
  quantity: 2,
});

// Pick: pick some properties not all
type Chai = {
  name: string;
  price: number;
  isHot: boolean;
  ingredients: string[];
};

type Info = Pick<Chai, "name" | "price">;

const c: Info = {
  name: "Lemon",
  price: 30,
};

// Omit
type PublicChai = Omit<Chai, "price">;
