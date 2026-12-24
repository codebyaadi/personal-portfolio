import { TextLink } from '@/components/ui/text-link';
import { work } from '@/constants';
import { Section } from './section';

/** "Sep 2026", with the machine-readable date alongside. */
function Month({ label }: { label: string }) {
  const iso = new Date(`1 ${label} UTC`).toISOString().slice(0, 7);
  return <time dateTime={iso}>{label}</time>;
}

export function Experience() {
  return (
    <Section id='experience' heading='Where I’ve worked'>
      <ol role='list' className='divide-y border-y'>
        {work.map((w) => (
          <li
            key={w.company}
            className='grid gap-x-12 gap-y-2 py-8 md:grid-cols-[14rem_1fr]'
          >
            <p className='text-muted text-sm tabular-nums md:pt-1'>
              <Month label={w.start} /> to{' '}
              {w.end ? <Month label={w.end} /> : 'now'}
            </p>
            <div>
              <h3 className='text-title'>{w.title}</h3>
              <TextLink href={w.href} className='mt-1'>
                {w.company}
              </TextLink>
              {w.summary && (
                <p className='text-muted mt-3 max-w-prose'>{w.summary}</p>
              )}
              {w.stack && (
                <p className='text-muted mt-3 text-sm'>{w.stack.join(', ')}</p>
              )}
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
