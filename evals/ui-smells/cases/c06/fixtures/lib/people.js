// Pure helpers for the import screen. No DOM in here.

/**
 * Build the request body for POST /api/imports.
 * `relation` is the column the faces service reads: "known" files any
 * recognised faces under the family's named people, "unknown" leaves them
 * in the review pile.
 */
export function buildImportPayload(selectedIds, saveKnown) {
  return {
    photoIds: [...selectedIds].sort(),
    relation: saveKnown ? "known" : "unknown",
  };
}

/** How many of the given photos have been through face scanning. */
export function countScanned(photos) {
  return photos.filter((photo) => photo.processed).length;
}
