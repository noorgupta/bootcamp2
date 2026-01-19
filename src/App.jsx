import { useState } from "react";
import AddTodoForm from "./components/AddTodoForm";
import TodoList from "./components/TodoList";

function App() {
  const [todos, setTodos] = useState([]);

  const addTodo = (title) => {
    const newTodo = {
      id: Date.now(),
      title,
      completed: false,
    };

    setTodos((prev) => [...prev, newTodo]);
  };
  const toggleTodo = (id) => {
  setTodos((prev) =>
    prev.map((todo) =>
      todo.id === id
        ? { ...todo, completed: !todo.completed }
        : todo
    )
  );
};
const deleteTodo = (id) => {
  setTodos((prev) => prev.filter((todo) => todo.id !== id));
};


  const activeTodos = todos.filter((t) => !t.completed);
  const completedTodos = todos.filter((t) => t.completed);

  return (
    <div className="app">
      <h1>My Tasks</h1>
      <p className="sub">Things I need to get done</p>

      <AddTodoForm onAdd={addTodo} />

      <TodoList
  title="Active"
  todos={activeTodos}
  onToggle={toggleTodo}
  onDelete={deleteTodo}
/>

<TodoList
  title="Completed"
  todos={completedTodos}
  onToggle={toggleTodo}
  onDelete={deleteTodo}
/>

    </div>
  );
}

export default App;
