import { useEffect, useState } from 'react';
import { Badge, Button, Card } from '@fieldnote/ui';
import { formatDate } from '@fieldnote/utils';
import { listNotes, type Note } from '../api';

export function Notes({ onOpen }: { onOpen: (id: string) => void }) {
  const [notes, setNotes] = useState<Note[]>([]);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');
  const [showDrafts, setShowDrafts] = useState(true);
  const [visibleNotes, setVisibleNotes] = useState<Note[]>([]);
  const [draftCount, setDraftCount] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    listNotes(controller.signal)
      .then((body) => {
        setNotes(body.notes);
        setStatus('ready');
      })
      .catch((error) => {
        if (error.name !== 'AbortError') setStatus('error');
      });
    return () => controller.abort();
  }, []);

  useEffect(() => {
    setVisibleNotes(showDrafts ? notes : notes.filter((note) => note.status !== 'draft'));
    setDraftCount(notes.filter((note) => note.status === 'draft').length);
  }, [notes, showDrafts]);

  if (status === 'loading') return <p>Loading notes…</p>;
  if (status === 'error') return <p role="alert">Could not load notes.</p>;

  return (
    <>
      <label>
        <input type="checkbox" checked={showDrafts} onChange={(event) => setShowDrafts(event.target.checked)} />{' '}
        Show drafts ({draftCount})
      </label>
      {visibleNotes.map((note) => (
        <Card key={note.id} title={note.title}>
          <p>
            {formatDate(note.surveyedOn)} {note.status === 'draft' && <Badge tone="warn">Draft</Badge>}
          </p>
          <Button variant="quiet" onClick={() => onOpen(note.id)}>
            Open
          </Button>
        </Card>
      ))}
    </>
  );
}
