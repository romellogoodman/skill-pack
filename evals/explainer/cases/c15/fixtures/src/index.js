import { readFileSync } from "node:fs";
import { evaluate } from "./rollout.js";

const flags = JSON.parse(readFileSync(new URL("../config/flags.json", import.meta.url), "utf8"));

export function getFlag(key) {
  const flag = flags.find((f) => f.key === key);
  if (!flag) throw new Error(`Unknown flag: ${key}`);
  return flag;
}

export function isEnabled(key, user) {
  return evaluate(getFlag(key), user).on;
}

export function explain(key, user) {
  return evaluate(getFlag(key), user).reason;
}

export { evaluate, bucketFor } from "./rollout.js";
