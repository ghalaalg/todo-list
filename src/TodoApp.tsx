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
  const [todos, setTodos] = useState<{ text: string; completed: boolean }[]>(
    [],
  );

  const [inputValue, setInputValue] = useState("");

  const toggleComplete = (indexToToggle: number) => {
    const completeedList = todos.map((todo, index) =>
      index === indexToToggle ? { ...todo, completed: !todo.completed } : todo,
    );

    setTodos(completeedList);
  };

  const deleteTodo = (indexToDelete: number) => {
    setTodos(todos.filter((todo, index) => index !== indexToDelete));
  };

  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [editValue, setEditValue] = useState("");
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);

  const startEdit = (index: number, currentText: string) => {
    setEditingIndex(index);
    setEditValue(currentText);
  };

  const saveEdit = (indexToSave: number) => {
    const updatedList = todos.map((todo, index) =>
      index === indexToSave ? { ...todo, text: editValue } : todo,
    );

    setTodos(updatedList);
    setEditValue("");
    setEditingIndex(null);
  };
  const reorder = (fromIndex: number, toIndex: number) => {
    const newTodos = [...todos];
    const [movedItem] = newTodos.splice(fromIndex, 1);
    newTodos.splice(toIndex, 0, movedItem);
    setTodos(newTodos);
  };
  return (
    <div style={style.wrapper}>
      <div style={style.container}>
        <h1>My To-do list</h1>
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
            setTodos([...todos, { text: inputValue, completed: false }]);
            setInputValue("");
          }}
        >
          Add
        </button>
        <ul style={{ listStyle: "none", padding: 0 }}>
          {todos.map((todo, index) => (
            <li
              key={index}
              draggable
              onDragStart={() => setDraggedIndex(index)}
              onDragOver={(e) => e.preventDefault()}
              onDrop={() => {
                if (draggedIndex !== null) {
                  reorder(draggedIndex, index);
                  setDraggedIndex(null);
                }
              }}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "8px 0",
                borderBottom: "1px solid #ddd",
              }}
            >
              {editingIndex === index ? (
                <>
                  <input
                    type="text"
                    value={editValue}
                    onChange={(e) => setEditValue(e.target.value)}
                    style={style.input}
                  />
                  <button
                    style={style.addButton}
                    onClick={() => saveEdit(index)}
                  >
                    Save
                  </button>
                </>
              ) : (
                <>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                    }}
                  >
                    <input
                      type="checkbox"
                      checked={todo.completed}
                      onChange={() => toggleComplete(index)}
                    />
                    <span
                      style={{
                        textDecoration: todo.completed
                          ? "line-through"
                          : "none",
                      }}
                    >
                      {todo.text}
                    </span>
                  </div>
                  <div style={{ display: "flex", gap: "8px" }}>
                    <button
                      style={{
                        padding: "4px 10px",
                        borderRadius: "6px",
                        border: "none",
                        backgroundColor: "#3561e5",
                        color: "#fff",
                        cursor: "pointer",
                      }}
                      onClick={() => startEdit(index, todo.text)}
                    >
                      Edit
                    </button>
                    <button
                      style={{
                        padding: "4px 10px",
                        borderRadius: "6px",
                        border: "none",
                        backgroundColor: "#e53935",
                        color: "#fff",
                        cursor: "pointer",
                      }}
                      onClick={() => deleteTodo(index)}
                    >
                      Delete
                    </button>
                  </div>
                </>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default TodoApp;
