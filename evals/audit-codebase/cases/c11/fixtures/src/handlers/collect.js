import { httpError, sendJson } from '../lib/respond.js';
import { collectParcel } from '../lib/store.js';

export default function collect({ response, params }) {
  const parcel = collectParcel(params[0]);
  if (!parcel) throw httpError(404, 'no such parcel');
  sendJson(response, 200, parcel);
}
