export default function ProfileCard({ user, company }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-lg">
      <div className="flex items-center gap-4">
        <img
          src={user.avatarUrl}
          alt=""
          className="h-14 w-14 rounded-full"
        />
        <div>
          <p className="text-lg font-semibold text-slate-900">{user.name}</p>
          <p className="text-sm text-slate-500">{user.email}</p>
        </div>
        <span className="ml-auto inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 font-mono text-xs uppercase tracking-widest text-emerald-700">
          <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
          Active
        </span>
      </div>
      <div className="mt-4 flex items-center gap-2 border-t border-slate-100 pt-4">
        <img src={company.logoUrl} alt={company.name} className="h-6" />
        <span className="rounded-full bg-indigo-50 px-2 py-0.5 text-xs font-medium uppercase tracking-wide text-indigo-600">
          Verified
        </span>
      </div>
    </div>
  );
}
