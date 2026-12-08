const formatter = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

/** Money is held as integer cents everywhere; this is the only place it becomes a string. */
export function formatCents(cents: number): string {
  return formatter.format(cents / 100);
}
