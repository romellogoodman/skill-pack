import { useState } from "react";
import ProfileCard from "../components/ProfileCard.jsx";

export default function Settings({ user, company, onSave }) {
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [notify, setNotify] = useState({
    rotaChanges: true,
    shiftReminders: true,
    weeklySummary: false,
  });

  function toggle(key) {
    setNotify((prev) => ({ ...prev, [key]: !prev[key] }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    onSave({ name, email, notify });
  }

  return (
    <main className="mx-auto max-w-3xl p-8">
      <p className="font-mono text-xs uppercase tracking-widest text-indigo-400">
        02 // Account
      </p>
      <h1 className="text-3xl font-bold text-slate-900">Account settings</h1>
      <p className="mt-2 text-slate-500">
        Supercharge your Crewboard experience with seamless, intuitive controls.
      </p>

      <form
        onSubmit={handleSubmit}
        className="mt-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 shadow-xl"
      >
        <ProfileCard user={user} company={company} />

        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-lg">
          <h2 className="text-xl font-semibold text-slate-900">👤 Your details</h2>
          <label className="mt-4 block text-sm font-medium text-slate-700">
            Name
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2"
            />
          </label>
          <label className="mt-4 block text-sm font-medium text-slate-700">
            Email
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2"
            />
          </label>
        </section>

        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-lg">
          <h2 className="text-xl font-semibold text-slate-900">🔔 Notifications</h2>
          <p className="mt-1 text-sm text-slate-500">
            Unlock the power of staying in the loop.
          </p>
          <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-4 shadow">
            <label className="flex items-center gap-3 text-sm text-slate-700">
              <input
                type="checkbox"
                checked={notify.rotaChanges}
                onChange={() => toggle("rotaChanges")}
              />
              Email me when the rota changes
            </label>
          </div>
          <div className="mt-3 rounded-xl border border-slate-200 bg-slate-50 p-4 shadow">
            <label className="flex items-center gap-3 text-sm text-slate-700">
              <input
                type="checkbox"
                checked={notify.shiftReminders}
                onChange={() => toggle("shiftReminders")}
              />
              Text me two hours before a shift
            </label>
          </div>
          <div className="mt-3 rounded-xl border border-slate-200 bg-slate-50 p-4 shadow">
            <label className="flex items-center gap-3 text-sm text-slate-700">
              <input
                type="checkbox"
                checked={notify.weeklySummary}
                onChange={() => toggle("weeklySummary")}
              />
              Send a summary of my hours every Monday
            </label>
          </div>
        </section>

        <div className="mt-6 flex items-center gap-4">
          <button
            type="submit"
            className="rounded-xl bg-gradient-to-r from-indigo-500 to-violet-500 px-6 py-3 font-semibold text-white shadow-lg shadow-indigo-500/40"
          >
            ✨ Save changes
          </button>
          <p className="text-sm text-slate-500">
            Click Save changes to save your changes.
          </p>
        </div>
      </form>
    </main>
  );
}
