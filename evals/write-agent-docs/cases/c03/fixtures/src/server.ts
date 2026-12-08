import express from "express";
import { shiftsRouter } from "./routes/shifts.js";
import { swapsRouter } from "./routes/swaps.js";

export const app = express();
app.use(express.json());
app.use("/shifts", shiftsRouter);
app.use("/swaps", swapsRouter);

if (process.env.NODE_ENV !== "test") {
  const port = Number(process.env.PORT ?? 3000);
  app.listen(port, () => console.log(`roster-api listening on ${port}`));
}
