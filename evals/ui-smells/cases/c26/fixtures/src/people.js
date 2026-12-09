// Pure helpers for the People table. main.js wires them to the DOM.

const ESCAPES = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
export function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (ch) => ESCAPES[ch]);
}

export function stateLabel(state) {
  return state.toUpperCase();
}

export function renderRow(person) {
  const mfaWarning = person.mfa ? "" : ' <span class="mfa-off">2FA off</span>';
  return (
    `<tr data-id="${escapeHtml(person.id)}" data-state="${escapeHtml(person.state)}">` +
    `<td><input type="checkbox" class="chooser" value="${escapeHtml(person.id)}" aria-label="Select ${escapeHtml(person.name)}"></td>` +
    `<td>${escapeHtml(person.name)}<br><span class="email">${escapeHtml(person.email)}</span></td>` +
    `<td>${escapeHtml(person.role)}</td>` +
    `<td>${escapeHtml(person.site)}</td>` +
    `<td><span class="state-chip state-${escapeHtml(person.state)}"><span class="beacon"></span>${stateLabel(person.state)}</span>${mfaWarning}</td>` +
    `<td>${escapeHtml(person.lastSeen)}</td>` +
    `</tr>`
  );
}

export function needsAttention(people) {
  return people
    .filter((p) => p.state !== "provisioned" || !p.mfa)
    .map((p) => p.id)
    .sort();
}

export function seatSummary(people, seatLimit) {
  return `${people.length} of ${seatLimit} seats used`;
}

export function emptyText() {
  return "Query returned 0 records.";
}

export function bulkLabel(selectedCount) {
  if (selectedCount === 0) return "Tick people to suspend them";
  return `⚡ Suspend ${selectedCount}`;
}
