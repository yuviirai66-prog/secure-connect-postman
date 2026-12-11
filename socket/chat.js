const setupChat = (io) => {

    io.on("connection", (socket) => {

        console.log("User connected:", socket.id);

        // Join Room
        socket.on("joinRoom", (room) => {
            socket.join(room);

            console.log(`User joined room: ${room}`);
        });

        // Send Message
        socket.on("sendMessage", (data) => {

            const { room, message, username } = data;

            io.to(room).emit("receiveMessage", {
                username,
                message,
                time: new Date()
            });

        });

        // Disconnect
        socket.on("disconnect", () => {
            console.log("User disconnected:", socket.id);
        });

    });

};

module.exports = setupChat;