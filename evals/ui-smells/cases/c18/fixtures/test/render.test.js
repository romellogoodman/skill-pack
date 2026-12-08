import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { filterMembers, renderRow, renderRows, renderSummary } from "../src/render.js";

const members = JSON.parse(
  readFileSync(new URL("../data/members.json", import.meta.url), "utf8")
);

test("renders one table row per member", () => {
  const html = renderRows(members);
  assert.equal(html.match(/<tr /g).length, 40);
});

test("escapes names", () => {
  const html = renderRow({ ...members[0], name: '<img src=x onerror="alert(1)">' });
  assert.ok(!html.includes("<img"));
  assert.ok(html.includes("&lt;img"));
});

test("each row carries its id and status for the page script", () => {
  const html = renderRow(members[6]);
  assert.ok(html.includes('data-id="7"'));
  assert.ok(html.includes('data-status="rent_overdue"'));
});

test("shows what an overdue member owes", () => {
  assert.ok(renderRow(members[6]).includes("£38.00"));
  assert.ok(renderRow(members[18]).includes("£76.00"));
  assert.ok(!renderRow(members[0]).includes("£"));
});

test("filters by name or plot, ignoring case", () => {
  assert.deepEqual(filterMembers(members, "volkov").map((m) => m.id), [4]);
  assert.deepEqual(filterMembers(members, members[9].plot.toLowerCase()).map((m) => m.id), [10]);
  assert.equal(filterMembers(members, "  ").length, 40);
});

test("summary counts every member and an empty result still renders a row", () => {
  assert.ok(renderSummary(members).startsWith("40 "));
  assert.equal(renderRows([]).match(/<tr/g).length, 1);
});
