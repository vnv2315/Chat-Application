# Simple Realtime Chat App

A lightweight realtime chat application built using Node.js, Express, and Socket.IO.

This project demonstrates the core concepts of realtime communication using WebSockets and event-driven architecture.

---

# 🚀 Features

* Realtime messaging using Socket.IO
* Multiple users can chat simultaneously
* Event-driven communication
* Simple and clean UI
* Lightweight backend using Express
* Built with modern ES Modules syntax

---

# 🛠️ Tech Stack

## Backend

* Node.js
* Express.js
* Socket.IO
* HTTP module

## Frontend

* HTML
* CSS
* Vanilla JavaScript

---

# 📁 Project Structure

```text
simple-chat-app/
│
├── public/
│   └── index.html
│
├── index.js
├── package.json
```

---

# ⚙️ Installation & Setup

## 1. Clone the Repository

```bash
git clone https://github.com/vnv2315/Chat-Application.git
cd Chat-Application
```

---

## 2. Initialize Project

```bash
npm init -y
```

---

## 3. Install Dependencies

```bash
npm install express socket.io
```

---

## 4. Enable ES Modules

Add this inside package.json:

```json
"type": "module"
```

---

# ▶️ Run the Server

```bash
node index.js
```

Server will run on:

```text
http://localhost:3000
```

---

# 💬 How It Works

## Backend Flow

* Express creates the application server
* The HTTP module creates a server instance
* Socket.IO attaches to the HTTP server
* The server listens for realtime events from clients
* Messages are broadcasted to all connected users using `io.emit()`

---

## Frontend Flow

* User enters a message
* Client emits a `user-message` event
* Server receives the event
* Server broadcasts message to all users
* Clients listen for the broadcasted event and display messages instantly

---

# 🔌 Socket.IO Events

## Client → Server

### user-message

Sends a message from the client to the server.

```javascript
socket.emit("user-message", message);
```

---

## Server → Client

### message

Broadcasts messages to all connected users.

```javascript
io.emit("message", message);
```

---

# 📚 Concepts Demonstrated

* Realtime communication
* WebSockets
* Event-driven programming
* Express server integration
* HTTP server creation
* Broadcasting events
* Client-server communication
* Socket connections and disconnections

---

# 📈 Future Improvements

Possible future enhancements:

* Add usernames
* Add timestamps
* Typing indicator
* Online users list
* Chat rooms
* Message persistence using MongoDB
* Authentication using JWT
* Responsive UI improvements

---

# 🎯 Learning Goals

This project focuses on understanding:

* How Socket.IO works internally
* Realtime event communication
* Server-client event flow
* Broadcasting data to multiple users
* Integrating Socket.IO with Express

---

# 📄 License

This project is licensed under the MIT License.
