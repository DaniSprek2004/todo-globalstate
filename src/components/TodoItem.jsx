import React, { useState } from "react";
import "./TodoItem.css";

function TodoItem({ todo, onToggle, onDelete, onUpdate }) {
  const [isEditing, setIsEditing] = useState(false);
  const [draftText, setDraftText] = useState(todo.text);

  function handleSave(e) {
    e.preventDefault();
    const trimmed = draftText.trim();
    if (!trimmed) {
      // Optional: do not allow empty text, just reset
      setDraftText(todo.text);
      setIsEditing(false);
      return;
    }
    onUpdate(trimmed);
    setIsEditing(false);
  }

  function handleCancel() {
    setDraftText(todo.text);
    setIsEditing(false);
  }

  return (
    <li className="todo-item">
      <div className="todo-left">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={onToggle}
        />
        {isEditing ? (
          <form onSubmit={handleSave} className="todo-edit-form">
            <input
              className="todo-edit-input"
              value={draftText}
              onChange={(e) => setDraftText(e.target.value)}
              autoFocus
            />
          </form>
        ) : (
          <span
            className={
              "todo-text" + (todo.completed ? " todo-text--completed" : "")
            }
          >
            {todo.text}
          </span>
        )}
      </div>

      <div className="todo-actions">
        {isEditing ? (
          <>
            <button className="todo-btn" onClick={handleSave}>
              Save
            </button>
            <button className="todo-btn todo-btn--secondary" onClick={handleCancel}>
              Cancel
            </button>
          </>
        ) : (
          <>
            <button
              className="todo-btn"
              type="button"
              onClick={() => setIsEditing(true)}
            >
              Edit
            </button>
            <button
              className="todo-btn todo-btn--danger"
              type="button"
              onClick={onDelete}
            >
              Delete
            </button>
          </>
        )}
      </div>
    </li>
  );
}

export default TodoItem;
