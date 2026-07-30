export type TodoItemType = {
  text: string;
  completed: boolean;
};

export type TodoListType = {
  name: string;
  items: TodoItemType[];
  completed: boolean;
  collapsed: boolean;
};