import { useState } from "react";
import { style } from "./styles";
import type { TodoListType } from "./types";
import { X, ListTodo, ChevronDown, ChevronRight } from "lucide-react";
function TodoApp() {
  const [lists, setLists] = useState<TodoListType[]>([]);
  const listColors = [
    "#6366f1",
    "#ec4899",
    "#f59e0b",
    "#10b981",
    "#3b82f6",
    "#8b5cf6",
  ];

  const [listNameInput, setListNameInput] = useState("");
  const [itemInputs, setItemInputs] = useState<Record<number, string>>({});
  const [draggedListIndex, setDraggedListIndex] = useState<number | null>(null);
  const [draggedItem, setDraggedItem] = useState<{
    listIndex: number;
    itemIndex: number;
  } | null>(null);

  const reorderLists = (fromIndex: number, toIndex: number) => {
    const newLists = [...lists];
    const [movedList] = newLists.splice(fromIndex, 1);
    newLists.splice(toIndex, 0, movedList);
    setLists(newLists);
  };
  const reorderItems = (
    listIndex: number,
    fromItemIndex: number,
    toItemIndex: number,
  ) => {
    const updatedLists = lists.map((list, index) => {
      if (index !== listIndex) return list;

      const newItems = [...list.items];
      const [movedItem] = newItems.splice(fromItemIndex, 1);
      newItems.splice(toItemIndex, 0, movedItem);

      return { ...list, items: newItems };
    });

    setLists(updatedLists);
  };

  const addList = () => {
    if (listNameInput.trim() === "") return;

    setLists([
      ...lists,
      { name: listNameInput, items: [], completed: false, collapsed: false },
    ]);
    setListNameInput("");
  };
  const addItemToList = (listIndex: number) => {
    const text = itemInputs[listIndex] || "";
    if (text.trim() === "") return;

    const updatedLists = lists.map((list, index) =>
      index === listIndex
        ? { ...list, items: [...list.items, { text, completed: false }] }
        : list,
    );

    setLists(updatedLists);
    setItemInputs({ ...itemInputs, [listIndex]: "" });
  };
  const toggleList = (listIndex: number) => {
    const updatedLists = lists.map((list, index) => {
      if (index !== listIndex) return list;

      const newCompleted = !list.completed;
      const updatedItems = list.items.map((item) => ({
        ...item,
        completed: newCompleted,
      }));

      return { ...list, completed: newCompleted, items: updatedItems };
    });

    setLists(updatedLists);
  };

  const toggleItem = (listIndex: number, itemIndex: number) => {
    const updatedLists = lists.map((list, lIndex) => {
      if (lIndex !== listIndex) return list;

      const updatedItems = list.items.map((item, iIndex) =>
        iIndex === itemIndex ? { ...item, completed: !item.completed } : item,
      );
      const allItemsCompleted =
        updatedItems.length > 0 && updatedItems.every((item) => item.completed);

      return { ...list, items: updatedItems, completed: allItemsCompleted };
    });
    setLists(updatedLists);
  };
  const toggleCollapse = (listIndex: number) => {
    const updatedLists = lists.map((list, index) =>
      index === listIndex ? { ...list, collapsed: !list.collapsed } : list,
    );

    setLists(updatedLists);
  };
  const deleteList = (listIndex: number) => {
    setLists(lists.filter((list, index) => index !== listIndex));
  };

  const deleteItem = (listIndex: number, itemIndex: number) => {
    const updatedLists = lists.map((list, lIndex) => {
      if (lIndex !== listIndex) return list;

      const updatedItems = list.items.filter(
        (item, iIndex) => iIndex !== itemIndex,
      );

      return { ...list, items: updatedItems };
    });

    setLists(updatedLists);
  };
  const activeLists = lists.filter((list) => !list.completed);
  const completedLists = lists.filter((list) => list.completed);

  return (
    <div style={style.board}>
      <div style={{ ...style.column, ...style.activeColumn }}>
        <h1 style={style.heading}>My To-do list</h1>

        <div style={style.inputRow}>
          <input
            type="text"
            placeholder="New list name..."
            value={listNameInput}
            onChange={(e) => setListNameInput(e.target.value)}
            style={style.input}
            className="text-input"
          />
          <button
            style={style.addButton}
            onClick={addList}
            className="primary-btn"
          >
            Add List
          </button>
        </div>
        {lists.length === 0 && (
          <div className="empty-board">
            <ListTodo size={48} />
            <p>No lists yet — create one above to get started</p>
          </div>
        )}

        <h2 style={style.columnHeading}>Active</h2>
        {activeLists.map((list) => {
          const listIndex = lists.indexOf(list);
          const accentColor = listColors[listIndex % listColors.length];
          const completedCount = list.items.filter(
            (item) => item.completed,
          ).length;
          const progressPercent =
            list.items.length === 0
              ? 0
              : (completedCount / list.items.length) * 100;

          return (
            <div
              key={listIndex}
              draggable
              onDragStart={() => setDraggedListIndex(listIndex)}
              onDragOver={(e) => e.preventDefault()}
              onDrop={() => {
                if (draggedListIndex !== null) {
                  reorderLists(draggedListIndex, listIndex);
                  setDraggedListIndex(null);
                }
              }}
              style={
                {
                  ...style.listItem,
                  "--list-accent": accentColor,
                } as React.CSSProperties
              }
              className={`list-card ${list.completed ? "completed" : ""}`}
            >
              <div
                style={style.listHeader}
                onClick={() => toggleCollapse(listIndex)}
              >
                {list.collapsed ? (
                  <ChevronRight size={16} />
                ) : (
                  <ChevronDown size={16} />
                )}

                <input
                  type="checkbox"
                  checked={list.completed}
                  onChange={(e) => {
                    e.stopPropagation();
                    toggleList(listIndex);
                  }}
                />
                <h3
                  style={{
                    textDecoration: list.completed ? "line-through" : "none",
                    margin: 0,
                    flex: 1,
                  }}
                >
                  {list.name}
                </h3>
                <button
                  onClick={() => {
                    e.stopPropagation();
                    deleteList(listIndex);
                  }}
                  className="icon-btn"
                >
                  <X size={16} />
                </button>
              </div>
              {!list.collapsed && (
                <>
                  <ul>
                    {list.items.length > 0 && (
                      <div className="progress-track">
                        <div
                          className="progress-fill"
                          style={{ width: `${progressPercent}%` }}
                        />
                      </div>
                    )}
                    {list.items.length === 0 && (
                      <p
                        style={{
                          color: "#8a8a8a",
                          fontSize: "13px",
                          fontStyle: "italic",
                        }}
                      >
                        No items yet
                      </p>
                    )}
                    {list.items.map((item, itemIndex) => (
                      <li
                        key={itemIndex}
                        style={style.itemRow}
                        draggable
                        onDragStart={() =>
                          setDraggedItem({ listIndex, itemIndex })
                        }
                        onDragOver={(e) => e.preventDefault()}
                        onDrop={(e) => {
                          e.stopPropagation();
                          if (
                            draggedItem !== null &&
                            draggedItem.listIndex === listIndex
                          ) {
                            reorderItems(
                              listIndex,
                              draggedItem.itemIndex,
                              itemIndex,
                            );
                            setDraggedItem(null);
                          }
                        }}
                      >
                        <input
                          type="checkbox"
                          checked={item.completed}
                          onChange={() => toggleItem(listIndex, itemIndex)}
                        />
                        <span
                          style={{
                            textDecoration: item.completed
                              ? "line-through"
                              : "none",
                            flex: 1,
                          }}
                        >
                          {item.text}
                        </span>
                        <button
                          onClick={() => deleteItem(listIndex, itemIndex)}
                          className="icon-btn"
                        >
                          <X size={16} />
                        </button>
                      </li>
                    ))}
                  </ul>

                  <input
                    type="text"
                    placeholder="New item..."
                    value={itemInputs[listIndex] || ""}
                    onChange={(e) =>
                      setItemInputs({
                        ...itemInputs,
                        [listIndex]: e.target.value,
                      })
                    }
                    style={style.input}
                    className="text-input"
                  />
                  <button
                    onClick={() => addItemToList(listIndex)}
                    className="primary-btn"
                  >
                    Add Item
                  </button>
                </>
              )}
            </div>
          );
        })}
      </div>

      <div style={{ ...style.column, ...style.completedColumn }}>
        <h2 style={style.columnHeading}>Completed</h2>
        {completedLists.map((list) => {
          const listIndex = lists.indexOf(list);
          const accentColor = listColors[listIndex % listColors.length];
          const completedCount = list.items.filter(
            (item) => item.completed,
          ).length;
          const progressPercent =
            list.items.length === 0
              ? 0
              : (completedCount / list.items.length) * 100;
          return (
            <div
              key={listIndex}
              draggable
              onDragStart={() => setDraggedListIndex(listIndex)}
              onDragOver={(e) => e.preventDefault()}
              onDrop={() => {
                if (draggedListIndex !== null) {
                  reorderLists(draggedListIndex, listIndex);
                  setDraggedListIndex(null);
                }
              }}
              style={
                {
                  ...style.listItem,
                  "--list-accent": accentColor,
                } as React.CSSProperties
              }
              className={`list-card ${list.completed ? "completed" : ""}`}
            >
              <div
                style={style.listHeader}
                onClick={() => toggleCollapse(listIndex)}
              >
                {list.collapsed ? (
                  <ChevronRight size={16} />
                ) : (
                  <ChevronDown size={16} />
                )}

                <input
                  type="checkbox"
                  checked={list.completed}
                  onChange={(e) => {
                    e.stopPropagation();
                    toggleList(listIndex);
                  }}
                />
                <h3
                  style={{
                    textDecoration: list.completed ? "line-through" : "none",
                    margin: 0,
                    flex: 1,
                  }}
                >
                  {list.name}
                </h3>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    deleteList(listIndex);
                  }}
                  className="icon-btn"
                >
                  <X size={16} />
                </button>
              </div>
              {!list.collapsed && (
                <>
                  <ul>
                    {list.items.length === 0 && (
                      <p
                        style={{
                          color: "#8a8a8a",
                          fontSize: "13px",
                          fontStyle: "italic",
                        }}
                      >
                        No items yet
                      </p>
                    )}
                    {list.items.map((item, itemIndex) => (
                      <li
                        key={itemIndex}
                        style={style.itemRow}
                        draggable
                        onDragStart={() =>
                          setDraggedItem({ listIndex, itemIndex })
                        }
                        onDragOver={(e) => e.preventDefault()}
                        onDrop={(e) => {
                          e.stopPropagation();
                          if (
                            draggedItem !== null &&
                            draggedItem.listIndex === listIndex
                          ) {
                            reorderItems(
                              listIndex,
                              draggedItem.itemIndex,
                              itemIndex,
                            );
                            setDraggedItem(null);
                          }
                        }}
                      >
                        {" "}
                        <input
                          type="checkbox"
                          checked={item.completed}
                          onChange={() => toggleItem(listIndex, itemIndex)}
                        />
                        <span
                          style={{
                            textDecoration: item.completed
                              ? "line-through"
                              : "none",
                            flex: 1,
                          }}
                        >
                          {item.text}
                        </span>
                        <button
                          onClick={() => deleteItem(listIndex, itemIndex)}
                          className="icon-btn"
                        >
                          <X size={16} />
                        </button>
                      </li>
                    ))}
                  </ul>

                  <input
                    type="text"
                    placeholder="New item..."
                    value={itemInputs[listIndex] || ""}
                    onChange={(e) =>
                      setItemInputs({
                        ...itemInputs,
                        [listIndex]: e.target.value,
                      })
                    }
                    style={style.input}
                    className="text-input"
                  />
                  <button
                    onClick={() => addItemToList(listIndex)}
                    className="primary-btn"
                  >
                    Add Item
                  </button>
                </>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default TodoApp;
