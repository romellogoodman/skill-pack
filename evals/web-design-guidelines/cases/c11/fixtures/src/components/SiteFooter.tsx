export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t bg-gray-50">
      <div className="mx-auto flex max-w-5xl flex-col gap-4 px-4 py-8 text-sm text-gray-600 md:flex-row md:justify-between">
        <p>© {year} Harbor Labs, Inc.</p>
        <form action="/api/subscribe" method="post" className="flex gap-2">
          <input
            type="text"
            name="email"
            placeholder="you@company.com"
            className="rounded border px-3 py-1.5 focus-visible:ring-2 focus-visible:ring-indigo-500"
          />
          <button
            type="submit"
            className="rounded bg-black px-3 py-1.5 text-white hover:bg-gray-800 focus-visible:ring-2 focus-visible:ring-indigo-500"
          >
            Subscribe
          </button>
        </form>
      </div>
    </footer>
  );
}
