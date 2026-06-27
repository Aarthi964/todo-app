import { useState } from "react";
import "./TodoForm.css";

function TodoForm({ onAdd }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const submit = (e) => {
    e.preventDefault();

    if (!title) return;

    onAdd({
      title,
      description,
    });

    setTitle("");
    setDescription("");
  };

  return (
    <form className="todo-form" onSubmit={submit}>
      <input
        placeholder="Todo Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <textarea
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <button>Add Todo</button>
    </form>
  );
}

export default TodoForm;