import { useState } from "react";
import Button from "../ui/Button";
import Panel from "../ui/Panel";
import SectionHeader from "../ui/SectionHeader";

export default function Settings({ studio, onSave }) {
  const [name, setName] = useState(studio.name);
  const [email, setEmail] = useState(studio.email);
  const [reminders, setReminders] = useState(studio.reminders);
  const dirty =
    name !== studio.name || email !== studio.email || reminders !== studio.reminders;

  return (
    <section>
      <SectionHeader title="Studio settings" />

      <Panel>
        <Panel className="mb-4">
          <label className="block text-sm text-zinc-700">
            Studio name
            <input
              className="mt-1 block w-full rounded-lg border border-zinc-300 px-3 py-2"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </label>
          <label className="mt-4 block text-sm text-zinc-700">
            Email for booking enquiries
            <input
              type="email"
              className="mt-1 block w-full rounded-lg border border-zinc-300 px-3 py-2"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </label>
        </Panel>

        <Panel>
          <label className="flex items-center gap-2 text-sm text-zinc-800">
            <input
              type="checkbox"
              checked={reminders}
              onChange={(e) => setReminders(e.target.checked)}
            />
            Email members the day before their class
          </label>
          <p className="mt-3 text-xs text-zinc-500">
            Preferences are persisted to localStorage via Zustand and rehydrated on load.
          </p>
        </Panel>

        <div className="mt-6 flex items-center gap-3">
          <Button disabled={!dirty} onClick={() => onSave({ name, email, reminders })}>
            Save changes
          </Button>
          {dirty && <span className="text-sm text-amber-800">Unsaved changes</span>}
        </div>
      </Panel>
    </section>
  );
}
