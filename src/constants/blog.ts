import { getHostedPosts, type HostedPost } from '@/lib/posts';

interface HashnodePostResponse {
  data?: {
    user?: {
      posts?: {
        nodes?: Array<{
          title: string;
          subtitle: string | null;
          url: string;
          views: number;
          publishedAt: string;
          coverImage?: {
            url: string | null;
          } | null;
        }>;
      };
    };
  };
}

interface MediumRssItem {
  title: string;
  link: string;
  pubDate: string;
  thumbnail?: string;
}

interface MediumRssResponse {
  items: MediumRssItem[];
}

export interface BlogPost {
  title: string;
  subtitle: string | null;
  url: string;
  views: number;
  publishedAt: string;
  coverImage: {
    url: string | null;
  } | null;
  /** Null when the post is hosted here; its url is then a path on this site. */
  platform: 'Hashnode' | 'Medium' | null;
}

const USERNAME = 'codebyaadi';
const HASHNODE_API_URL = 'https://gql.hashnode.com';
export const MEDIUM_URL = `https://medium.com/@${USERNAME}`;
const MEDIUM_RSS_URL = `https://medium.com/feed/@${USERNAME}`;

/** Posts hosted here, plus everything else from the feeds, newest first. */
export async function getBlogPosts(): Promise<BlogPost[]> {
  const [hosted, hashnodePosts, mediumPosts] = await Promise.all([
    getHostedPosts(),
    fetchHashnodePosts(),
    fetchMediumPosts(),
  ]);

  // A hosted post replaces its Medium copy. Ids survive a change of title.
  const hostedIds = new Set(hosted.map((p) => p.medium && mediumId(p.medium)));
  const elsewhere = mediumPosts.filter((p) => !hostedIds.has(mediumId(p.url)));

  return [...hosted.map(toHostedPost), ...hashnodePosts, ...elsewhere].sort(
    (a, b) =>
      new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );
}

/** The id Medium puts at the end of every post's address. */
const mediumId = (url: string) => url.split('-').at(-1) ?? url;

function toHostedPost(post: HostedPost): BlogPost {
  return {
    title: post.title,
    subtitle: post.description,
    url: `/blog/${post.slug}`,
    views: 0,
    publishedAt: post.date,
    coverImage: null,
    platform: null,
  };
}

function isValidHashnodePost(post: unknown): post is BlogPost {
  if (typeof post !== 'object' || post === null) return false;
  const p = post as Partial<BlogPost>;
  return (
    typeof p.title === 'string' &&
    (p.subtitle === null || typeof p.subtitle === 'string') &&
    typeof p.url === 'string' &&
    typeof p.views === 'number' &&
    typeof p.publishedAt === 'string'
  );
}

function isValidMediumRssItem(item: unknown): item is MediumRssItem {
  if (typeof item !== 'object' || item === null) return false;
  const i = item as Partial<MediumRssItem>;
  return (
    Boolean(i.title) &&
    typeof i.link === 'string' &&
    i.link.startsWith('https://') &&
    !Number.isNaN(Date.parse(i.pubDate ?? ''))
  );
}

async function fetchHashnodePosts(): Promise<BlogPost[]> {
  const query = `
  query {
    user(username: "${USERNAME}") {
      posts(page: 1, pageSize: 10) {
        nodes {
          title
          subtitle
          url
          views
          publishedAt
          coverImage {
            url
          }
        }
      }
    }
  }`;

  try {
    const response = await fetch(HASHNODE_API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ query }),
    });

    // No Hashnode publication for this user, or the endpoint returned an
    // error page — treat as "no posts" rather than a hard failure.
    if (
      !response.ok ||
      !response.headers.get('content-type')?.includes('json')
    ) {
      return [];
    }

    const responseData: HashnodePostResponse = await response.json();
    const nodes = responseData.data?.user?.posts?.nodes || [];

    return nodes
      .map((post) => ({
        ...post,
        platform: 'Hashnode' as const,
        subtitle: post.subtitle || null,
        coverImage: post.coverImage ? { url: post.coverImage.url } : null,
      }))
      .filter(isValidHashnodePost);
  } catch {
    return [];
  }
}

/** Keeps the last good answer and refreshes it in the background each hour. */
const cached = { next: { revalidate: 3600 } };

/** Medium's own feed first, then a feed converter if Medium refuses. */
async function fetchMediumPosts(): Promise<BlogPost[]> {
  const reasons: string[] = [];
  for (const read of [readMediumFeed, readMediumViaConverter]) {
    try {
      const items = (await read()).filter(isValidMediumRssItem);
      if (items.length > 0) return items.map(toMediumPost);
      reasons.push(`${read.name}: no posts`);
    } catch (error) {
      const cause = error instanceof Error ? (error.cause ?? error) : error;
      reasons.push(`${read.name}: ${cause}`);
    }
  }
  console.warn('Medium posts could not be loaded.', reasons.join('; '));
  return [];
}

function toMediumPost(item: MediumRssItem): BlogPost {
  return {
    title: item.title,
    subtitle: null,
    // Drop Medium's ?source= tracking.
    url: item.link.split('?')[0],
    views: 0,
    publishedAt: item.pubDate,
    coverImage: item.thumbnail ? { url: item.thumbnail } : null,
    platform: 'Medium',
  };
}

async function readMediumFeed(): Promise<MediumRssItem[]> {
  const response = await fetch(MEDIUM_RSS_URL, {
    ...cached,
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  return parseRssItems(await response.text());
}

async function readMediumViaConverter(): Promise<MediumRssItem[]> {
  const response = await fetch(
    `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(MEDIUM_RSS_URL)}`,
    { ...cached, signal: AbortSignal.timeout(8000) }
  );
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const data: MediumRssResponse = await response.json();
  return data.items ?? [];
}

function parseRssItems(xml: string): MediumRssItem[] {
  return [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)].map(([, item]) => {
    // Post bodies can contain anything, so read only what comes before them.
    const head = item.split('<content:encoded>')[0];
    const read = (tag: string) =>
      (head.match(new RegExp(`<${tag}>([\\s\\S]*?)</${tag}>`))?.[1] ?? '')
        .replace(/^\s*<!\[CDATA\[|\]\]>\s*$/g, '')
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>')
        .replace(/&quot;/g, '"')
        .replace(/&#39;|&apos;/g, "'")
        .replace(/&amp;/g, '&')
        .trim();
    return {
      title: read('title'),
      link: read('link'),
      pubDate: read('pubDate') || item.match(/<pubDate>(.*?)</)?.[1] || '',
    };
  });
}
