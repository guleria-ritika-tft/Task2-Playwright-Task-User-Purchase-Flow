//1. Type Annotations and Inference in TypeScript

// Type inference: is when TypeScript automatically determines the type of a variable based on the value assigned to it, so we don’t need to explicitly annotate the type. Type inference actually prevents assigning any type later.
// let age = 25
// TypeScript infers age as number, so later this will give error:
// age = "hello" // ❌ error
// 👉 This shows inference gives type safety without writing types everywhere.

//Type Annotations = explicitly telling TypeScript the type.We rely on inference for simple variables, and annotations for functions, APIs, and complex data.

let a = 1; //Type Inference: automatically understood by compiler with the defined type of data
let b: number = 2; //Type Annotations = explicitly telling TypeScript the type.We rely on inference for simple variables, and annotations for functions, APIs, and complex data.
let c: string = "riya";
let d: boolean = true;
