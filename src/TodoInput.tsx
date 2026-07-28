import { style } from "./styles";

function TodoInput({
  inputValue,
  onInputChange,
  onAdd,
}: {
  inputValue: string;
  onInputChange: (value: string) => void;
  onAdd: () => void;
}) {
  return (
    <div style={style.inputRow}>
      <input
        type="text"
        placeholder="Add a new to-do item... "
        value={inputValue}
        onChange={(e) => onInputChange(e.target.value)}
        style={style.input}
        className="todo-input"
      />
      <button style={style.addButton} onClick={onAdd}>
        Add
      </button>
    </div>
  );
}

export default TodoInput;
