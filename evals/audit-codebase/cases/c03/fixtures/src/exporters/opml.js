export const extension = 'opml';

function escapeXml(text) {
  return String(text)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

export function serialize(snapshot) {
  const outlines = snapshot.feeds
    .map((feed) => `    <outline type="rss" text="${escapeXml(feed.name)}" xmlUrl="${escapeXml(feed.url)}" />`)
    .join('\n');

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<opml version="2.0">',
    `  <head><title>feedsnap ${escapeXml(snapshot.takenAt)}</title></head>`,
    '  <body>',
    outlines,
    '  </body>',
    '</opml>',
    '',
  ].join('\n');
}
