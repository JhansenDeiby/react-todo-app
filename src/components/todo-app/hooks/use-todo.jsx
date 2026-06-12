import { useState } from "react";

export function useTodo() {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([]);

  const noTodos = todos.length === 0;

  const addTodo = () => {
    if (!task.trim()) return;

    const newTodo = {
      id: Date.now(),
      text: task,
      complete: false,
    };

    setTodos([...todos, newTodo]);
    setTask("");
  };

  const toggleTodo = (id) => {
    setTodos(todos.map((t) =>
      t.id === id ? { ...t, complete: !t.complete } : t
    ));
  };

  const editTodo = (id, newText) => {
    if (!newText.trim()) return;
    setTodos(todos.map((t) =>
      t.id === id ? { ...t, text: newText } : t
    ));
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((t) => t.id !== id));
  };

  return {
    task,
    setTask,

    todos,
    noTodos,

    addTodo,
    toggleTodo,
    editTodo,
    deleteTodo,
  };
}
