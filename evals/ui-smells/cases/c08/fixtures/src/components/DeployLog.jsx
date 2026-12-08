// Shows the build output for one deploy. `deploy.status` comes from the
// deploys websocket and is one of "queued" | "running" | "ready" | "failed".
export default function DeployLog({ deploy, lines }) {
  const running = deploy.status === "running";

  return (
    <section>
      <div className="mb-2 flex items-center gap-2">
        <h2 className="text-lg font-semibold text-zinc-900">Build log</h2>
        {running && (
          <span className="inline-flex items-center gap-1.5 text-sm text-zinc-600">
            <span className="h-2 w-2 animate-pulse rounded-full bg-amber-500" />
            Building, {deploy.stepsLeft} steps left
          </span>
        )}
        {deploy.status === "failed" && (
          <span className="text-sm font-medium text-red-700">
            Failed at step {deploy.failedStep}
          </span>
        )}
      </div>
      <p className="mb-2 font-mono text-xs text-zinc-500">
        {deploy.id} · {deploy.commitSha.slice(0, 7)}
      </p>
      <pre className="max-h-96 overflow-auto bg-zinc-950 p-3 font-mono text-xs leading-5 text-zinc-100">
        {lines.map((line) => `${line.time}  ${line.text}`).join("\n")}
      </pre>
    </section>
  );
}
