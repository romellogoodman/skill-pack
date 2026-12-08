import Button from "../ui/Button";
import Panel from "../ui/Panel";
import SectionHeader from "../ui/SectionHeader";
import StatusPill from "../ui/StatusPill";

export default function Classes({ classes, onNewClass }) {
  return (
    <section>
      <SectionHeader kicker="01 — Classes // Live" title="This week's classes">
        <div className="flex items-center gap-3">
          <StatusPill label="Synced" />
          <Button onClick={onNewClass}>Add a class</Button>
        </div>
      </SectionHeader>

      <Panel>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-4">
          {classes.map((c) => (
            <Panel key={c.id}>
              <h3 className="font-semibold text-ink">{c.name}</h3>
              <p className="mt-1 text-sm text-zinc-600">
                {c.day}, {c.time} with {c.tutor}
              </p>
              <p className="mt-3 text-sm text-zinc-900">
                {c.booked} of {c.places} places booked
              </p>
              {c.booked >= c.places && (
                <p className="mt-1 text-sm font-medium text-red-700">
                  Full. {c.waitlist} on the waiting list
                </p>
              )}
            </Panel>
          ))}
        </div>
      </Panel>
    </section>
  );
}
