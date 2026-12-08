import { applyStatic, loadLocale, t } from "./i18n.js";

const OFFICE_PHONE = "01479 555 0142";

let lang = localStorage.getItem("lang") || "en";
let messages = {};
let lastResults = null;

const form = document.getElementById("search-form");
const from = document.getElementById("from");
const button = document.getElementById("search-button");
const results = document.getElementById("results");
const list = document.getElementById("result-list");
const offline = document.getElementById("offline-notice");
const loadError = document.getElementById("load-error");
const warden = document.getElementById("warden");
const wardenNote = document.getElementById("warden-note");

function updateButton() {
  const ready = Boolean(from.value);
  button.disabled = !ready;
  button.textContent = ready
    ? t(messages, "search.submit")
    : t(messages, "search.submit.disabled");
}

function availability(night) {
  if (night.beds_left === 0) return t(messages, "results.full", { date: night.date });
  if (night.beds_left === 1) return t(messages, "results.last_bed");
  return t(messages, "results.beds_left", { count: night.beds_left });
}

function renderResults(data) {
  lastResults = data;
  list.replaceChildren();
  for (const night of data.nights) {
    const li = document.createElement("li");

    const when = document.createElement("strong");
    when.textContent = night.date;

    const beds = document.createElement("span");
    beds.className = night.beds_left === 0 ? "beds full" : "beds";
    beds.textContent = availability(night);

    const price = document.createElement("span");
    price.className = "price";
    price.textContent = t(messages, "results.price", {
      price: night.member_price,
      full_price: night.full_price,
    });

    li.append(when, beds, price);

    if (!night.confirmed_by_warden) {
      const pending = document.createElement("span");
      pending.className = "pending";
      pending.textContent = t(messages, "results.record_pending");
      li.append(pending);
    }

    if (night.beds_left > 0) {
      const book = document.createElement("a");
      book.className = "book";
      book.href = `/book?hut=${data.hut}&date=${night.date}`;
      book.textContent = t(messages, "results.book");
      li.append(book);
    }
    list.append(li);
  }
  results.hidden = false;

  if (data.snow_above_m) {
    wardenNote.textContent = t(messages, "warden.snow", { altitude: data.snow_above_m });
    warden.hidden = false;
  } else {
    warden.hidden = true;
  }
}

async function search(event) {
  event.preventDefault();
  loadError.hidden = true;
  if (!navigator.onLine) {
    offline.hidden = false;
    return;
  }
  offline.hidden = true;
  try {
    const params = new URLSearchParams(new FormData(form));
    const res = await fetch(`/api/availability?${params}`);
    if (!res.ok) throw new Error(res.statusText);
    renderResults(await res.json());
  } catch {
    loadError.hidden = false;
  }
}

async function setLanguage(next) {
  lang = next;
  localStorage.setItem("lang", lang);
  messages = await loadLocale(lang);
  document.documentElement.lang = lang;
  applyStatic(messages);
  document.getElementById("contact").textContent = t(messages, "footer.contact", {
    phone: OFFICE_PHONE,
  });
  document.getElementById("lang-toggle").textContent = lang === "en" ? "FR" : "EN";
  updateButton();
  if (lastResults) renderResults(lastResults);
}

from.addEventListener("input", updateButton);
form.addEventListener("submit", search);
window.addEventListener("online", () => (offline.hidden = true));
document
  .getElementById("lang-toggle")
  .addEventListener("click", () => setLanguage(lang === "en" ? "fr" : "en"));

setLanguage(lang);
