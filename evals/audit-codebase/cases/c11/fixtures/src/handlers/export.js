import { sendText } from '../lib/respond.js';
import { listParcels } from '../lib/store.js';

function cell(value) {
  const text = String(value ?? '');
  return /[",\n]/.test(text) ? `"${text.replaceAll('"', '""')}"` : text;
}

export default function exportCsv({ response }) {
  const rows = [['id', 'recipient', 'bay', 'arrived', 'collected']];
  for (const parcel of listParcels()) {
    rows.push([parcel.id, parcel.recipient, parcel.bay, parcel.arrivedAt, parcel.collectedAt]);
  }
  sendText(response, 200, 'text/csv', `${rows.map((row) => row.map(cell).join(',')).join('\n')}\n`);
}
