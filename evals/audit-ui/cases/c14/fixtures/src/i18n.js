const cache = {};

export async function loadLocale(lang) {
  if (!cache[lang]) {
    const res = await fetch(`/locales/${lang}.json`);
    cache[lang] = await res.json();
  }
  return cache[lang];
}

// t(messages, "results.beds_left", { count: 3 }) -> "3 beds left"
export function t(messages, key, values = {}) {
  const template = messages[key];
  if (template === undefined) return key;
  return template.replace(/\{(\w+)\}/g, (_, name) =>
    name in values ? String(values[name]) : `{${name}}`
  );
}

export function applyStatic(messages, root = document) {
  for (const el of root.querySelectorAll("[data-i18n]")) {
    el.textContent = t(messages, el.dataset.i18n);
  }
}
