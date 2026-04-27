const fs = require("node:fs");
const path = require("node:path");
const os = require("os");

// console.log(fs);

// Blocking => sync
// const content = fs.readFileSync("notes.txt", "utf-8");
// console.log(content);

// Non Blocking => asyync
// console.log("Starting....");
// const content2 = fs.readFile("notes.txt", "utf8", function (err, data) {
//   if (err) console.log(err);
//   else console.log(`${data}`);
// });
// console.log(content2);
// console.log("ending...");

// fs.writeFileSync("logs.txt", content2, "utf-8");
// fs.unlinkSync("logs.txt");
// fs.mkdirSync("folder/xyz/a", { recursive: true });
// fs.rmdirSync("folder/xyz/a");
// fs.rmdirSync("folder/xyz");
// fs.rmdirSync("folder");

// Path module = A helper that builds and reads file addresses safely across Windows, Mac, and Linux.
console.log(path.basename(__filename));
console.log(path.dirname(__filename));
console.log(path.extname(__filename));
console.log(path.join(__dirname, "files", "demo.txt"));
// path.join() is used to safely create file paths by joining directory and file names so the code works on Windows, Mac, and Linux.

console.log(os.platform());
// console.log(os.cpus.length());
// console.log(os.freemem());

// ASYNC OPERATION OF EVENT QUAUR PERFORMS IN THREAD POOL AND SYNC PERFORMED BY EVENT LOPP
