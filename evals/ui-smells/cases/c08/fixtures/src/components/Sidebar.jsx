import { NavLink } from "react-router-dom";

const links = [
  { to: "/", label: "🏠 Overview" },
  { to: "/deploys", label: "🚀 Deploys" },
  { to: "/domains", label: "🌐 Domains" },
  { to: "/settings", label: "⚙️ Settings" },
];

export default function Sidebar({ project }) {
  return (
    <aside className="w-56 border-r border-zinc-200 p-4">
      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-400">
        // Workspace
      </p>
      <h2 className="mb-4 text-base font-semibold text-zinc-900">{project.name}</h2>
      <nav className="flex flex-col gap-1">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) =>
              isActive ? "rounded px-2 py-1 bg-zinc-100 font-medium" : "rounded px-2 py-1"
            }
          >
            {link.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
