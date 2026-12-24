import { readFile } from 'node:fs/promises';
import path from 'node:path';

/** Reads a PNG's size from its header, so posts don't have to state it. */
export async function imageSize(src: string) {
  const file = await readFile(path.join(process.cwd(), 'public', src));
  if (file.toString('latin1', 1, 4) !== 'PNG') {
    throw new Error(`${src}: images in posts must be PNG files`);
  }
  return { width: file.readUInt32BE(16), height: file.readUInt32BE(20) };
}
