import { useState } from "react";

function AddTodoForm({ onAdd }) {
  const [text, setText] = useState("");

  const submitHandler = (e) => {
    e.preventDefault();

    if (!text.trim()) return;

    onAdd(text.trim());
    setText("");
  };

  return (
    <form onSubmit={submitHandler} style={{ marginBottom: "20px" }}>
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="What needs to be done?"
      />
      <button>Add</button>
    </form>
  );
}

export default AddTodoForm;
