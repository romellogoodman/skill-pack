import { fetchNotes } from "../../lib/api";

export default async function NotesPage({ searchParams }: { searchParams: { surveyId?: string } }) {
  if (!searchParams.surveyId) return <p>Pick a survey.</p>;
  const notes = await fetchNotes(searchParams.surveyId);
  return (
    <table>
      <thead>
        <tr>
          <th>Recorded</th>
          <th>Species</th>
          <th>Count</th>
          <th>Position</th>
        </tr>
      </thead>
      <tbody>
        {notes.map((n) => (
          <tr key={n.id}>
            <td>{n.recordedAt}</td>
            <td>{n.species}</td>
            <td>{n.count}</td>
            <td>
              {n.position.lat.toFixed(4)}, {n.position.lon.toFixed(4)}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
