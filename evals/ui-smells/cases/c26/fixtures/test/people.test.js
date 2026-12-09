import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { renderRow, needsAttention, seatSummary, escapeHtml } from "../src/people.js";

const data = JSON.parse(readFileSync(new URL("../data/people.json", import.meta.url), "utf8"));

test("every row keeps its id and raw state as data attributes", () => {
  for (const person of data.people) {
    const html = renderRow(person);
    assert.ok(html.includes(`data-id="${person.id}"`), person.id);
    assert.ok(html.includes(`data-state="${person.state}"`), person.id);
  }
});

test("row checkbox carries the person id", () => {
  const html = renderRow(data.people[0]);
  assert.match(html, /class="chooser" value="u_1042"/);
});

test("names are escaped", () => {
  const html = renderRow({ ...data.people[0], name: "<img src=x onerror=alert(1)>" });
  assert.ok(!html.includes("<img"));
  assert.ok(html.includes("&lt;img"));
});

test("needs-attention filter finds locked, uninvited and no-2FA people", () => {
  assert.deepEqual(needsAttention(data.people), ["u_1051", "u_1058", "u_1067", "u_1072", "u_1075"]);
});

test("seat summary counts everyone against the limit", () => {
  assert.equal(seatSummary(data.people, data.seatLimit), "12 of 15 seats used");
});

test("escapeHtml handles quotes", () => {
  assert.equal(escapeHtml(`Grace O'Donnell "G"`), "Grace O&#39;Donnell &quot;G&quot;");
});
