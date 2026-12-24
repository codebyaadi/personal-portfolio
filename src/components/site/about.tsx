import { personal, skillGroups } from '@/constants';
import { Section } from './section';

export function About() {
  return (
    <Section id='about' heading='How I work'>
      <div className='grid gap-12 lg:grid-cols-2 lg:gap-16'>
        <div className='text-lead max-w-prose space-y-5'>
          {personal.about.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <div id='skills'>
          <h3 className='text-title'>What I build with</h3>
          <dl className='mt-5 space-y-4'>
            {skillGroups.map((g) => (
              <div
                key={g.category}
                className='grid gap-x-6 gap-y-1 sm:grid-cols-[10rem_1fr]'
              >
                <dt className='flex h-[1.65rem] items-center gap-2.5 font-semibold'>
                  <g.icon className='text-brand size-5 shrink-0' aria-hidden />
                  {g.category}
                </dt>
                <dd className='text-muted'>{g.items.join(', ')}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Section>
  );
}
