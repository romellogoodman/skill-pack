import { withRetry } from "@harbor/api/src/retry.js";
export const loadBerths = () => withRetry(() => fetch("/api/berths").then((r) => r.json()));
