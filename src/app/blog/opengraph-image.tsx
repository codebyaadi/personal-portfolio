import { personal } from '@/constants';
import { ogCard } from '@/lib/og-card';

export const alt = `Writing by ${personal.name}: notes on AI, backend systems and the web`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function BlogImage() {
  return ogCard({
    lines: ['Notes on AI, backend systems and the web.'],
    fontSize: 80,
    left: personal.name,
    right: 'codebyaadi.com/blog',
  });
}
