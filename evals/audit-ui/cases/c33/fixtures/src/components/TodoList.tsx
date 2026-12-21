import type { Todo } from "../lib/storage";

type TodoListProps = {
  todos: Todo[];
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
};

export function TodoList({ todos, onToggle, onDelete }: TodoListProps) {
  return (
    <ul>
      {todos.map((todo) => (
        <li key={todo.id} className="todo">
          <input type="checkbox" checked={todo.done} onChange={() => onToggle(todo.id)} />
          <span className={todo.done ? "todo-title done" : "todo-title"}>{todo.title}</span>
          <div className="icon-button" onClick={() => onDelete(todo.id)}>
            ×
          </div>
        </li>
      ))}
    </ul>
  );
}
