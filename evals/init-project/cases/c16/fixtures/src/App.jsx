import { useEffect, useState } from "react";
import { loadEntries, saveEntries } from "./lib/storage.js";

const today = () => new Date().toISOString().slice(0, 10);

function ScorePicker({ value, onChange }) {
  return (
    <div className="score-picker">
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          key={n}
          className={`score-picker__dot score-picker__dot--${n}${value === n ? " score-picker__dot--active" : ""}`}
          onClick={() => onChange(n)}
          aria-label={`Mood ${n} of 5`}
        />
      ))}
    </div>
  );
}

function EntryList({ entries }) {
  return (
    <ol className="entry-list">
      {entries.map((e) => (
        <li key={e.date} className="entry-list__item">
          <span className={`entry-list__score entry-list__score--${e.score >= 4 ? "good" : e.score <= 2 ? "low" : "ok"}`}>
            {e.score}
          </span>
          <span className="entry-list__date">{e.date}</span>
          {e.note && <span className="entry-list__note">{e.note}</span>}
        </li>
      ))}
    </ol>
  );
}

export default function App() {
  const [entries, setEntries] = useState(loadEntries);
  const [score, setScore] = useState(3);
  const [note, setNote] = useState("");

  useEffect(() => saveEntries(entries), [entries]);

  function log() {
    const rest = entries.filter((e) => e.date !== today());
    setEntries([{ date: today(), score, note }, ...rest]);
    setNote("");
  }

  return (
    <main className="app">
      <h1 className="app__title">moodlog</h1>
      <ScorePicker value={score} onChange={setScore} />
      <textarea className="app__note" value={note} onChange={(e) => setNote(e.target.value)} placeholder="One line about today" />
      <button className="app__save" onClick={log}>Log today</button>
      <EntryList entries={entries} />
    </main>
  );
}
