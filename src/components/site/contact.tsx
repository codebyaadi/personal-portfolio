import { ArrowUpRightIcon } from '@/components/icons';
import { ButtonLink } from '@/components/ui/button-link';
import { NewTabNote } from '@/components/ui/new-tab-note';
import { contactNote, socials } from '@/constants';

export function Contact() {
  const x = socials.find((s) => s.name === 'X') ?? socials[0];

  return (
    <section
      id='contact'
      aria-labelledby='contact-heading'
      className='container-page py-10 sm:py-14'
    >
      <div className='bg-card rounded-panel grid gap-10 border p-7 sm:p-12 md:grid-cols-[1fr_auto] md:gap-16'>
        <div>
          <h2 id='contact-heading' className='text-section'>
            Got a problem worth solving?
          </h2>
          <p className='text-muted text-lead mt-4 max-w-prose'>{contactNote}</p>
          <ButtonLink href={x.url} external className='mt-8'>
            Message me on X
          </ButtonLink>
        </div>
        <ul
          role='list'
          aria-label='Elsewhere'
          className='grid grid-cols-2 content-center gap-x-8 md:grid-cols-1'
        >
          {socials.map((s) => (
            <li key={s.name}>
              <a
                href={s.url}
                target='_blank'
                rel='me noopener noreferrer'
                className='text-muted hover:text-foreground inline-flex min-h-11 items-center gap-3 text-sm font-medium transition-colors duration-150'
              >
                <s.icon className='size-5' aria-hidden />
                {s.name}
                <NewTabNote />
                <ArrowUpRightIcon
                  className='-ml-1.5 size-4 shrink-0'
                  aria-hidden
                />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
