const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const setupChat = require("./socket/chat");
const authMiddleware = require("./middleware/authMiddleware");
const roleMiddleware = require("./middleware/roleMiddleware");
const adminRoutes = require("./routes/adminRoutes");
const userRoutes = require("./routes/userRoutes");

require("dotenv").config();

const { connectDB, getDB } = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const noteRoutes = require("./routes/noteRoutes");

const app = express();
const server = http.createServer(app);

// Socket.IO setup
const io = new Server(server, {
    cors: {
        origin: "*"
    }
});

// Middleware
app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/users", userRoutes);
app.use("/api/notes", noteRoutes);
// Home route
app.get("/", (req, res) => {
    res.send("Welcome to Secure Connect Platform!");
});

// Test API
app.get("/api/test", (req, res) => {
    res.status(200).json({
        message: "Backend is working successfully!"
    });
});

// MongoDB test route
app.get("/api/db-test", async (req, res) => {
    try {
        await getDB().command({ ping: 1 });

        res.status(200).json({
            message: "MongoDB is connected successfully!"
        });
    } catch (error) {
        res.status(500).json({
            message: "Database test failed",
            error: error.message
        });
    }
});

// Socket connection
setupChat(io);


// Start server after MongoDB connection
const PORT = process.env.PORT || 5001;

const startServer = async () => {
    try {
        await connectDB();

        server.listen(PORT, () => {
            console.log(`Server running on http://localhost:${PORT}`);
        });
    } catch (error) {
        console.error("Server startup failed:", error.message);
        process.exit(1);
    }
};


app.get("/api/profile", authMiddleware, (req, res) => {
    res.json({
        message: "Welcome to your profile!",
        user: req.user
    });
});

// Admin-only API
app.get(
    "/api/admin",
    authMiddleware,
    roleMiddleware("admin"),
    (req, res) => {
        res.status(200).json({
            message: "Welcome Admin! You have full access.",
            user: req.user
        });
    }
);

startServer();