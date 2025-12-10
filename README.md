# User & Todo Management API

A clean and production-grade REST API built for interviews, assignments, and real projects. It supports user authentication, personal todo management, pagination, error handling, MongoDB database connectivity, and Docker deployment.

---

# 🚀 Features

* **User Authentication** (Register/Login)
* **Password Hashing in Users Collection**
* **JWT-based Authorization**
* **User Profile Endpoint**
* **Todo CRUD for logged‑in users only**
* **Pagination support**
* **Secure password hashing (bcrypt)**
* **Rate Limiting for Auth routes**
* **Error handling middleware**
* **Environment variable configuration**
* **Dockerfile included**
* **MVC folder structure**

---

# 📦 Tech Stack

* **Node.js** + **Express.js**
* **MongoDB** + **Mongoose**
* **JWT** for authentication
* **bcrypt** for password hashing
* **Helmet + CORS** for security
* **Express Rate Limit**
* **Docker** for containerization

---

# 🛠 Folder Structure

```
user-todo-api/
├─ config/
├─ controllers/
├─ middleware/
├─ models/
├─ routes/
├─ utils/
├─ app.js
├─ package.json
├─ Dockerfile
└─ .env.example
```

---

# 🧩 Environment Setup (`.env`)

First create a `.env` file in project root:

```
PORT=5000
MONGO_URI=mongodb://localhost:27017/your_created_db_name
JWT_SECRET=your_secure_jwt_secret
JWT_EXPIRY=7d
RATE_LIMIT_WINDOW_MINUTES=15
RATE_LIMIT_MAX=10
```

To simulate creation in Linux/macOS:

```
touch .env
nano .env
```

To simulate creation in Windows PowerShell:

```
ni .env
notepad .env
```

---

# ▶️ Running the Project

Install dependencies:

```
npm install
```

Start MongoDB locally or use MongoDB Atlas.

Run the server:

```
npm run dev   # development
npm start     # production
```

API base URL:

```
http://localhost:5000/api
```

---

# 📌 API Endpoints Reference

## 👤 AUTH MODULE

### 1️⃣ Register User

**POST** `/api/auth/register`

#### Request Body

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "Password123"
}
```

#### Response

```json
{
  "token": "<jwt-token>"
}
```

---

### 2️⃣ Login User

**POST** `/api/auth/login`

#### Request Body

```json
{
  "email": "john@example.com",
  "password": "Password123"
}
```

#### Response

```json
{
  "token": "<jwt-token>"
}
```

---

## 👨‍💻 USER MODULE

### Get Profile

**GET** `/api/user/profile`

Requires header:

```
Authorization: Bearer <token>
```

#### Response

```json
{
  "name": "John Doe",
  "email": "john@example.com"
}
```

---

# 📝 TODO MODULE

All Todo routes require:

```
Authorization: Bearer <token>
```

---

### 1️⃣ Create Todo

**POST** `/api/todos`

#### Request Body

```json
{
  "title": "Buy groceries",
  "description": "Milk, Bread, Eggs"
}
```

#### Response

```json
{
  "_id": "65a01234567890",
  "user": "659ff1234abcd",
  "title": "Buy groceries",
  "description": "Milk, Bread, Eggs",
  "status": "pending",
  "createdAt": "2025-01-19"
}
```

---

### 2️⃣ Get All Todos (with Pagination)

**GET** `/api/todos?page=1&limit=10`

#### Response

```json
{
  "meta": {
    "total": 15,
    "page": 1,
    "limit": 10
  },
  "data": [
    {
      "_id": "65a01234567890",
      "title": "Buy groceries",
      "status": "pending"
    }
  ]
}
```

---

### 3️⃣ Update Todo Status

**PATCH** `/api/todos/:id`

#### Request Body

```json
{
  "status": "completed"
}
```

#### Response

```json
{
  "_id": "65a01234567890",
  "status": "completed"
}
```

---

### 4️⃣ Delete Todo

**DELETE** `/api/todos/:id`

#### Response

```json
{
  "message": "Todo deleted"
}
```

---

# 🐳 Docker Usage

Build docker image:

```
docker build -t todo-app-server .
```

Run the container:
make sure you have created .env file as above.
```
docker run -p 5000:5000 --env-file .env todo-app-server
```


# 💬 Notes for Interviewers / Reviewers

* Follows MVC folder structure
* Proper middleware usage (auth, errors, rate limiting)
* Secure password handling
* JWT authentication with expiry
* Clean pagination implementation
* Production‑ready configuration via `.env`

---

# 📄 License

MIT — Feel free to use for interviews or production.
