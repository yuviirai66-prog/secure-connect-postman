const EventEmitter = require("events");

// Create EventEmitter object
const eventEmitter = new EventEmitter();

// Create event listener
eventEmitter.on("userRegistered", (username) => {
    console.log(`New user registered: ${username}`);
});

// Another event listener
eventEmitter.on("userLogin", (username) => {
    console.log(`${username} logged in successfully!`);
});

// Create and emit events
eventEmitter.emit("userRegistered", "Divya");

eventEmitter.emit("userLogin", "Divya");

// One-time event listener
eventEmitter.once("logout", (username) => {
    console.log(`${username} logged out successfully!`);
});

eventEmitter.emit("logout", "Divya");

console.log("EventEmitter execution completed!");