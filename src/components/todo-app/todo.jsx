import { useState } from "react";
import styles from "./todo.module.css";

export function Todo({ todo, onToggle, onEdit, onDelete }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);

  const handleSave = () => {
    if (!editText.trim()) return;
    onEdit(todo.id, editText);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditText(todo.text);
    setIsEditing(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleSave();
    if (e.key === "Escape") handleCancel();
  };

  return (
    <li className={`${styles.item} ${todo.complete ? styles.complete : ""}`}>
      <button
        className={`${styles.checkBtn} ${todo.complete ? styles.checked : ""}`}
        onClick={() => onToggle(todo.id)}
        aria-label={todo.complete ? "Marcar incompleta" : "Marcar completa"}
      >
        {todo.complete && <span className={styles.checkMark}>✓</span>}
      </button>

      <div className={styles.content}>
        {isEditing ? (
          <input
            className={styles.editInput}
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            onKeyDown={handleKeyDown}
            maxLength={120}
            autoFocus
          />
        ) : (
          <span className={styles.text}>{todo.text}</span>
        )}
      </div>

      <div className={styles.actions}>
        {isEditing ? (
          <>
            <button className={styles.btnSave} onClick={handleSave} title="Guardar (Enter)">
              ✓
            </button>
            <button className={styles.btnCancel} onClick={handleCancel} title="Cancelar (Esc)">
              ✕
            </button>
          </>
        ) : (
          <>
            <button
              className={styles.btnEdit}
              onClick={() => setIsEditing(true)}
              disabled={todo.complete}
              title="Editar"
            >
              ✏️
            </button>
            <button
              className={styles.btnDelete}
              onClick={() => onDelete(todo.id)}
              title="Eliminar"
            >
              🗑️
            </button>
          </>
        )}
      </div>
    </li>
  );
}
