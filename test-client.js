const { io } = require("socket.io-client");
const readline = require("readline");

const socket = io("http://localhost:5001");

const username = process.argv[2] || "User";
const room = "general";

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

socket.on("connect", () => {
    console.log(`Connected as ${username}`);
    console.log("Socket ID:", socket.id);

    socket.emit("joinRoom", room);

    console.log(`Joined room: ${room}`);
    console.log("Type your message below:");
});

socket.on("receiveMessage", (data) => {
    console.log(`\n${data.username}: ${data.message}`);
});

rl.on("line", (message) => {
    if (message.trim()) {
        socket.emit("sendMessage", {
            room,
            username,
            message
        });
    }
});

socket.on("connect_error", (error) => {
    console.log("Connection error:", error.message);
});