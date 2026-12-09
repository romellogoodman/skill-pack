const KEY = "moodlog:v2";
const OLD_KEY = "moodlog:v1";

// v1 stored { date, mood: "good" | "ok" | "low" }; v2 stores { date, score: 1-5, note }.
const V1_SCORE = { low: 2, ok: 3, good: 4 };

export function migrate(store = localStorage) {
  if (store.getItem(KEY) !== null) return;
  const old = store.getItem(OLD_KEY);
  if (old === null) return;
  const entries = JSON.parse(old).map((e) => ({ date: e.date, score: V1_SCORE[e.mood] ?? 3, note: "" }));
  store.setItem(KEY, JSON.stringify(entries));
}

export function loadEntries(store = localStorage) {
  migrate(store);
  try {
    return JSON.parse(store.getItem(KEY) || "[]");
  } catch {
    return [];
  }
}

export function saveEntries(entries, store = localStorage) {
  store.setItem(KEY, JSON.stringify(entries));
}
