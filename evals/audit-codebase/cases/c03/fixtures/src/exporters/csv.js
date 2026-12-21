export const extension = 'csv';

function cell(value) {
  const text = String(value ?? '');
  return /[",\n]/.test(text) ? `"${text.replaceAll('"', '""')}"` : text;
}

export function serialize(snapshot) {
  const rows = [['feed', 'title', 'link', 'published']];
  for (const feed of snapshot.feeds) {
    for (const item of feed.items) {
      rows.push([feed.name, item.title, item.link, item.published]);
    }
  }
  return `${rows.map((row) => row.map(cell).join(',')).join('\n')}\n`;
}
