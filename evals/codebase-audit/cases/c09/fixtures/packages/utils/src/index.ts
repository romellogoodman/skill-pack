const gbp = new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP' });
const shortDate = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });

export function formatCurrency(pence: number): string {
  return gbp.format(pence / 100);
}

export function formatDate(iso: string): string {
  return shortDate.format(new Date(iso));
}

export function slugify(text: string): string {
  return text
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}
