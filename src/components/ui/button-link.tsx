import type { ComponentProps } from 'react';
import { ArrowUpRightIcon } from '@/components/icons';
import { cn } from '@/lib/utils';
import { NewTabNote } from './new-tab-note';

const variants = {
  primary: 'bg-primary text-on-primary hover:bg-primary/85',
  outline: 'border-control hover:bg-accent',
  /** Only for use on the feature panel. */
  inverted:
    'bg-spark text-feature hover:bg-spark/85 focus-visible:outline-on-feature',
};

/**
 * A real link in a pill. At most one `primary` per section. The border is
 * transparent on filled buttons so they keep an edge in forced-colours mode.
 */
export function ButtonLink({
  variant = 'primary',
  external = false,
  className,
  children,
  ...props
}: ComponentProps<'a'> & {
  variant?: keyof typeof variants;
  /** Opens a new tab, and says so. */
  external?: boolean;
}) {
  return (
    <a
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : null)}
      className={cn(
        'inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-transparent px-6 py-2 text-sm font-semibold transition-colors duration-150',
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
      {external ? (
        <>
          <NewTabNote />
          <ArrowUpRightIcon className='size-4 shrink-0' aria-hidden />
        </>
      ) : null}
    </a>
  );
}
