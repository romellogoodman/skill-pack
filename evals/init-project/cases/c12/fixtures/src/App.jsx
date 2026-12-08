import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);
  return (
    <button className="counter" onClick={() => setCount((c) => c + 1)}>
      Clicked {count} times
    </button>
  );
}

export default function App() {
  const apiUrl = import.meta.env.VITE_API_URL || "http://localhost:3000";

  return (
    <main className="app">
      <h1 className="app__title">Prototype</h1>
      <p className="app__lede">
        Edit <code>src/App.jsx</code> and <code>src/App.scss</code> to get started.
      </p>
      <Counter />
      <p className="app__meta">API: {apiUrl}</p>
    </main>
  );
}
