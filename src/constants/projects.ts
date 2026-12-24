export interface ProjectLink {
  label: 'Source' | 'Live';
  href: string;
}

export interface Project {
  slug: string;
  name: string;
  /** Honest state of the project. */
  status: string;
  tagline: string;
  /** Two or three short sentences, shown on the page. */
  summary: string;
  /** Longer version, used in structured data. */
  description: string;
  /** Shown for the featured (first) project. */
  highlights: string[];
  stack: string[];
  /** No Source link means the repo is private. */
  links: ProjectLink[];
}

/**
 * Featured work. Copy is drawn from each repo's README, code or live site;
 * nothing is invented.
 */
export const projects: Project[] = [
  {
    slug: 'upzy',
    name: 'Upzy',
    status: 'In development',
    tagline: 'Know it’s down before your customers do',
    summary:
      'Upzy checks your sites every minute and scans what they expose to the internet. Its AI explains what broke, suggests the likely cause and drafts the postmortem.',
    description:
      'Uptime monitoring and external attack-surface security for small teams. Event-driven workers run checks and scans, a read-only MCP server opens the data to AI tools, and opt-in AI explains findings, triages incidents and drafts postmortems.',
    highlights: [
      'A read-only MCP server, so tools like Claude Code can query your monitoring',
      'Finds past incidents that failed the same way, using vector search in Postgres',
      'Alerts never depend on AI: if a model is down, you still get told',
    ],
    stack: [
      'TypeScript',
      'Go',
      'Bun',
      'ElysiaJS',
      'Next.js',
      'PostgreSQL',
      'pgvector',
      'MCP',
    ],
    links: [
      { label: 'Live', href: 'https://upzy.codebyaadi.com' },
      { label: 'Source', href: 'https://github.com/codebyaadi/upzy-oss' },
    ],
  },
  {
    slug: 'dharini',
    name: 'Dharini',
    status: 'In development',
    tagline: 'A voice layer for everything you own',
    summary:
      'A voice assistant with a Rust core and an Android app. It detects speech and runs simple commands on the phone. The rest goes to a model you choose, with a hard cap on spending.',
    description:
      'A speech-first personal assistant. An Android app detects speech and runs simple commands on the device; a Rust core handles speech-to-text, language models with fallbacks, memory, tool calls over MCP and a cost ledger with daily and monthly caps.',
    highlights: [],
    stack: ['Rust', 'Kotlin', 'Android', 'MCP', 'Protobuf', 'SQLite'],
    links: [{ label: 'Live', href: 'https://avni.codebyaadi.com' }],
  },
  {
    slug: 'tachyon-lab',
    name: 'Tachyon Lab',
    status: 'Early, open source',
    tagline: 'Learn physics by running the experiment',
    summary:
      'Classical and quantum simulations that run entirely in your browser. You predict, run, then compare with the exact answer. A failing physics test blocks the build.',
    description:
      'A free, open-source web lab of interactive classical and quantum mechanics simulations. A Rust solver compiled to WebAssembly runs in a Web Worker with a WebGL2 plot, and every solver is tested against analytic results.',
    highlights: [],
    stack: ['Rust', 'WebAssembly', 'WebGL2', 'SvelteKit'],
    links: [
      { label: 'Live', href: 'https://tachyon-lab.pages.dev' },
      { label: 'Source', href: 'https://github.com/codebyaadi/tachyon-lab' },
    ],
  },
];

export interface MoreProject {
  name: string;
  blurb: string;
  href: string;
}

/** Smaller open-source work. */
export const moreProjects: MoreProject[] = [
  {
    name: 'Keel',
    blurb:
      'A SaaS starter with sign-in, organisations, email and a typed API already wired up.',
    href: 'https://github.com/codebyaadi/keel',
  },
  {
    name: 'utilstash',
    blurb: 'A published TypeScript package of small, typed helpers.',
    href: 'https://github.com/codebyaadi/utilstash',
  },
];
