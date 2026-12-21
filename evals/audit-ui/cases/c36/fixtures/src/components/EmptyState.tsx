type EmptyStateProps = {
  title: string;
  description: string;
  actionLabel: string;
  actionHref: string;
};

export function EmptyState({ title, description, actionLabel, actionHref }: EmptyStateProps) {
  return (
    <section className="rounded-lg border border-dashed p-8 text-center">
      <h2 className="text-balance break-words text-lg font-semibold">{title}</h2>
      <p className="mt-1 break-words text-sm text-gray-600">{description}</p>
      <a
        href={actionHref}
        className="mt-4 inline-block rounded bg-black px-4 py-2 text-sm text-white hover:bg-gray-800 focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2"
      >
        {actionLabel}
      </a>
    </section>
  );
}
