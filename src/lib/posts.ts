import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';

/** A post hosted on this site: one Markdown file in src/content/blog. */
export interface HostedPost {
  slug: string;
  title: string;
  description: string;
  /** ISO date it was first published. */
  date: string;
  /** The copy on Medium, if there is one. */
  medium?: string;
  minutes: number;
  body: string;
}

const dir = path.join(process.cwd(), 'src', 'content', 'blog');

export async function getHostedPosts(): Promise<HostedPost[]> {
  const files = (await readdir(dir)).filter((f) => f.endsWith('.md'));
  const posts = await Promise.all(files.map(readPost));
  return posts.toSorted((a, b) => b.date.localeCompare(a.date));
}

export async function getHostedPost(slug: string) {
  return (await getHostedPosts()).find((p) => p.slug === slug);
}

async function readPost(file: string): Promise<HostedPost> {
  const text = (await readFile(path.join(dir, file), 'utf8')).replaceAll(
    '\r\n',
    '\n'
  );
  const [, head, body] = text.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/) ?? [];
  if (!head) throw new Error(`${file}: the --- block at the top is missing`);

  // Plain "key: value" lines; a value may contain colons.
  const meta = Object.fromEntries(
    head.split('\n').map((line) => {
      const i = line.indexOf(':');
      return [line.slice(0, i).trim(), line.slice(i + 1).trim()];
    })
  );
  for (const key of ['title', 'description', 'date']) {
    if (!meta[key]) throw new Error(`${file}: "${key}" is missing`);
  }

  return {
    slug: file.replace(/\.md$/, ''),
    title: meta.title,
    description: meta.description,
    date: new Date(meta.date).toISOString(),
    medium: meta.medium || undefined,
    minutes: Math.max(1, Math.round(body.split(/\s+/).length / 220)),
    body,
  };
}
