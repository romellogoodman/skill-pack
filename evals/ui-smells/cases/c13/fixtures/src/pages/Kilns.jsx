import Button from "../ui/Button";
import SectionHeader from "../ui/SectionHeader";
import StatusPill from "../ui/StatusPill";

function KilnState({ kiln }) {
  if (kiln.state === "firing") {
    return (
      <StatusPill
        label={`Firing, ${kiln.hoursLeft}h left`}
        tone="busy"
        live
      />
    );
  }
  if (kiln.state === "fault") {
    return <StatusPill label={`Fault: ${kiln.fault}`} tone="error" live={false} />;
  }
  return <span className="text-sm text-zinc-500">Empty</span>;
}

export default function Kilns({ kilns, queue, onLoad }) {
  return (
    <section>
      <SectionHeader kicker="03 — Kilns // Telemetry" title="Kilns">
        <Button onClick={onLoad}>Load a kiln</Button>
      </SectionHeader>

      <ul className="divide-y divide-zinc-200">
        {kilns.map((kiln) => (
          <li key={kiln.serial} className="flex items-center justify-between py-3">
            <div>
              <p className="font-medium text-ink">{kiln.name}</p>
              <p className="font-mono text-xs text-zinc-500">{kiln.serial}</p>
            </div>
            <KilnState kiln={kiln} />
          </li>
        ))}
      </ul>

      <SectionHeader kicker="04 — Queue // Pending" title="Waiting to be fired">
        <span className="text-sm text-zinc-600">{queue.length} shelves</span>
      </SectionHeader>

      <ol className="list-decimal pl-5 text-sm text-zinc-800">
        {queue.map((item) => (
          <li key={item.shelf} className="py-1">
            Shelf {item.shelf}, {item.pieces} pieces, {item.firing}
          </li>
        ))}
      </ol>
    </section>
  );
}
