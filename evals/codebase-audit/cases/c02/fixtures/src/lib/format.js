const dateFormat = new Intl.DateTimeFormat('en-GB', {
  weekday: 'short',
  day: 'numeric',
  month: 'short',
});

export function formatDate(iso) {
  return dateFormat.format(new Date(iso));
}

export function formatDistance(km) {
  return `${km.toFixed(1)} km`;
}
