export default function Panel({ children, className = "" }) {
  return (
    <div className={`rounded-2xl border border-zinc-200 bg-white p-6 shadow-md ${className}`}>
      {children}
    </div>
  );
}
