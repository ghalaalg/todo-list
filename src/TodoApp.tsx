import { useState } from "react";
import { style } from "./styles";
import type { TodoListType } from "./types";

function TodoApp() {
  const [lists, setLists] = useState<TodoListType[]>([]);

  const [listNameInput, setListNameInput] = useState("");
  const [itemInputs, setItemInputs] = useState<Record<number, string>>({});

  const addList = () => {
    if (listNameInput.trim() === "") return;

    setLists([...lists, { name: listNameInput, items: [], completed: false }]);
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
          />
          <button style={style.addButton} onClick={addList}>
            Add List
          </button>
        </div>

        <h2 style={style.columnHeading}>Active</h2>
        {activeLists.map((list) => {
          const listIndex = lists.indexOf(list);
          return (
            <div key={listIndex} style={style.listItem}>
              <div
                style={{ display: "flex", alignItems: "center", gap: "8px" }}
              >
                <input
                  type="checkbox"
                  checked={list.completed}
                  onChange={() => toggleList(listIndex)}
                />
                <h3
                  style={{
                    textDecoration: list.completed ? "line-through" : "none",
                    margin: 0,
                  }}
                >
                  {list.name}
                </h3>
                <button onClick={() => deleteList(listIndex)}>
                  Delete List
                </button>
              </div>

              <ul>
                {list.items.map((item, itemIndex) => (
                  <li key={itemIndex}>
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
                      }}
                    >
                      {item.text}
                    </span>
                    <button onClick={() => deleteItem(listIndex, itemIndex)}>
                      Delete
                    </button>
                  </li>
                ))}
              </ul>

              <input
                type="text"
                placeholder="New item..."
                value={itemInputs[listIndex] || ""}
                onChange={(e) =>
                  setItemInputs({ ...itemInputs, [listIndex]: e.target.value })
                }
                style={style.input}
              />
              <button onClick={() => addItemToList(listIndex)}>Add Item</button>
            </div>
          );
        })}
      </div>

      <div style={{ ...style.column, ...style.completedColumn }}>
        <h2 style={style.columnHeading}>Completed</h2>
        {completedLists.map((list) => {
          const listIndex = lists.indexOf(list);
          return (
            <div key={listIndex} style={style.listItem}>
              <div
                style={{ display: "flex", alignItems: "center", gap: "8px" }}
              >
                <input
                  type="checkbox"
                  checked={list.completed}
                  onChange={() => toggleList(listIndex)}
                />
                <h3
                  style={{
                    textDecoration: list.completed ? "line-through" : "none",
                    margin: 0,
                  }}
                >
                  {list.name}
                </h3>
                <button onClick={() => deleteList(listIndex)}>
                  Delete List
                </button>
              </div>

              <ul>
                {list.items.map((item, itemIndex) => (
                  <li key={itemIndex}>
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
                      }}
                    >
                      {item.text}
                    </span>
                    <button onClick={() => deleteItem(listIndex, itemIndex)}>
                      Delete
                    </button>
                  </li>
                ))}
              </ul>

              <input
                type="text"
                placeholder="New item..."
                value={itemInputs[listIndex] || ""}
                onChange={(e) =>
                  setItemInputs({ ...itemInputs, [listIndex]: e.target.value })
                }
                style={style.input}
              />
              <button onClick={() => addItemToList(listIndex)}>Add Item</button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default TodoApp;
