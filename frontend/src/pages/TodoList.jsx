import { useEffect, useState } from "react";
import API from "../services/api";
import TodoForm from "../components/TodoForm";
import TodoCard from "../components/TodoCard";
import "../App.css";

function TodoList() {
  const [todos, setTodos] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  const loadTodos = async () => {
    try {
      const res = await API.get("/todos");
      setTodos(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    async function fetchTodos() {
      try {
        const res = await API.get("/todos");
        setTodos(res.data);
      } catch (err) {
        console.error(err);
      }
    }
  
    fetchTodos();
  }, []);

  const addTodo = async (todo) => {
    try {
      await API.post("/todos", todo);
      loadTodos();
    } catch (err) {
      console.error(err);
    }
  };

  const deleteTodo = async (id) => {
    if (window.confirm("Are you sure you want to delete this todo?")) {
      try {
        await API.delete(`/todos/${id}`);
        loadTodos();
      } catch (err) {
        console.error(err);
      }
    }
  };

  const toggleTodo = async (id) => {
    try {
      const todo = todos.find((t) => t.id === id);

      await API.put(`/todos/${id}`, {
        ...todo,
        completed: !todo.completed,
      });

      loadTodos();
    } catch (err) {
      console.error(err);
    }
  };

  const filteredTodos = todos
    .filter((todo) => {
      if (filter === "completed") return todo.completed;
      if (filter === "pending") return !todo.completed;
      return true;
    })
    .filter((todo) =>
      todo.title.toLowerCase().includes(search.toLowerCase())
    );

  return (
    <div className="app">
      <h1>📝 My Todo Manager</h1>

      <input
        className="search-box"
        type="text"
        placeholder="🔍 Search todos..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="filters">
        <button
          className={filter === "all" ? "active" : ""}
          onClick={() => setFilter("all")}
        >
          All
        </button>

        <button
          className={filter === "pending" ? "active" : ""}
          onClick={() => setFilter("pending")}
        >
          Pending
        </button>

        <button
          className={filter === "completed" ? "active" : ""}
          onClick={() => setFilter("completed")}
        >
          Completed
        </button>
      </div>

      <div className="stats">
        <div>
          <h3>{todos.length}</h3>
          <p>Total</p>
        </div>

        <div>
          <h3>{todos.filter((t) => t.completed).length}</h3>
          <p>Completed</p>
        </div>

        <div>
          <h3>{todos.filter((t) => !t.completed).length}</h3>
          <p>Pending</p>
        </div>
      </div>

      <TodoForm onAdd={addTodo} />

      {filteredTodos.length === 0 ? (
        <div className="empty">
          <h2>📭 No Todos Found</h2>
          <p>Add a new task or change your search/filter.</p>
        </div>
      ) : (
        filteredTodos.map((todo) => (
          <TodoCard
            key={todo.id}
            todo={todo}
            onDelete={deleteTodo}
            onToggle={toggleTodo}
          />
        ))
      )}
    </div>
  );
}

export default TodoList;