export default function EmptyState({ onConnect }) {
  return (
    <div className="mx-auto max-w-md py-16 text-center">
      <h2 className="text-xl font-semibold text-zinc-900">
        Unleash seamless deployments
      </h2>
      <p className="mt-2 text-zinc-600">
        It's not just hosting, it's your launchpad. Connect a Git repository
        and every push to main goes live.
      </p>
      <button
        type="button"
        onClick={onConnect}
        className="mt-6 rounded bg-zinc-900 px-4 py-2 font-medium text-white"
      >
        Connect a repository
      </button>
      <p className="mt-2 text-sm text-zinc-500">
        Click the button above to connect a repository.
      </p>
      <p className="mt-8 text-xs text-zinc-400">
        Built with Vite, React 19 and Tailwind
      </p>
    </div>
  );
}
