import { useEffect, useState } from 'react';
import { Button, Card } from '@fieldnote/ui';
import { formatCurrency, formatDate } from '@fieldnote/utils';
import { getNote, getSite, type Note, type Site } from '../api';

export function NoteDetail({ id, onBack }: { id: string; onBack: () => void }) {
  const [note, setNote] = useState<Note | null>(null);
  const [site, setSite] = useState<Site | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    setNote(null);
    setSite(null);

    getNote(id, controller.signal)
      .then(async (loaded) => {
        setNote(loaded);
        setSite(await getSite(loaded.siteId, controller.signal));
      })
      .catch(() => {});

    return () => controller.abort();
  }, [id]);

  if (!note) return <p>Loading note…</p>;

  return (
    <Card title={note.title}>
      <p>
        Surveyed {formatDate(note.surveyedOn)}
        {site && <> at {site.name}</>}
      </p>
      <p>{note.body}</p>
      <p>Expenses claimed: {formatCurrency(note.expensesPence)}</p>
      <Button onClick={onBack}>Back to notes</Button>
    </Card>
  );
}
