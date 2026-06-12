import { Todo } from "./todo";
import { useTodo } from "./hooks/use-todo";
import { TodoControllers } from "./todo-controllers";
import styles from "./todo-app.module.css";

export function TodoApp() {
  const { task, setTask, addTodo, todos, noTodos, toggleTodo, editTodo, deleteTodo } = useTodo();

  const completed = todos.filter((t) => t.complete).length;

  return (
    <div className={styles.wrapper}>
      <div className={styles.card}>
        <header className={styles.header}>
          <h1 className={styles.title}>📋 Mis Tareas</h1>
          {!noTodos && (
            <span className={styles.badge}>
              {completed}/{todos.length} completadas
            </span>
          )}
        </header>

        <TodoControllers task={task} addTodo={addTodo} setTask={setTask} />

        {noTodos ? (
          <div className={styles.empty}>
            <span className={styles.emptyIcon}>🗒️</span>
            <p>No tienes tareas aún. ¡Agrega una!</p>
          </div>
        ) : (
          <ul className={styles.list}>
            {todos.map((todo) => (
              <Todo
                key={todo.id}
                todo={todo}
                onToggle={toggleTodo}
                onEdit={editTodo}
                onDelete={deleteTodo}
              />
            ))}
          </ul>
        )}

        {!noTodos && (
          <footer className={styles.footer}>
            {todos.filter((t) => t.complete).length > 0 && (
              <p className={styles.footerText}>
                ✅ {completed} tarea{completed !== 1 ? "s" : ""} completada{completed !== 1 ? "s" : ""}
              </p>
            )}
          </footer>
        )}
      </div>
    </div>
  );
}
