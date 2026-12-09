"use client";

import { useState } from "react";
import type { Widget } from "../lib/usage";

export function WidgetBoard({ initial }: { initial: Widget[] }) {
  const [widgets, setWidgets] = useState(initial);
  const [dragIndex, setDragIndex] = useState<number | null>(null);

  function moveTo(target: number) {
    if (dragIndex === null || dragIndex === target) return;
    const next = [...widgets];
    const [moved] = next.splice(dragIndex, 1);
    next.splice(target, 0, moved);
    setWidgets(next);
    setDragIndex(target);
  }

  return (
    <section className="mt-10">
      <h2 className="text-lg font-semibold">Widgets</h2>
      <p className="text-sm text-[var(--muted)]">Drag to rearrange.</p>
      <ul className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
        {widgets.map((w, i) => (
          <li
            key={w.id}
            draggable
            onDragStart={() => setDragIndex(i)}
            onDragOver={(e) => {
              e.preventDefault();
              moveTo(i);
            }}
            onDragEnd={() => setDragIndex(null)}
            className={`h-32 cursor-grab rounded-lg border border-[var(--border)] p-4 ${
              dragIndex === i ? "opacity-50" : ""
            }`}
          >
            {w.title}
          </li>
        ))}
      </ul>
    </section>
  );
}
