import TodoItem from "./TodoItem";

function TodoList({
  todos,
  editingIndex,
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
  todos: { text: string; completed: boolean }[];
  editingIndex: number | null;
  editValue: string;
  onEditValueChange: (value: string) => void;
  onToggle: (index: number) => void;
  onStartEdit: (index: number, currentText: string) => void;
  onSaveEdit: (index: number) => void;
  onDelete: (index: number) => void;
  onDragStart: (index: number) => void;
  onDragOver: (e: React.DragEvent) => void;
  onDrop: (index: number) => void;
}) {
  return (
    <ul style={{ listStyle: "none", padding: 0 }}>
      {todos.map((todo, index) => (
        <TodoItem
          key={index}
          todo={todo}
          index={index}
          isEditing={editingIndex === index}
          editValue={editValue}
          onEditValueChange={onEditValueChange}
          onToggle={() => onToggle(index)}
          onStartEdit={() => onStartEdit(index, todo.text)}
          onSaveEdit={() => onSaveEdit(index)}
          onDelete={() => onDelete(index)}
          onDragStart={() => onDragStart(index)}
          onDragOver={onDragOver}
          onDrop={() => onDrop(index)}
        />
      ))}
    </ul>
  );
}

export default TodoList;
