import { personal } from '@/constants';
import { ogCard } from '@/lib/og-card';

export const alt = `${personal.name}, ${personal.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return ogCard({
    lines: [...personal.headline],
    fontSize: 80,
    left: personal.role,
    right: 'codebyaadi.com',
  });
}
