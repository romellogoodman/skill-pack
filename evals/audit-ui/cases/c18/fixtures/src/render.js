// Pure rendering for the members page. No DOM access here so it can be tested in Node.

const gbp = new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP" });

export function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

export function filterMembers(members, query) {
  const q = query.trim().toLowerCase();
  if (!q) return members;
  return members.filter(
    (m) => m.name.toLowerCase().includes(q) || m.plot.toLowerCase().includes(q)
  );
}

function statusPill(member) {
  const label = member.status.toUpperCase();
  const owed =
    member.status === "rent_overdue"
      ? ` <span class="owed">${gbp.format(member.owed_pence / 100)}</span>`
      : "";
  return `<span class="pill pill-${member.status}"><span class="dot"></span>${label}</span>${owed}`;
}

export function renderRow(member) {
  return `<tr data-id="${member.id}" data-status="${member.status}">
  <td class="name">🌱 ${escapeHtml(member.name)}</td>
  <td class="plot">${escapeHtml(member.plot)}</td>
  <td>${member.size === "half" ? "Half plot" : "Full plot"}</td>
  <td>${member.joined}</td>
  <td class="status">${statusPill(member)}</td>
</tr>`;
}

export function renderRows(members) {
  if (members.length === 0) {
    return `<tr class="empty"><td colspan="5">No rows returned for query.</td></tr>`;
  }
  return members.map(renderRow).join("\n");
}

export function renderSummary(members) {
  return `${members.length} members · ✨ ALL SYSTEMS SYNCED`;
}
