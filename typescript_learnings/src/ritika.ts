// import { add } from "./surbhi";

// console.log(add(1, 2));

// function isAdult(age: number): boolean {
//   if (age >= 18) return true;
//   else return false;
// }

// console.log(isAdult(12));
// console.log(isAdult(19));

// function apiData(data: string | number, statusCode?: number): string {
//   //statusCode: number | undefined
//   if (typeof data === "string") {
//     return statusCode
//       ? `${data.length}, status: ${statusCode}`
//       : `${data.length}`;
//   }
//   if (typeof data === "number") {
//     return `${data}`;
//   }
//   return "type mismatch";
// }

// console.log(apiData("hey"));
// console.log(apiData("hi surbhi", 200));

// class User {
//   public fullName: string;
//   private email: string;

//   constructor(fullName: string, email: string) {
//     this.fullName = fullName;
//     this.email = email;
//   }

//   describe() {
//     return `Hi, My name is ${this.fullName} with email id: ${this.email} `;
//   }
// }

// const u = new User("Surbhi", "tft.com");
// console.log(u.describe());

// function shapes<T>(value: T): T {
//   return value;
// }

// console.log(shapes("sqaure"));
// console.log(shapes(1));

// let a: unknown;
// function add(a: number |) {
//   if (typeof a === "number") {
//     return a;
//   }

// }

// console.log(add("hi"));
// console.log(add(2));

// function generateResult(data:'Success' | 'Failed' | 'Error'  ) {
//     if(data === 'Success'){
//         return 'Success';
//     }
//     if(data === 'Error'){
//         return 'Error';
//     }
//     if(data === 'Failed'){
//         return 'Failed';
//     }
//     exhaustiveCheck(data);
// }

// function exhaustiveCheck(a: never): never{
//     throw new Error('Not exist');
// }

// // excess property checks

// type User = {
//     name: string;
//     age : number;
// }

// const o: User = {
//     name: 'surbi'
// } as User;

// interface Plant {
//   plantTye: string;
//   quanity: number;
//   maintained(): void;
// }
// class AericaPalm implements Plant {
//   plantTye: string = "aerica";
//   quanity: number = 2;

//   maintained(): void {
//     console.log("Maintaining it on weekly level");
//   }
// }

// const ans = new AericaPalm();
// console.log(ans.plantTye, ans.quanity);
// ans.maintained();
