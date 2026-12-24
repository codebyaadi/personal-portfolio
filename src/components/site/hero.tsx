import Image from 'next/image';
import { ButtonLink } from '@/components/ui/button-link';
import { personal } from '@/constants';

export function Hero() {
  return (
    <section
      aria-labelledby='home-heading'
      className='container-page grid items-center gap-8 pt-10 pb-14 sm:pt-16 md:grid-cols-[1fr_16rem] md:gap-12 lg:grid-cols-[1fr_18rem] lg:gap-16 lg:pt-20'
    >
      <Image
        src={personal.avatarUrl}
        alt={`Portrait of ${personal.name}`}
        width={576}
        height={576}
        priority
        sizes='(min-width: 1024px) 18rem, (min-width: 768px) 16rem, 6rem'
        className='rounded-card md:rounded-panel size-24 object-cover md:order-last md:aspect-[4/5] md:size-full'
      />
      <div className='min-w-0'>
        <h1 id='home-heading' className='text-display'>
          {personal.headline.map((line) => (
            <span key={line} className='block'>
              {line}{' '}
            </span>
          ))}
        </h1>
        <p className='text-muted text-lead mt-6 max-w-prose'>
          {personal.intro}
        </p>
        <div className='mt-8 flex flex-wrap gap-3'>
          <ButtonLink href='#projects'>See what I’ve built</ButtonLink>
          <ButtonLink href='#contact' variant='outline'>
            Get in touch
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
