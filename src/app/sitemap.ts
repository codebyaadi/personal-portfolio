import type { MetadataRoute } from 'next';
import { personal } from '@/constants';
import { getBlogPosts } from '@/constants/blog';
import { getHostedPosts } from '@/lib/posts';

export const revalidate = 3600;

/** Dates are given only where they are true: search engines ignore the rest. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [[latest], hosted] = await Promise.all([
    getBlogPosts(),
    getHostedPosts(),
  ]);
  return [
    { url: personal.url, images: [`${personal.url}/me.jpeg`] },
    {
      url: `${personal.url}/blog`,
      ...(latest && { lastModified: new Date(latest.publishedAt) }),
    },
    ...hosted.map((p) => ({
      url: `${personal.url}/blog/${p.slug}`,
      lastModified: new Date(p.date),
    })),
  ];
}
