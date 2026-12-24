import type { ComponentProps } from 'react';
import { ArrowUpRightIcon } from '@/components/icons';
import { cn } from '@/lib/utils';
import { NewTabNote } from './new-tab-note';

/** Inline link that leaves the site: opens a new tab and says so. */
export function TextLink({
  className,
  children,
  about,
  ...props
}: Omit<ComponentProps<'a'>, 'about'> & {
  /** Names the subject when the visible label repeats, e.g. "of Upzy". */
  about?: string;
}) {
  return (
    <a
      target='_blank'
      rel='noopener noreferrer'
      className={cn(
        'text-brand inline-flex min-h-7 items-center gap-1 font-semibold underline-offset-4 hover:underline',
        className
      )}
      {...props}
    >
      {children}
      {about ? <span className='sr-only'> {about}</span> : null}
      <NewTabNote />
      <ArrowUpRightIcon className='size-4 shrink-0' aria-hidden />
    </a>
  );
}
