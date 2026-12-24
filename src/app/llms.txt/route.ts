import {
  contactNote,
  moreProjects,
  personal,
  projects,
  skillGroups,
  socials,
  work,
} from '@/constants';
import { getBlogPosts, MEDIUM_URL } from '@/constants/blog';

export const revalidate = 3600;

/**
 * A plain-text summary for AI tools (https://llmstxt.org), built from the same
 * content as the page so the two can't disagree.
 */
export async function GET() {
  const posts = await getBlogPosts();

  const sections = [
    `# ${personal.name}`,
    `> ${personal.description}`,
    [personal.intro, ...personal.about].join('\n\n'),
    `## Projects\n\n${projects
      .map((p) => {
        const source = p.links.find((l) => l.label === 'Source');
        return `- [${p.name}](${p.links[0].href}): ${p.description} Status: ${p.status}. Built with ${p.stack.join(', ')}.${source ? ` Source: ${source.href}` : ''}`;
      })
      .concat(moreProjects.map((p) => `- [${p.name}](${p.href}): ${p.blurb}`))
      .join('\n')}`,
    `## Experience\n\n${work
      .map(
        (w) =>
          `- ${w.title}, ${w.company} (${w.start} to ${w.end ?? 'now'})${w.summary ? `: ${w.summary}` : ''}`
      )
      .join('\n')}`,
    `## Skills\n\n${skillGroups.map((g) => `- ${g.category}: ${g.items.join(', ')}`).join('\n')}`,
    posts.length > 0 &&
      `## Writing\n\n${posts.map((p) => `- [${p.title}](${new URL(p.url, personal.url).href})${p.platform ? '' : `: ${p.subtitle}`}`).join('\n')}`,
    `## Links\n\n${[
      { name: 'Portfolio', url: personal.url },
      ...socials,
      { name: 'Medium', url: MEDIUM_URL },
    ]
      .map((s) => `- [${s.name}](${s.url})`)
      .join('\n')}`,
    `## Contact\n\n${contactNote} The fastest way is a direct message on X (@${personal.username}).`,
  ];

  return new Response(`${sections.filter(Boolean).join('\n\n')}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
