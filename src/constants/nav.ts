export interface NavItem {
  id: string;
  label: string;
  href: string;
  /** Hidden on phones, where the header has no room for it. */
  wideOnly?: boolean;
}

/** Header links, in page order. */
export const sectionNav: NavItem[] = [
  { id: 'projects', label: 'Work', href: '/#projects' },
  { id: 'experience', label: 'Experience', href: '/#experience' },
  { id: 'about', label: 'About', href: '/#about' },
  { id: 'writing', label: 'Writing', href: '/blog', wideOnly: true },
];
