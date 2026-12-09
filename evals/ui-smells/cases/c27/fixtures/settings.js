import { buildPatch } from "./lib/prefs.js";

const ids = { txn: "t-txn", lowBalance: "t-lowbal", statement: "t-stmt", frozen: "t-freeze" };
const initial = JSON.parse(document.getElementById("initial").textContent);
const saving = document.getElementById("saving");
const saveError = document.getElementById("save-error");
const frozenNote = document.getElementById("frozen-note");

for (const [key, id] of Object.entries(ids)) {
  document.getElementById(id).checked = Boolean(initial[key]);
}
frozenNote.hidden = !initial.frozen;

function readState() {
  const state = {};
  for (const [key, id] of Object.entries(ids)) state[key] = document.getElementById(id).checked;
  return state;
}

async function save() {
  saveError.hidden = true;
  saving.hidden = false;
  try {
    const res = await fetch("/api/v4/prefs", {
      method: "PATCH",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(buildPatch(readState())),
    });
    if (!res.ok) throw new Error(String(res.status));
  } catch {
    saveError.hidden = false;
  } finally {
    saving.hidden = true;
  }
}

for (const id of Object.values(ids)) {
  document.getElementById(id).addEventListener("change", () => {
    frozenNote.hidden = !document.getElementById(ids.frozen).checked;
    save();
  });
}
