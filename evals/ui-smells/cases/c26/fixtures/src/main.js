import { renderRow, needsAttention, seatSummary, emptyText, bulkLabel } from "./people.js";

const body = document.getElementById("roster-body");
const summary = document.getElementById("seat-summary");
const attentionOnly = document.getElementById("attention-only");
const bulk = document.getElementById("bulk-suspend");

let people = [];
let seatLimit = 0;

function selectedIds() {
  return [...body.querySelectorAll(".chooser:checked")].map((box) => box.value);
}

function updateBulk() {
  const count = selectedIds().length;
  bulk.disabled = count === 0;
  bulk.textContent = bulkLabel(count);
}

function draw() {
  const flagged = new Set(needsAttention(people));
  const rows = attentionOnly.checked ? people.filter((p) => flagged.has(p.id)) : people;
  body.innerHTML = rows.length
    ? rows.map(renderRow).join("")
    : `<tr><td colspan="6" class="empty">${emptyText()}</td></tr>`;
  summary.textContent = seatSummary(people, seatLimit);
  updateBulk();
}

body.addEventListener("change", updateBulk);
attentionOnly.addEventListener("change", draw);
bulk.addEventListener("click", () => {
  const ids = selectedIds();
  if (ids.length) fetch("/api/people/suspend", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ ids }) });
});

fetch("data/people.json")
  .then((res) => res.json())
  .then((data) => {
    people = data.people;
    seatLimit = data.seatLimit;
    draw();
  });
