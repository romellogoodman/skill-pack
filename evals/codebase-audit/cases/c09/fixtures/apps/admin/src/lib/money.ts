export function formatMoney(pence: number): string {
  const pounds = Math.floor(Math.abs(pence) / 100);
  const remainder = String(Math.abs(pence) % 100).padStart(2, '0');
  const withCommas = String(pounds).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return `${pence < 0 ? '-' : ''}£${withCommas}.${remainder}`;
}
