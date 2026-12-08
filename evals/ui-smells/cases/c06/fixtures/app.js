import { buildImportPayload } from "./lib/people.js";

const photos = [
  { id: "p1", filename: "IMG_2041.jpg", takenOn: "14 Aug 2026", processed: true, faces: 3 },
  { id: "p2", filename: "IMG_2042.jpg", takenOn: "14 Aug 2026", processed: true, faces: 0 },
  { id: "p3", filename: "IMG_2057.jpg", takenOn: "15 Aug 2026", processed: false, faces: null },
  { id: "p4", filename: "scan-nana-wedding.png", takenOn: "Date unknown", processed: false, faces: null },
];

const selected = new Set();

const list = document.getElementById("photo-list");
const importButton = document.getElementById("import-button");
const saveKnown = document.getElementById("save-known");
const result = document.getElementById("result");

function statusLabel(photo) {
  if (!photo.processed) return "Not processed yet";
  if (photo.faces === 0) return "No faces found";
  return photo.faces === 1 ? "1 face found" : `${photo.faces} faces found`;
}

function renderList() {
  list.innerHTML = "";
  for (const photo of photos) {
    const item = document.createElement("li");

    const box = document.createElement("input");
    box.type = "checkbox";
    box.id = `pick-${photo.id}`;
    box.checked = selected.has(photo.id);
    box.addEventListener("change", () => {
      if (box.checked) selected.add(photo.id);
      else selected.delete(photo.id);
      renderButton();
    });

    const label = document.createElement("label");
    label.htmlFor = box.id;
    label.textContent = `${photo.filename}, ${photo.takenOn}`;

    const status = document.createElement("span");
    status.className = "status";
    status.textContent = statusLabel(photo);

    item.append(box, label, status);
    list.append(item);
  }
}

function renderButton() {
  if (selected.size === 0) {
    importButton.disabled = true;
    importButton.textContent = "Select items to import";
  } else {
    importButton.disabled = false;
    importButton.textContent = `🚀 Import ${selected.size} selected`;
  }
}

importButton.addEventListener("click", async () => {
  const payload = buildImportPayload(selected, saveKnown.checked);
  importButton.disabled = true;
  try {
    const response = await fetch("/api/imports", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    result.textContent = `Imported ${payload.photoIds.length} photos.`;
    selected.clear();
    renderList();
  } catch (error) {
    result.textContent = "The import didn't go through. Your photos are still here; try again.";
  }
  renderButton();
});

renderList();
renderButton();
