import { useEffect, useMemo, useState } from "react";
import { SyncQueue } from "./sync/queue.js";
import { sendBatch } from "./sync/api.js";

const queue = new SyncQueue({ send: sendBatch });

function newNote() {
  return { id: crypto.randomUUID(), title: "", body: "", updatedAt: Date.now() };
}

export default function App() {
  const [notes, setNotes] = useState([]);
  const [activeId, setActiveId] = useState(null);
  const [status, setStatus] = useState(queue.status());

  useEffect(() => {
    const off = queue.subscribe(setStatus);
    queue.onServerCopy((note) => {
      setNotes((all) => all.map((n) => (n.id === note.id ? note : n)));
    });
    queue.start();
    return off;
  }, []);

  const active = useMemo(() => notes.find((n) => n.id === activeId), [notes, activeId]);

  function create() {
    const note = newNote();
    setNotes((all) => [note, ...all]);
    setActiveId(note.id);
    queue.enqueue({ type: "create", noteId: note.id, note });
  }

  function edit(patch) {
    const next = { ...active, ...patch, updatedAt: Date.now() };
    setNotes((all) => all.map((n) => (n.id === next.id ? next : n)));
    queue.enqueue({ type: "update", noteId: next.id, note: next });
  }

  function remove(id) {
    setNotes((all) => all.filter((n) => n.id !== id));
    queue.enqueue({ type: "delete", noteId: id });
  }

  return (
    <div className="app">
      <aside className="app__list">
        <button className="app__new" onClick={create}>New note</button>
        <ul>
          {notes.map((n) => (
            <li key={n.id} className={n.id === activeId ? "app__item app__item--active" : "app__item"}>
              <button onClick={() => setActiveId(n.id)}>{n.title || "Untitled"}</button>
              <button aria-label="Delete note" onClick={() => remove(n.id)}>×</button>
            </li>
          ))}
        </ul>
        <p className="app__status">
          {status.online ? "Online" : "Offline"} · {status.pending} waiting
          {status.deadLetter > 0 ? ` · ${status.deadLetter} need attention` : ""}
        </p>
      </aside>
      {active ? (
        <main className="app__editor">
          <input value={active.title} placeholder="Title" onChange={(e) => edit({ title: e.target.value })} />
          <textarea value={active.body} placeholder="Notes" onChange={(e) => edit({ body: e.target.value })} />
        </main>
      ) : (
        <main className="app__editor app__editor--empty">Pick a note, or start a new one.</main>
      )}
    </div>
  );
}
