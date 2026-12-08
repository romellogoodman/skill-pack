import Database from "better-sqlite3";

export function openDb(path = process.env.PANTRY_DB ?? "pantry.db") {
  const db = new Database(path);
  db.exec(`
    CREATE TABLE IF NOT EXISTS items (
      id INTEGER PRIMARY KEY,
      name TEXT NOT NULL UNIQUE,
      unit TEXT NOT NULL CHECK (unit IN ('g', 'pcs')),
      quantity INTEGER NOT NULL DEFAULT 0 CHECK (quantity >= 0)
    )
  `);
  return db;
}

export type Db = ReturnType<typeof openDb>;
