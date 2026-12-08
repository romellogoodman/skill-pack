import { openDb } from "./index.js";

const db = openDb();
const insert = db.prepare("INSERT OR IGNORE INTO items (name, unit, quantity) VALUES (?, ?, ?)");

const stock: [string, "g" | "pcs", number][] = [
  ["Rice", "g", 25000],
  ["Tinned tomatoes", "pcs", 140],
  ["Oats", "g", 12000],
  ["Nappies (size 4)", "pcs", 36],
];

for (const row of stock) insert.run(...row);
console.log(`seeded ${stock.length} items`);
