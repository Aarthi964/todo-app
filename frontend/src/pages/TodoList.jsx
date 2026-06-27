import { useEffect, useState } from "react";
import API from "../services/api";
import TodoForm from "../components/TodoForm";
import TodoCard from "../components/TodoCard";
import "../App.css";

function TodoList() {
  const [todos, setTodos] = useState([]);

  // Load all todos
  const loadTodos = async () => {
    try {
      const res = await API.get("/todos");
      setTodos(res.data);
    } catch (err) {
      console.error("Error loading todos:", err);
    }
  };

  // Load todos when component mounts
  useEffect(() => {
    const fetchTodos = async () => {
      await loadTodos();
    };

    fetchTodos();
  }, []);

  // Add new todo
  const addTodo = async (todo) => {
    try {
      await API.post("/todos", todo);
      loadTodos();
    } catch (err) {
      console.error("Error adding todo:", err);
    }
  };

  // Delete todo
  const deleteTodo = async (id) => {
    try {
      await API.delete(`/todos/${id}`);
      loadTodos();
    } catch (err) {
      console.error("Error deleting todo:", err);
    }
  };

  // Toggle completed status
  const toggleTodo = async (id) => {
    try {
      const todo = todos.find((t) => t.id === id);

      await API.put(`/todos/${id}`, {
        ...todo,
        completed: !todo.completed,
      });

      loadTodos();
    } catch (err) {
      console.error("Error updating todo:", err);
    }
  };

  return (
    <div className="app">
      <h1>📝 Todo Application</h1>

      <TodoForm onAdd={addTodo} />

      {todos.length === 0 ? (
        <p
          style={{
            textAlign: "center",
            marginTop: "20px",
            color: "#666",
          }}
        >
          No Todos Found
        </p>
      ) : (
        todos.map((todo) => (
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