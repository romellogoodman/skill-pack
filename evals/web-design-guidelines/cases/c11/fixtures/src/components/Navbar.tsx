"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

const LINKS = [
  { label: "Features", path: "/features" },
  { label: "Pricing", path: "/pricing" },
  { label: "Changelog", path: "/changelog" },
];

export function Navbar() {
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-20 border-b bg-white">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
        <a href="/" className="flex items-center gap-2 rounded focus-visible:ring-2 focus-visible:ring-indigo-500">
          <img src="/logo.svg" className="h-6" />
          <span className="font-semibold">Harbor</span>
        </a>

        <nav className={menuOpen ? "flex gap-6" : "hidden gap-6 md:flex"}>
          {LINKS.map((link) => (
            <span
              key={link.path}
              onClick={() => router.push(link.path)}
              className="cursor-pointer text-sm text-gray-700 hover:text-black"
            >
              {link.label}
            </span>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className="rounded p-2 outline-none hover:bg-gray-100 md:hidden"
        >
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M4 7h16M4 12h16M4 17h16" />
          </svg>
        </button>
      </div>
    </header>
  );
}
