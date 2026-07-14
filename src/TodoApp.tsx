import { useState } from "react";

const style = {
  wrapper: {
    display: "flex",
    justifyContent: "center",
    paddingTop: "40px",
    fontFamily: "sans-serif",
  },
  container: {
    backgroundColor: "#f5f5f5",
    padding: "24px",
    borderRadius: "12px",
    width: "320px",
  },
  input: {
    padding: "8px",
    marginRight: "8px",
    borderRadius: "6px",
    border: "1px solid #ccc",
  },
  addButton: {
    padding: "8px 16px",
    borderRadius: "6px",
    border: "none",
    backgroundColor: "#4caf50",
    color: "#fff",
    cursor: "pointer",
  },
} as const;

function TodoApp() {
  const [todos, setTodos] = useState<string[]>([]);
  const [inputValue, setInputValue] = useState("");
  return (
    <div style={style.wrapper}>
      <div style={style.container}>
        <h1>My Todo list</h1>
        <input
          type="text"
          placeholder="Add a new to-do item... "
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          style={style.input}
        />
        <button
          style={style.addButton}
          onClick={() => {
            setTodos([...todos, inputValue]);
            setInputValue("");
          }}
        >
          Add
        </button>
        <ul>
          {todos.map((todo, index) => (
            <li key={index}>{todo}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default TodoApp;
