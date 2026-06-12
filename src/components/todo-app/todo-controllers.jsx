import styles from "./todo-controllers.module.css";

export function TodoControllers({ task, setTask, addTodo }) {
  const handleKeyDown = (e) => {
    if (e.key === "Enter") addTodo();
  };

  return (
    <div className={styles.form}>
      <input
        className={styles.input}
        type="text"
        value={task}
        onChange={(e) => setTask(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="¿Qué necesitas hacer?"
        maxLength={120}
      />
      <button className={styles.btn} onClick={addTodo} disabled={!task.trim()}>
        <span>+</span> Agregar
      </button>
    </div>
  );
}
