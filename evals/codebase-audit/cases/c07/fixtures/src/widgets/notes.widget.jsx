import { useState } from 'react';

const STORAGE_KEY = 'pulseboard:notes';

export default function NotesWidget() {
  const [text, setText] = useState(() => localStorage.getItem(STORAGE_KEY) ?? '');

  function update(event) {
    setText(event.target.value);
    localStorage.setItem(STORAGE_KEY, event.target.value);
  }

  return (
    <label>
      <span className="muted">Handover notes</span>
      <textarea className="notes" rows={6} value={text} onChange={update} />
    </label>
  );
}
