import { useState } from 'react';
import { NoteDetail } from './pages/NoteDetail';
import { Notes } from './pages/Notes';

export function App() {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <main>
      <h1>Fieldnote</h1>
      {openId ? (
        <NoteDetail id={openId} onBack={() => setOpenId(null)} />
      ) : (
        <Notes onOpen={setOpenId} />
      )}
    </main>
  );
}
