import React, { useState } from "react";
import { useGlobalState, GlobalState } from "../GlobalState.jsx";
import TodoItem from "../components/TodoItem.jsx";

function TodoPage() {
  const { todos = [] } = useGlobalState();
  const [newText, setNewText] = useState("");
  const [error, setError] = useState(""); // NEW

  function handleAdd(e) {
    e.preventDefault();
    const trimmed = newText.trim();

    if (!trimmed) {
      setError("Please type a task before adding."); // NEW
      return;
    }

    const newTodo = {
      id: Date.now(),
      text: trimmed,
      completed: false
    };

    GlobalState.set({
      todos: [...todos, newTodo]
    });

    setNewText("");
    setError(""); // clear error once it succeeds
  }

  function handleToggle(id) {
    const updated = todos.map((t) =>
      t.id === id ? { ...t, completed: !t.completed } : t
    );
    GlobalState.set({ todos: updated });
  }

  function handleDelete(id) {
    const updated = todos.filter((t) => t.id !== id);
    GlobalState.set({ todos: updated });
  }

  function handleUpdate(id, newText) {
    const updated = todos.map((t) =>
      t.id === id ? { ...t, text: newText } : t
    );
    GlobalState.set({ todos: updated });
  }

  return (
    <section className="page">
      <h1>TODO List</h1>

      <form className="todo-form" onSubmit={handleAdd}>
        <input
          className="todo-input"
          type="text"
          placeholder="Add a new task..."
          value={newText}
          onChange={(e) => {
            setNewText(e.target.value);
            if (error) setError(""); // clear error while typing
          }}
        />
        <button className="todo-add-btn" type="submit">
          Add
        </button>
      </form>

      {/* Small error message under the form */}
      {error && <p className="todo-error">{error}</p>}

      {todos.length === 0 ? (
        <p>No items yet. Add your first task above ✨</p>
      ) : (
        <ul className="todo-list">
          {todos.map((todo) => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onToggle={() => handleToggle(todo.id)}
              onDelete={() => handleDelete(todo.id)}
              onUpdate={(text) => handleUpdate(todo.id, text)}
            />
          ))}
        </ul>
      )}
    </section>
  );
}

export default TodoPage;
