import { writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { mkdirp } from 'mkdirp';
import { v4 as uuidv4 } from 'uuid';
import { exporters } from './exporters/index.js';

export async function writeSnapshot(results, { out, format }) {
  const exporter = exporters[format];
  if (!exporter) {
    throw new Error(`Unknown format "${format}". Use one of: ${Object.keys(exporters).join(', ')}`);
  }

  const snapshot = {
    id: uuidv4(),
    takenAt: new Date().toISOString(),
    feeds: results,
  };

  await mkdirp(out);
  const file = join(out, `${snapshot.takenAt.slice(0, 10)}-${snapshot.id.slice(0, 8)}.${exporter.extension}`);
  await writeFile(file, exporter.serialize(snapshot));
  return file;
}
