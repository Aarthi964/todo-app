# 📝 Todo Application

A full-stack Todo Application built using **React**, **Node.js**, and **Express.js**. The application allows users to create, view, update, delete, search, and manage todos through a clean and responsive user interface. Todo data is stored in a local JSON file and accessed through RESTful APIs.

---

## ✨ Features

### Core Features

* ✅ View all todos
* ✅ Add a new todo
* ✅ Delete a todo
* ✅ Mark todo as Completed/Pending
* ✅ View individual todo details
* ✅ RESTful API integration
* ✅ Responsive and user-friendly interface

### Extra Features

* 🔍 Search todos by title
* 🎯 Filter Completed and Pending todos
* 🗑️ Delete confirmation dialog
* 📭 Empty state message when no todos exist
* 🎨 Modern and attractive UI
* ⚡ Instant UI updates after CRUD operations

---

## 🛠 Tech Stack

### Frontend

* React
* Vite
* React Router DOM
* Axios
* CSS3

### Backend

* Node.js
* Express.js
* UUID

### Storage

* Local JSON File (`todos.json`)

---

## 📂 Project Structure

```text
todo-app
│
├── backend
│   ├── controllers
│   ├── data
│   │   └── todos.json
│   ├── models
│   ├── routes
│   ├── package.json
│   └── server.js
│
├── frontend
│   ├── src
│   │   ├── components
│   │   ├── pages
│   │   ├── services
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── main.jsx
│   │   └── index.css
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

---

## 🚀 Installation & Setup

### Clone the Repository

```bash
git clone https://github.com/Aarthi964/todo-app.git
cd todo-app
```

---

### Backend Setup

```bash
cd backend
npm install
npm start
```

Backend runs on:

```text
http://localhost:3000
```

---

### Frontend Setup

Open another terminal.

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on:

```text
http://localhost:5173
```

---

## 📡 REST API Endpoints

| Method | Endpoint     | Description              |
| ------ | ------------ | ------------------------ |
| GET    | `/todos`     | Retrieve all todos       |
| GET    | `/todos/:id` | Retrieve a specific todo |
| POST   | `/todos`     | Create a new todo        |
| PUT    | `/todos/:id` | Update an existing todo  |
| DELETE | `/todos/:id` | Delete a todo            |

---

## 📸 Application Screenshots

Add screenshots here before submission.



### Todo Details Page
![alt text](image.png)


---

## 🎯 Future Enhancements

* Edit existing todos
* Sort todos by title or status
* Due date support
* Priority levels
* Dark/Light mode
* Persistent database (MongoDB/MySQL)
* User authentication

---

## 👩‍💻 Author

**Aarthi Nagelli**

GitHub: https://github.com/Aarthi964
