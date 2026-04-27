const EventEmitter = require("events");
const eventEmitter = new EventEmitter();

// When emit() is called, it signals that an event has occurred.
// The .on() method listens for that event, and when it occurs, the registered callback function (event handler) executes.

//1. event listener
eventEmitter.on("greet", (username) => {
  console.log(`Hi ${username}`);
});
// multiple listeners (callable)
eventEmitter.on("greet", (username) => {
  console.log(`${username} learning node js`);
});

// Emit the event, can be invoked more than once
eventEmitter.emit("greet", "Ritika"); //both greet as listening to it
eventEmitter.emit("greet", "HanumanJi");

//2. Events invoked only once
eventEmitter.once("pushnotify", () => {
  console.log("This event will only run once");
});

// emit the event
eventEmitter.emit("pushnotify");
// eventEmitter.emit("pushnotify"); //will not be invoked

// 3. better way to code
const myListener = () => console.log("Hey! I am test listener");
eventEmitter.on("test", myListener);
eventEmitter.emit("test");
eventEmitter.emit("test");
eventEmitter.removeListener("test", myListener); //removing a listener
eventEmitter.emit("test"); //will not work bcz above removed the listener

// 4. want to check who all are listening to particular events
console.log(eventEmitter.listeners("test"));
console.log(eventEmitter.listeners("greet"));
