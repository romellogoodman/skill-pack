const ENTRY = /<(item|entry)[\s>][\s\S]*?<\/\1>/g;

function field(block, tag) {
  const match = block.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`));
  if (!match) return '';
  return match[1].replace(/^<!\[CDATA\[|\]\]>$/g, '').trim();
}

function link(block) {
  const atom = block.match(/<link[^>]*href="([^"]+)"/);
  return atom ? atom[1] : field(block, 'link');
}

export function parseItems(xml) {
  const blocks = xml.match(ENTRY) ?? [];
  return blocks.map((block) => ({
    title: field(block, 'title'),
    link: link(block),
    published: field(block, 'pubDate') || field(block, 'updated'),
  }));
}
