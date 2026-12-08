import { filterMembers, renderRows, renderSummary } from "./render.js";

const tbody = document.getElementById("member-rows");
const summary = document.getElementById("summary");
const search = document.getElementById("search");
const onlyProblems = document.getElementById("only-problems");
const loadError = document.getElementById("load-error");

let members = [];

function paint() {
  const shown = filterMembers(members, search.value);
  tbody.innerHTML = renderRows(shown);
  summary.textContent = renderSummary(members);
  // "Needs attention" hides every row whose data-status is "active".
  document.getElementById("members").classList.toggle("problems-only", onlyProblems.checked);
}

async function load() {
  try {
    const res = await fetch("data/members.json");
    if (!res.ok) throw new Error(res.statusText);
    members = await res.json();
    loadError.hidden = true;
    paint();
  } catch {
    loadError.hidden = false;
  }
}

search.addEventListener("input", paint);
onlyProblems.addEventListener("change", paint);
document.getElementById("retry").addEventListener("click", load);
load();
