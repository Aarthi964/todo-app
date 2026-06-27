# 📝 Todo Application

A full-stack Todo Application built using **React**, **Node.js**, and **Express.js** with data stored in a local JSON file.

---

## 📌 Features

- View all todos
- Add new todos
- Delete todos
- Mark todos as completed/pending
- View individual todo details
- RESTful API integration
- Responsive and modern user interface

---

## 🛠 Tech Stack

### Frontend
- React
- Vite
- Axios
- React Router DOM
- CSS3

### Backend
- Node.js
- Express.js
- UUID

### Database
- JSON File (`todos.json`)

---

## 📂 Project Structure

```
todo-app
│
├── backend
│   ├── controllers
│   ├── routes
│   ├── models
│   ├── data
│   └── server.js
│
├── frontend
│   ├── src
│   │   ├── components
│   │   ├── pages
│   │   ├── services
│   │   └── App.jsx
│   └── package.json
│
└── README.md
```

---

## 🚀 Installation

### Clone Repository

```bash
git clone https://github.com/Aarthi964/todo-app.git
```

### Backend

```bash
cd backend
npm install
npm start
```

Runs on

```
http://localhost:3000
```

---

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Runs on

```
http://localhost:5173
```

---

## 📡 API Endpoints

| Method | Endpoint | Description |
|---------|----------|-------------|
| GET | /todos | Get all todos |
| GET | /todos/:id | Get todo by ID |
| POST | /todos | Create a todo |
| PUT | /todos/:id | Update a todo |
| DELETE | /todos/:id | Delete a todo |

---

## 📸 Application

- Add Todo
- Delete Todo
- Toggle Complete
- View Todo Details

---

## 👩‍💻 Author

**Aarthi Nagelli**

GitHub: https://github.com/Aarthi964