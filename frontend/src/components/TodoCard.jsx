import "./TodoCard.css";

function TodoCard({ todo, onDelete, onToggle }) {
  return (
    <div className={`card ${todo.completed ? "done" : ""}`}>
      <div>
        <h2>📌 {todo.title}</h2>

        <p>{todo.description}</p>

        <span>
          {todo.completed ? "✅ Completed" : "⏳ Pending"}
        </span>
      </div>

      <div className="buttons">
        <button
          className="complete"
          onClick={() => onToggle(todo.id)}
        >
          {todo.completed ? "Undo" : "Complete"}
        </button>

        <button
          className="delete"
          onClick={() => onDelete(todo.id)}
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default TodoCard;