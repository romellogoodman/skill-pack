const timeFormat = new Intl.DateTimeFormat('en-GB', {
  weekday: 'short',
  hour: '2-digit',
  minute: '2-digit',
});

export function formatTime(iso) {
  return timeFormat.format(new Date(iso));
}

export function formatHeight(metres) {
  return `${metres.toFixed(1)} m`;
}
