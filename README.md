# 🔐 Secure Connect Platform

### A Secure Backend System with Authentication, Authorization, Note Management & Real-Time Communication

<p align="center">
  <strong>Built with Node.js • Express.js • MongoDB • Socket.IO</strong>
</p>

---

## 📌 Overview

**Secure Connect Platform** is a backend application designed to provide secure user authentication, role-based access control, personal note management, and real-time communication.

The project demonstrates the implementation of essential backend development concepts, including RESTful APIs, password hashing, JSON Web Token (JWT) authentication, MongoDB database integration, real-time messaging using Socket.IO, and event-driven programming using Node.js EventEmitter.

It focuses on building a secure, modular, and scalable backend architecture while following practical backend development principles.

---

## ✨ Key Features

### 🔑 1. User Authentication
- User registration and login.
- Secure password hashing using bcrypt.
- JWT-based authentication.
- Token-based access to protected routes.

### 🛡️ 2. Role-Based Authorization
- Different access permissions for users and administrators.
- Protected admin-only routes.
- Middleware-based authorization.
- Access restriction based on user roles.

### 📝 3. Notes Management (CRUD)
Complete note management functionality:

- **Create:** Create personal notes.
- **Read:** Retrieve notes belonging to the authenticated user.
- **Update:** Modify existing notes.
- **Delete:** Delete notes securely.

Each note is associated with its respective user to prevent unauthorized access.

### 💬 4. Real-Time Communication
Implemented using Socket.IO.

- Real-time message transmission.
- Multiple client connections.
- Room-based communication.
- Instant message broadcasting.
- Connection and disconnection handling.

### ⚡ 5. Event-Driven Programming
Implemented using Node.js EventEmitter.

- Custom event creation.
- Event listeners using `.on()`.
- Event triggering using `.emit()`.
- One-time event handling using `.once()`.

---

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime environment |
| Express.js | Backend web framework |
| MongoDB | NoSQL database |
| Socket.IO | Real-time communication |
| JWT | Authentication and authorization |
| bcrypt | Secure password hashing |
| Nodemon | Automatic server restarting |
| Postman | API development and testing |
| JavaScript | Backend programming language |

---

## 📂 Project Structure

```text
secure-connect-postman/
│
├── config/
│   └── db.js
│
├── controllers/
│   ├── authController.js
│   └── noteController.js
│
├── middleware/
│   ├── authMiddleware.js
│   └── roleMiddleware.js
│
├── models/
│   └── Note.js
│
├── routes/
│   ├── authRoutes.js
│   ├── adminRoutes.js
│   ├── userRoutes.js
│   └── noteRoutes.js
│
├── socket/
│   └── chat.js
│
├── eventEmitter.js
├── test-client.js
├── server.js
├── package.json
├── package-lock.json
├── .env
└── .gitignore
```

---

## ⚙️ Installation & Setup

Follow these steps to run the project locally.

### Prerequisites

Make sure you have installed:

- Node.js
- npm (Node Package Manager)
- MongoDB Atlas account or a local MongoDB instance
- Postman (for API testing)

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to the Project Directory

```bash
cd secure-connect-postman
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the root directory.

Add the following variables:

```env
PORT=5001
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Replace the placeholder values with your actual MongoDB connection string and a strong JWT secret.

**Security Note:** Never share or upload your `.env` file or database credentials to GitHub.

### 5. Start the Development Server

```bash
npm run dev
```

Expected output:

```text
MongoDB Connected Successfully!
Server running on http://localhost:5001
```

The backend server will now be available at:

```text
http://localhost:5001
```

---

## 🔗 API Endpoints

Base URL:

```text
http://localhost:5001
```

### Authentication APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/signup` | Register a new user |
| POST | `/api/auth/login` | Authenticate an existing user |

### User APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/users` | User-related operations |
| GET | `/api/profile` | Access authenticated user profile |

### Admin APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/admin` | Access admin-protected functionality |

### Notes APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/notes` | Create a new note |
| GET | `/api/notes` | Retrieve user notes |
| PUT | `/api/notes/:id` | Update an existing note |
| DELETE | `/api/notes/:id` | Delete a note |

**Note:** Protected endpoints require a valid JWT access token.

---

## 🔐 Authentication Workflow

The application follows a token-based authentication mechanism.

1. A user registers using the signup API.
2. The password is hashed using bcrypt before storage.
3. The user logs in using registered credentials.
4. The server verifies the password.
5. A JWT token is generated after successful authentication.
6. The client sends the token in the Authorization header.
7. Authentication middleware verifies the token.
8. Role-based middleware checks permissions for restricted resources.

### Authorization Header

```text