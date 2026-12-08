const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export function formatDate(iso: string): string {
  const d = new Date(iso);
  return `${MONTHS[d.getMonth()]} ${d.getDate()}, ${d.getFullYear()}`;
}

export function formatMoney(cents: number): string {
  const dollars = (cents / 100).toFixed(2);
  return "$" + dollars.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}
