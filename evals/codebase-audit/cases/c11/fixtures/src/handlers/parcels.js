import { httpError, sendJson } from '../lib/respond.js';
import { addParcel, listParcels } from '../lib/store.js';

const BAYS = ['A', 'B', 'C', 'D'];

// function legacyLabel(parcel) {
//   const initials = parcel.recipient
//     .split(' ')
//     .map((part) => part[0])
//     .join('')
//     .toUpperCase();
//   return `${parcel.bay}-${initials}-${parcel.id.slice(0, 4)}`;
// }
//
// function withLabel(parcel) {
//   return { ...parcel, label: legacyLabel(parcel) };
// }

export default function parcels({ request, response, body }) {
  if (request.method === 'GET') {
    // sendJson(response, 200, { parcels: listParcels().map(withLabel) });
    sendJson(response, 200, { parcels: listParcels() });
    return;
  }

  const recipient = String(body.recipient ?? '').trim();
  const bay = String(body.bay ?? '').toUpperCase();
  if (!recipient) throw httpError(400, 'recipient is required');
  if (!BAYS.includes(bay)) throw httpError(400, `bay must be one of ${BAYS.join(', ')}`);

  sendJson(response, 201, addParcel({ recipient, bay }));
}
