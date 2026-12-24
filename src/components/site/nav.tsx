import Link from 'next/link';
import { sectionNav } from '@/constants';
import { cn } from '@/lib/utils';
import { ThemeToggle } from '@/components/theme-toggle';

/** Wordmark, section links and the theme toggle. Small enough to need no menu. */
export function Nav() {
  return (
    <header className='bg-background/85 sticky top-0 z-40 backdrop-blur-md'>
      <div className='container-page flex min-h-16 flex-wrap items-center justify-between gap-x-1'>
        <Link
          href='/'
          className='inline-flex min-h-11 items-center text-xl font-extrabold tracking-[-0.04em]'
        >
          aadi<span className='text-brand'>.</span>
          <span className='sr-only'> Aditya Rajbhar, home</span>
        </Link>
        <div className='flex flex-wrap items-center sm:gap-2'>
          <nav
            aria-label='Main'
            className='flex flex-wrap items-center sm:gap-2'
          >
            {sectionNav.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                className={cn(
                  'text-muted hover:text-foreground min-h-11 items-center px-1 text-sm font-medium transition-colors duration-150 min-[360px]:px-2 sm:px-3',
                  item.wideOnly ? 'hidden sm:inline-flex' : 'inline-flex'
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
