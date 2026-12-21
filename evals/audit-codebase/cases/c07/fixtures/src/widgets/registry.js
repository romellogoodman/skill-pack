import { lazy } from 'react';

const modules = import.meta.glob('./*.widget.jsx');
const cache = new Map();

export function getWidget(name) {
  if (!cache.has(name)) {
    const load = modules[`./${name}.widget.jsx`];
    if (!load) {
      throw new Error(`dashboard.config.json names an unknown widget: ${name}`);
    }
    cache.set(name, lazy(load));
  }
  return cache.get(name);
}
