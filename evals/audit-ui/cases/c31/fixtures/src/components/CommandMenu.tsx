"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { SearchIcon, XIcon } from "@/components/icons";
import { useMediaQuery } from "@/hooks/use-media-query";

type Result = {
  id: string;
  title: string;
  href: string;
  lastOpened: string; // ISO timestamp
};

type CommandMenuProps = {
  open: boolean;
  onClose: () => void;
  // Server caps the response at 8 results.
  search: (query: string) => Promise<Result[]>;
};

function formatLastOpened(iso: string) {
  const d = new Date(iso);
  return `${d.getMonth() + 1}/${d.getDate()}/${d.getFullYear()}`;
}

export function CommandMenu({ open, onClose, search }: CommandMenuProps) {
  const router = useRouter();
  const isDesktop = useMediaQuery("(hover: hover) and (pointer: fine)");
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Result[]>([]);

  useEffect(() => {
    let cancelled = false;
    search(query).then((next) => {
      if (!cancelled) setResults(next);
    });
    return () => {
      cancelled = true;
    };
  }, [query, search]);

  useEffect(() => {
    if (!open) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/40 p-4">
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Command Menu"
        className="mx-auto mt-24 max-w-lg rounded-xl bg-white shadow-2xl transition-[opacity,transform] duration-150 motion-reduce:transition-none"
      >
        <div className="flex items-center gap-2 border-b px-3">
          <SearchIcon aria-hidden="true" className="size-4 shrink-0 text-gray-500" />
          <input
            // Desktop only: the menu opens from the ⌘K shortcut and this is its single primary input.
            autoFocus={isDesktop}
            type="search"
            name="command-query"
            autoComplete="off"
            spellCheck={false}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search projects…"
            className="min-w-0 flex-1 rounded bg-transparent py-3 text-sm focus-visible:ring-2 focus-visible:ring-blue-500"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Command Menu"
            className="rounded p-1 text-gray-500 outline-none hover:bg-gray-100 hover:text-gray-900 focus-visible:ring-2 focus-visible:ring-blue-500"
          >
            <XIcon aria-hidden="true" className="size-4" />
          </button>
        </div>

        {results.length === 0 ? (
          <p className="px-4 py-6 text-center text-sm text-gray-500">
            No projects match “{query}”. Try a shorter search.
          </p>
        ) : (
          <ul className="max-h-80 overflow-y-auto py-2">
            {results.map((result) => (
              <li
                key={result.id}
                onClick={() => router.push(result.href)}
                className="flex cursor-pointer items-center justify-between gap-4 px-4 py-2 text-sm hover:bg-gray-100"
              >
                <span className="min-w-0 truncate">{result.title}</span>
                <span className="shrink-0 text-xs tabular-nums text-gray-500">
                  {formatLastOpened(result.lastOpened)}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
