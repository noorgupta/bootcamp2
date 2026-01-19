import TodoItem from "./TodoItem";

function TodoList({ title, todos, onToggle, onDelete }) {
  return (
    <section style={{ marginBottom: "20px" }}>
      <h2>{title}</h2>

      {todos.length === 0 && (
        <p style={{ color: "#6b7280", marginTop: "8px" }}>
          Nothing here yet.
        </p>
      )}

      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      ))}
    </section>
  );
}

export default TodoList;
