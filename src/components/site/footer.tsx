import Link from 'next/link';
import { personal } from '@/constants';

export function Footer() {
  return (
    <footer className='container-page text-muted flex items-center justify-between gap-6 pt-4 pb-10 text-sm'>
      <p>
        {/* oxlint-disable-next-line react/purity -- rendered on the server, hourly */}
        © {new Date().getFullYear()} {personal.name}
      </p>
      <Link
        href='/blog'
        className='hover:text-foreground inline-flex min-h-11 items-center transition-colors duration-150'
      >
        Writing
      </Link>
    </footer>
  );
}
