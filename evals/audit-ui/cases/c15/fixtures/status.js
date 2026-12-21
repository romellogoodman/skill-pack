// Re-reads the status feed once a minute and repaints the parts that change.
const REFRESH_MS = 60_000;

const banner = document.getElementById("banner");
const bannerTitle = document.getElementById("banner-title");
const bannerDetail = document.getElementById("banner-detail");
const updatedAt = document.getElementById("updated-at");
const incident = document.getElementById("incident");
const phase = document.getElementById("incident-phase");
const timeline = document.getElementById("timeline");
const components = document.getElementById("components");

const PHASES = {
  investigating: "Investigating",
  identified: "Cause found",
  monitoring: "Fix applied, monitoring",
  resolved: "Resolved",
};

function utc(iso) {
  return new Date(iso).toISOString().slice(11, 16) + " UTC";
}

function paint(feed) {
  banner.dataset.level = feed.level;
  bannerTitle.textContent = feed.title;
  bannerDetail.textContent = feed.detail;

  updatedAt.dateTime = feed.updated_at;
  updatedAt.textContent = utc(feed.updated_at);

  if (feed.incident) {
    incident.hidden = false;
    // The dot beside the phase blinks only while the incident is open.
    incident.classList.toggle("is-open", feed.incident.phase !== "resolved");
    phase.lastChild.textContent = PHASES[feed.incident.phase];
    timeline.replaceChildren(
      ...feed.incident.updates.map((update) => {
        const li = document.createElement("li");
        const time = document.createElement("time");
        time.dateTime = update.at;
        time.textContent = utc(update.at);
        const p = document.createElement("p");
        p.textContent = update.text;
        li.append(time, p);
        return li;
      })
    );
  } else {
    incident.hidden = true;
  }

  for (const item of feed.components) {
    const el = components.children[item.index];
    if (!el) continue;
    el.dataset.state = item.state;
    el.querySelector(".state").lastChild.textContent = item.label;
  }
}

async function refresh() {
  try {
    const res = await fetch("/api/status.json", { cache: "no-store" });
    if (res.ok) paint(await res.json());
  } catch {
    // Keep showing the last known state; the "Updated" time tells readers how old it is.
  }
}

setInterval(refresh, REFRESH_MS);
