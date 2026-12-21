import { NavLink, Route, Routes } from "react-router-dom";
import Classes from "./pages/Classes";
import Invoices from "./pages/Invoices";
import Kilns from "./pages/Kilns";
import Members from "./pages/Members";
import Settings from "./pages/Settings";
import { useStudio } from "./useStudio";

const links = [
  ["/", "Classes"],
  ["/members", "Members"],
  ["/kilns", "Kilns"],
  ["/invoices", "Invoices"],
  ["/settings", "Settings"],
];

export default function App() {
  const s = useStudio();
  return (
    <div className="mx-auto flex max-w-6xl gap-10 px-6 py-8 font-sans">
      <nav className="w-44 shrink-0">
        <p className="mb-4 text-lg font-semibold text-ink">Kilnworks</p>
        <ul className="space-y-1 text-sm">
          {links.map(([to, label]) => (
            <li key={to}>
              <NavLink
                to={to}
                end
                className={({ isActive }) =>
                  `block rounded-md px-3 py-1.5 ${
                    isActive ? "bg-brand-50 font-medium text-brand-600" : "text-zinc-700"
                  }`
                }
              >
                {label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
      <main className="min-w-0 flex-1">
        <Routes>
          <Route path="/" element={<Classes classes={s.classes} onNewClass={s.newClass} />} />
          <Route path="/members" element={<Members members={s.members} onInvite={s.invite} />} />
          <Route path="/kilns" element={<Kilns kilns={s.kilns} queue={s.queue} onLoad={s.load} />} />
          <Route path="/invoices" element={<Invoices invoices={s.invoices} onRemind={s.remind} />} />
          <Route path="/settings" element={<Settings studio={s.studio} onSave={s.save} />} />
        </Routes>
      </main>
    </div>
  );
}
