// Functions
function sum(a: number, b: number) {
  return a + b;
}
console.log(sum(2, 3));

// function return data type
function divide(): number {
  return 1;
}

// void
function logs(): void {
  console.log("Order Ready!!!");
}

// optional ?
function news(data?: string) {
  return "dc";
}

// default valye
function news1(data: string = "world war") {}

function create(order: {
  chaiType: string;
  sugar: number;
  size: "small" | "large";
}): number {
  return 1;
}
