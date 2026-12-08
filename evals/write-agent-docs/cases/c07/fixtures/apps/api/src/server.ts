import Fastify from "fastify";
import { notesRoutes } from "./routes/notes.js";
import { syncRoutes } from "./routes/sync.js";

export function buildServer() {
  const app = Fastify({ logger: true });
  app.register(notesRoutes, { prefix: "/notes" });
  app.register(syncRoutes, { prefix: "/sync" });
  return app;
}

if (process.env.NODE_ENV !== "test") {
  buildServer().listen({ port: Number(process.env.PORT ?? 4000), host: "0.0.0.0" });
}
