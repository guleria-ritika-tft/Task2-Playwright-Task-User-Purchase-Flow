// Generics are templates , make code resuable
// we can make GENERIC TYPES AND GENERIC INTERFACE
// used in API Response, form states

// EX1
function shop<T>(item: T): T[] {
  return [item];
}

shop("Bangles");
shop(3);
shop({ pots: 2 });

// EX2
function pair<A, B>(a: A, b: B): [A, B] {
  return [a, b];
}

pair("pizza", "coke");
pair(20, { name: "Riya" });
pair(4, 2);

// GENERIC INTERFACE- partial, pick, omit Partial<T>
interface Box<T> {
  content: T;
}
const square: Box<string> = {
  content: "SQUARE BOX",
};

const shape: Box<number> = {
  content: 1,
};

// APIS
interface APIPromise<T> {
  status: number;
  data: T;
}

const result: APIPromise<{ obj: string }> = {
  status: 200,
  data: { obj: "riya" },
};
