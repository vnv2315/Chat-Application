import express from "express";
import http from "http";
import { Server } from "socket.io";
import path from "path";
import { fileURLToPath } from "url";

const app = express();

// Needed because __dirname doesn't exist in ES modules 
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);


const server = http.createServer(app);

// Attach Socket.IO 
const io = new Server(server);

// Serve frontend 
app.use(express.static(path.join(__dirname, "public")));

// Socket connection 
io.on("connection", (socket) => {
  console.log("User connected");

  // Listen for user messages
  socket.on("user-message", (message) => {

    // Broadcast to all users
    io.emit("message", message);
  });

  socket.on("disconnect", () => {
    console.log("User disconnected");
  });
});



const PORT = 3000;
server.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
