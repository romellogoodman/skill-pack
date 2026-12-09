'use strict';

// Sketch: export a conversion table as a PDF.
// TODO: pick a PDF library; nothing below runs yet.
function exportPdf(rows, outPath) {
  // const doc = new PDFDocument();
  // rows.forEach((r) => doc.text(`${r.from} -> ${r.to}: ${r.amount}`));
  throw new Error('exportPdf is not implemented yet');
}

module.exports = { exportPdf };
