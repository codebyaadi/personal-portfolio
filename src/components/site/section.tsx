import type { ReactNode } from 'react';

/** A home-page section: landmark, heading and the vertical rhythm. */
export function Section({
  id,
  heading,
  children,
}: {
  id: string;
  heading: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className='container-page py-10 sm:py-14'
    >
      <h2 id={`${id}-heading`} className='text-section'>
        {heading}
      </h2>
      <div className='mt-8 sm:mt-10'>{children}</div>
    </section>
  );
}
