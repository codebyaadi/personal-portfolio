import {
  type Icon,
  GithubIcon,
  LinkedinIcon,
  XIcon,
  YoutubeIcon,
} from '@/components/icons';

export interface SocialLink {
  name: string;
  handle: string;
  url: string;
  icon: Icon;
}

export const socials: SocialLink[] = [
  {
    name: 'GitHub',
    handle: '@codebyaadi',
    url: 'https://github.com/codebyaadi',
    icon: GithubIcon,
  },
  {
    name: 'LinkedIn',
    handle: 'in/codebyaadi',
    url: 'https://www.linkedin.com/in/codebyaadi',
    icon: LinkedinIcon,
  },
  {
    name: 'X',
    handle: '@codebyaadi',
    url: 'https://x.com/codebyaadi',
    icon: XIcon,
  },
  {
    name: 'YouTube',
    handle: '@codebyaadi',
    url: 'https://www.youtube.com/@codebyaadi',
    icon: YoutubeIcon,
  },
];

/** Preferred way to reach out. */
export const contactNote =
  'Bring me an agent that needs guardrails, a system to untangle, or an idea you want to think through. I work full-time and I’m not looking for a new role, but I’m always up for an interesting problem. Send a message with a real question and we’ll start there.';
