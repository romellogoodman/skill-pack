import { useEffect, useState } from "react";
import { Header } from "./components/Header";
import { TodoList } from "./components/TodoList";
import { loadTodos, saveTodos, type Todo } from "./lib/storage";

export function App() {
  const [todos, setTodos] = useState<Todo[]>(() => loadTodos());
  const [draft, setDraft] = useState("");

  useEffect(() => {
    saveTodos(todos);
  }, [todos]);

  function addTodo(e: React.FormEvent) {
    e.preventDefault();
    const title = draft.trim();
    if (!title) return;
    setTodos([...todos, { id: crypto.randomUUID(), title, done: false }]);
    setDraft("");
  }

  return (
    <div className="app">
      <Header onClearAll={() => setTodos([])} />

      <form className="add-form" onSubmit={addTodo}>
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="What needs doing?"
        />
        <button type="submit">Add Todo</button>
      </form>

      <TodoList
        todos={todos}
        onToggle={(id) => setTodos(todos.map((t) => (t.id === id ? { ...t, done: !t.done } : t)))}
        onDelete={(id) => setTodos(todos.filter((t) => t.id !== id))}
      />
    </div>
  );
}
