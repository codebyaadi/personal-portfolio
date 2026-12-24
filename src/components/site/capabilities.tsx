import { capabilities } from '@/constants';
import { Section } from './section';

export function Capabilities() {
  return (
    <Section id='capabilities' heading='What I engineer'>
      <ul role='list' className='grid gap-x-12 gap-y-10 sm:grid-cols-2'>
        {capabilities.map((c) => (
          <li key={c.title}>
            <c.icon className='text-brand size-7' aria-hidden />
            <h3 className='text-title mt-4'>{c.title}</h3>
            <p className='text-muted mt-2 max-w-prose'>{c.body}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
