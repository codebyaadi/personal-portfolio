import { readFile } from 'node:fs/promises';
import path from 'node:path';

const load = (file: string) =>
  readFile(path.join(process.cwd(), 'src', 'app', 'fonts', file));

/** next/og needs raw TTF data, so the generated images use the bundled Sora. */
export async function loadOgFonts() {
  const [regular, extraBold] = await Promise.all([
    load('Sora-Regular.ttf'),
    load('Sora-ExtraBold.ttf'),
  ]);

  return [
    { name: 'Sora', data: regular, weight: 400 as const },
    { name: 'Sora', data: extraBold, weight: 800 as const },
  ];
}
