// A buffer in Node.js is a temporary memory area used to store binary data while it is being transferred or processed. Node uses buffers because it works with streams and handles data in chunks instead of loading everything at once.
// Buffer = temporary memory to store raw binary data

// UTF-8 is a character encoding used to convert text into bytes and bytes back into readable text.
// Node.js uses UTF-8 when working with buffers, files, and network data.

// A Buffer is a temporary memory area used to store raw binary data.
// Node receives data in binary chunks, stores it in a buffer, and then we can convert it to human-readable form if needed.

const { Buffer } = require("node:buffer");

const buf = Buffer.alloc(4); //want to use 4 bytes of the memory
console.log(buf);
console.log(buf[1]);
buf.write("Hey");
console.log(buf);
console.log(buf.toString());

const buf1 = Buffer.from("Hello Ritika");
console.log(buf1);
console.log(buf1.toString());
buf1[0] = 0x4a;
console.log(buf1.toString());
console.log(buf1.toString("utf-8", 0, 4)); //start and end value

const buf2 = Buffer.allocUnsafe(10); //not clean the memory (might have some garbage value)
console.log(buf2);

const b1 = Buffer.from("Hey");
const b2 = Buffer.from("Ritika");
const merge = Buffer.concat([b1, b2]);
console.log(merge.toString());
console.log(merge.length);
