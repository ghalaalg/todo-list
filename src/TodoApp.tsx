import { useState } from "react";
import { style } from "./styles";
import TodoInput from "./TodoInput";
import TodoList from "./TodoList";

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
        <h1 style={style.heading}>My To-do list</h1>
        <p style={style.subheading}>
          {todos.filter((t) => !t.completed).length} of {todos.length} remaining
        </p>
        <div style={style.inputRow}>
          <TodoInput
            inputValue={inputValue}
            onInputChange={setInputValue}
            onAdd={() => {
              setTodos([...todos, { text: inputValue, completed: false }]);
              setInputValue("");
            }}
          />
        </div>
        <TodoList
          todos={todos}
          editingIndex={editingIndex}
          editValue={editValue}
          onEditValueChange={setEditValue}
          onToggle={toggleComplete}
          onStartEdit={startEdit}
          onSaveEdit={saveEdit}
          onDelete={deleteTodo}
          onDragStart={setDraggedIndex}
          onDragOver={(e) => e.preventDefault()}
          onDrop={(index) => {
            if (draggedIndex !== null) {
              reorder(draggedIndex, index);
              setDraggedIndex(null);
            }
          }}
        />
      </div>
    </div>
  );
}

export default TodoApp;
