/**
 * The database stores every timestamp in UTC. This is the only place that
 * converts to a clinic's local time, and it runs at the HTTP edge.
 */
export function toClinicTime(utc: Date, timeZone: string): string {
  return new Intl.DateTimeFormat("sv-SE", {
    timeZone,
    dateStyle: "short",
    timeStyle: "short",
  }).format(utc);
}
