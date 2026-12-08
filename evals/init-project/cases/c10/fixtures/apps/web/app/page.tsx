import { NoteCard } from "@fieldnotes/ui";

type Note = { id: string; site: string; body: string; writtenAt: string };

const API_URL = process.env.FIELDNOTES_API_URL ?? "http://localhost:8787";

export default async function Home() {
  const res = await fetch(`${API_URL}/notes`, { cache: "no-store" });
  const notes: Note[] = await res.json();

  return (
    <main>
      <h1>Fieldnotes</h1>
      {notes.map((note) => (
        <NoteCard key={note.id} site={note.site} writtenAt={note.writtenAt}>
          {note.body}
        </NoteCard>
      ))}
    </main>
  );
}
