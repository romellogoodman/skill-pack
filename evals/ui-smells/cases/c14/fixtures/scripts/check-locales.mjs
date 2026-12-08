// Fails the build when the locale files and the page disagree.
//   1. every locale has exactly the same keys
//   2. every {placeholder} in English appears in the other locales
//   3. every key the page or script asks for exists
//   4. no key is left unused
import { readFileSync } from "node:fs";

const root = new URL("..", import.meta.url);
const read = (path) => readFileSync(new URL(path, root), "utf8");

const locales = { en: JSON.parse(read("locales/en.json")), fr: JSON.parse(read("locales/fr.json")) };
const html = read("src/booking.html");
const js = read("src/booking.js");

const problems = [];
const enKeys = Object.keys(locales.en).sort();

for (const [lang, messages] of Object.entries(locales)) {
  const keys = Object.keys(messages).sort();
  for (const key of enKeys) if (!keys.includes(key)) problems.push(`${lang}: missing ${key}`);
  for (const key of keys) if (!enKeys.includes(key)) problems.push(`${lang}: extra ${key}`);
  for (const key of keys) {
    if (typeof messages[key] !== "string" || messages[key].trim() === "") {
      problems.push(`${lang}: ${key} is empty`);
    }
  }
}

const placeholders = (text) => [...text.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort().join(",");
for (const key of enKeys) {
  const want = placeholders(locales.en[key]);
  for (const lang of Object.keys(locales)) {
    if (locales[lang][key] !== undefined && placeholders(locales[lang][key]) !== want) {
      problems.push(`${lang}: ${key} placeholders differ from en (${want || "none"})`);
    }
  }
}

const used = new Set([
  ...[...html.matchAll(/data-i18n="([^"]+)"/g)].map((m) => m[1]),
  ...[...js.matchAll(/t\(\s*messages,\s*"([^"]+)"/g)].map((m) => m[1]),
]);
for (const key of used) if (!enKeys.includes(key)) problems.push(`used but not defined: ${key}`);
for (const key of enKeys) if (!used.has(key)) problems.push(`defined but never used: ${key}`);

if (problems.length) {
  console.error(problems.join("\n"));
  process.exit(1);
}
console.log(`locales ok: ${enKeys.length} keys, ${Object.keys(locales).length} languages`);
