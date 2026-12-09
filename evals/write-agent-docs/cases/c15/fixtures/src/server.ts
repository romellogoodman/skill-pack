import { serve } from "@hono/node-server";
import { Hono } from "hono";
import { shifts } from "./routes/shifts.js";

const app = new Hono();
app.route("/api/shifts", shifts);

serve({ fetch: app.fetch, port: Number(process.env.PORT ?? 3000) });
