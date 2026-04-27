const fs = require("node:fs");

// console.log("starting");
// const content = fs.readFileSync("notes.txt", "utf-8");
// console.log(content);
// console.log("ending");

console.log("async start");
const content2 = fs.readFile("notes.txt", "utf-8", (err, data) => {
  if (err) throw err;
  console.log(data);
});
console.log("async end");

// async function display() {
//   try {
//     const data = await fs.readFile("fd.txt");
//     console.log(data);
//   } catch (err) {
//     console.error(`Hi: ${err.message}`);
//   }
// }

// display();
// display().then((data) => console.log(data), err => console.log(err));

const p = new Promise((resolve, reject) => {
  resolve(2);
  reject(new Error("Something went wrong!!!"));
});

p.then(
  (data) => console.log(data),
  (err) => console.log(`I am an error: ${err}`),
);
