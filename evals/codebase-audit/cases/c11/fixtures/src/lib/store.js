import { newId } from './ids.js';

const parcels = new Map();

export function listParcels() {
  return [...parcels.values()];
}

export function addParcel({ recipient, bay }) {
  const parcel = {
    id: newId(),
    recipient,
    bay,
    arrivedAt: new Date().toISOString(),
    collectedAt: null,
  };
  parcels.set(parcel.id, parcel);
  return parcel;
}

export function collectParcel(id) {
  const parcel = parcels.get(id);
  if (!parcel) return null;
  parcel.collectedAt = new Date().toISOString();
  return parcel;
}

export function clearParcels() {
  parcels.clear();
}
