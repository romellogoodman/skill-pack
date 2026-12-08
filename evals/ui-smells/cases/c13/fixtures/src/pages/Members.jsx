import { useState } from "react";
import Button from "../ui/Button";
import SectionHeader from "../ui/SectionHeader";
import StatusPill from "../ui/StatusPill";

export default function Members({ members, onInvite }) {
  const [query, setQuery] = useState("");
  const shown = members.filter((m) =>
    m.name.toLowerCase().includes(query.trim().toLowerCase())
  );

  return (
    <section>
      <SectionHeader kicker="02 — Members // Directory" title="Members">
        <Button onClick={onInvite}>Invite a member</Button>
      </SectionHeader>

      <label className="mb-4 block text-sm text-zinc-700">
        Find a member
        <input
          className="mt-1 block w-72 rounded-lg border border-zinc-300 px-3 py-2"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </label>

      <table className="w-full text-left text-sm">
        <thead className="border-b border-zinc-200 text-zinc-500">
          <tr>
            <th className="py-2 font-medium">Name</th>
            <th className="py-2 font-medium">Membership</th>
            <th className="py-2 font-medium">Shelf</th>
            <th className="py-2 font-medium">Status</th>
          </tr>
        </thead>
        <tbody>
          {shown.map((m) => (
            <tr key={m.id} className="border-b border-zinc-100">
              <td className="py-2 text-ink">{m.name}</td>
              <td className="py-2">{m.plan}</td>
              <td className="py-2">{m.shelf}</td>
              <td className="py-2">
                <StatusPill />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {shown.length === 0 && (
        <p className="mt-4 text-sm text-zinc-600">No member matches "{query}".</p>
      )}
    </section>
  );
}
