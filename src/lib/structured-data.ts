import { personal } from '@/constants/personal';
import { projects } from '@/constants/projects';
import { skillGroups } from '@/constants/skills';
import { socials } from '@/constants/social';
import { type BlogPost, MEDIUM_URL } from '@/constants/blog';
import type { HostedPost } from '@/lib/posts';

const site = personal.url;

const person = {
  '@type': 'Person',
  '@id': `${site}/#person`,
  name: personal.name,
  alternateName: personal.username,
  url: site,
  image: `${site}/me.jpeg`,
  jobTitle: personal.role,
  description: personal.description,
  address: { '@type': 'PostalAddress', addressCountry: 'IN' },
  sameAs: [...socials.map((s) => s.url), MEDIUM_URL],
  knowsAbout: [
    ...new Set(skillGroups.flatMap((g) => g.items)),
    'AI agents',
    'Model Context Protocol',
    'Distributed systems',
    'IoT platforms',
  ],
  knowsLanguage: ['en'],
};

const website = {
  '@type': 'WebSite',
  '@id': `${site}/#website`,
  url: site,
  name: `${personal.name} — Portfolio`,
  description: personal.description,
  publisher: { '@id': `${site}/#person` },
  inLanguage: 'en',
};

/** JSON-LD graph for the home page. */
export function homeJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      person,
      website,
      {
        '@type': 'ProfilePage',
        '@id': `${site}/#profilepage`,
        url: site,
        name: `${personal.name} — ${personal.role}`,
        isPartOf: { '@id': `${site}/#website` },
        mainEntity: { '@id': `${site}/#person` },
        inLanguage: 'en',
      },
      {
        '@type': 'ItemList',
        name: 'Selected projects by Aditya Rajbhar',
        itemListOrder: 'https://schema.org/ItemListOrderDescending',
        numberOfItems: projects.length,
        itemListElement: projects.map((p, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          item: {
            '@type': 'SoftwareSourceCode',
            name: p.name,
            description: p.description,
            codeRepository: p.links.find((l) => l.label === 'Source')?.href,
            url:
              p.links.find((l) => l.label === 'Live')?.href ?? p.links[0]?.href,
            keywords: p.stack.join(', '),
            author: { '@id': `${site}/#person` },
          },
        })),
      },
    ],
  };
}

/** JSON-LD graph for the /blog page. */
export function blogJsonLd(posts: BlogPost[]) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      person,
      {
        '@type': 'Blog',
        '@id': `${site}/blog#blog`,
        url: `${site}/blog`,
        name: `Writing — ${personal.name}`,
        description: 'Notes on AI, backend systems and the web.',
        author: { '@id': `${site}/#person` },
        publisher: { '@id': `${site}/#person` },
        inLanguage: 'en',
        blogPost: posts.slice(0, 20).map((p) => ({
          '@type': 'BlogPosting',
          headline: p.title,
          url: new URL(p.url, site).href,
          datePublished: new Date(p.publishedAt).toISOString(),
          author: { '@id': `${site}/#person` },
        })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: site },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Writing',
            item: `${site}/blog`,
          },
        ],
      },
    ],
  };
}

/** JSON-LD graph for a post hosted on this site. */
export function postJsonLd(post: HostedPost) {
  const url = `${site}/blog/${post.slug}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      person,
      {
        '@type': 'BlogPosting',
        '@id': `${url}#post`,
        url,
        mainEntityOfPage: url,
        headline: post.title,
        description: post.description,
        image: `${url}/opengraph-image/cover`,
        datePublished: post.date,
        author: { '@id': `${site}/#person` },
        publisher: { '@id': `${site}/#person` },
        inLanguage: 'en',
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: site },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Writing',
            item: `${site}/blog`,
          },
          { '@type': 'ListItem', position: 3, name: post.title, item: url },
        ],
      },
    ],
  };
}
