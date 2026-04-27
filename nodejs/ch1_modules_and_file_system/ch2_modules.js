// Modules: A collection of code that provide us functionality.
// integrated terminal ctrl + ` : node modules.js
// BUILT IN MODULE:

// 1. FILE SYSTEM(FS) MODULE
// const fs = require("fs"); //built in module
// console.log(fs); //gives all the functioons that are exposed help us to manage files
// const content = fs.readFileSync("notes.txt", "utf-8");
// console.log(content);

console.log("Starting......");

// [Sync] => Blocking
// const fs = require("node:fs"); //inbuilt fs not 3rd party
// const content = fs.readFileSync("notes.txt", "utf-8");
// console.log(content);

// [Async] => Non Blocking
const fs = require("node:fs"); //inbuilt fs not 3rd party
const content = fs.readFile("notes.txt", "utf-8", function (error, data) {
  if (error) console.log(error);
  else console.log(`Content: ${data}`);
});
console.log(content);

// fs.writeFileSync("copy.txt", content, "utf-8"); //override content
// fs.appendFileSync("copy.txt", "\n\nheyyyyyy", "utf-8"); //append content

// fs.mkdirSync("games/xyz/study", { recursive: true });
// fs.rmdirSync("games/xyz/study");
// fs.rmdirSync("games/xyz");
// fs.rmdirSync("games");
// fs.unlinkSync("copy.txt");

console.log("Ending....");
