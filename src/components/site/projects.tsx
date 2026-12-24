import { ButtonLink } from '@/components/ui/button-link';
import { TextLink } from '@/components/ui/text-link';
import { moreProjects, projects } from '@/constants';
import type { Project } from '@/constants/projects';
import { Section } from './section';

/** The one loud element on the page. Only the first project gets it. */
function FeaturedProject({ project }: { project: Project }) {
  return (
    <article className='bg-feature text-on-feature rounded-panel grid gap-10 p-7 sm:p-12 lg:grid-cols-[1.2fr_1fr] lg:gap-14'>
      <div className='flex flex-col items-start'>
        <h3 className='text-headline'>{project.name}</h3>
        <p className='text-title mt-3'>{project.tagline}</p>
        <p className='text-feature-muted mt-5 max-w-prose'>{project.summary}</p>
        <div className='mt-8 flex flex-wrap gap-x-6 gap-y-3 lg:mt-auto lg:pt-8'>
          {project.links.map((l, i) =>
            i === 0 ? (
              <ButtonLink
                key={l.href}
                href={l.href}
                variant='inverted'
                external
              >
                Try {project.name}
              </ButtonLink>
            ) : (
              <TextLink
                key={l.href}
                href={l.href}
                about={`of ${project.name}`}
                className='text-on-feature focus-visible:outline-on-feature min-h-11 text-sm'
              >
                Read the source
              </TextLink>
            )
          )}
        </div>
      </div>
      <div className='text-sm'>
        <ul role='list' className='divide-on-feature/15 divide-y'>
          {project.highlights.map((h) => (
            <li key={h} className='py-4 first:pt-0'>
              {h}
            </li>
          ))}
        </ul>
        <p className='border-on-feature/15 text-feature-muted border-t pt-4'>
          {project.status}. Built with {project.stack.join(', ')}.
        </p>
      </div>
    </article>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className='bg-card rounded-card flex flex-col border p-6 sm:p-7'>
      <div className='flex items-baseline justify-between gap-4'>
        <h3 className='text-title'>{project.name}</h3>
        <p className='text-muted text-sm'>{project.status}</p>
      </div>
      <p className='mt-1 font-medium'>{project.tagline}</p>
      <p className='text-muted mt-4'>{project.summary}</p>
      <p className='text-muted mt-4 text-sm'>{project.stack.join(', ')}</p>
      <div className='mt-auto flex flex-wrap gap-x-5 gap-y-2 pt-6 text-sm'>
        {project.links.map((l) => (
          <TextLink
            key={l.href}
            href={l.href}
            about={l.label === 'Source' ? `of ${project.name}` : undefined}
          >
            {l.label === 'Live' ? `Visit ${project.name}` : 'Read the source'}
          </TextLink>
        ))}
      </div>
    </article>
  );
}

export function Projects() {
  const [featured, ...rest] = projects;

  return (
    <Section id='projects' heading='Things I’ve built'>
      <FeaturedProject project={featured} />
      <div className='mt-4 grid gap-4 lg:grid-cols-2'>
        {rest.map((p) => (
          <ProjectCard key={p.slug} project={p} />
        ))}
      </div>

      <h3 className='text-title mt-12'>Also open source</h3>
      <ul role='list' className='mt-4 grid gap-x-12 gap-y-6 sm:grid-cols-2'>
        {moreProjects.map((p) => (
          <li key={p.name}>
            <TextLink href={p.href}>{p.name}</TextLink>
            <p className='text-muted mt-1 text-sm'>{p.blurb}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
