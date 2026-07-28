import { style } from "./styles";

function TodoItem({
  todo,
  index,
  isEditing,
  editValue,
  onEditValueChange,
  onToggle,
  onStartEdit,
  onSaveEdit,
  onDelete,
  onDragStart,
  onDragOver,
  onDrop,
}: {
  todo: { text: string; completed: boolean };
  index: number;
  isEditing: boolean;
  editValue: string;
  onEditValueChange: (value: string) => void;
  onToggle: () => void;
  onStartEdit: () => void;
  onSaveEdit: () => void;
  onDelete: () => void;
  onDragStart: () => void;
  onDragOver: (e: React.DragEvent) => void;
  onDrop: () => void;
}) {
  return (
    <li
      draggable
      onDragStart={onDragStart}
      onDragOver={onDragOver}
      onDrop={onDrop}
      style={style.listItem}
      className="todo-row"
    >
      {isEditing ? (
        <>
          <input
            type="text"
            value={editValue}
            onChange={(e) => onEditValueChange(e.target.value)}
            style={style.input}
            className="todo-input"
          />
          <button style={style.addButton} onClick={onSaveEdit}>
            Save
          </button>
        </>
      ) : (
        <>
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={onToggle}
              style={{ width: "18px", height: "18px", cursor: "pointer" }}
            />
            <span
              style={{
                textDecoration: todo.completed ? "line-through" : "none",
                color: todo.completed ? "#9ca3af" : "#111827",
                fontSize: "15px",
              }}
            >
              {todo.text}
            </span>
          </div>
          <div style={{ display: "flex", gap: "8px" }}>
            <button style={style.editButton} onClick={onStartEdit}>
              Edit
            </button>
            <button style={style.deleteButton} onClick={onDelete}>
              Delete
            </button>
          </div>
        </>
      )}
    </li>
  );
}

export default TodoItem;
