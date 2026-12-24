import {
  type Icon,
  BrowserIcon,
  CloudIcon,
  CodeIcon,
  DatabaseIcon,
  ServerIcon,
  BrainIcon,
} from '@/components/icons';

export interface SkillGroup {
  category: string;
  icon: Icon;
  items: string[];
}

/**
 * Only what I use now. Never tie an item to a private employer project.
 */
export const skillGroups: SkillGroup[] = [
  {
    category: 'AI',
    icon: BrainIcon,
    items: [
      'MCP',
      'Claude API',
      'Claude Agent SDK',
      'OpenAI API',
      'Gemini API',
      'LangGraph',
      'LangChain',
      'RAG',
      'Evals',
      'Model routing',
      'On-device inference',
      'Speech-to-text',
      'Text-to-speech',
    ],
  },
  {
    category: 'Systems',
    icon: ServerIcon,
    items: [
      'Event-driven architecture',
      'Job queues',
      'Realtime streaming',
      'MQTT',
      'FastAPI',
      'ElysiaJS',
      'Node.js',
    ],
  },
  {
    category: 'Languages',
    icon: CodeIcon,
    items: ['TypeScript', 'Python', 'Go', 'Rust', 'Kotlin'],
  },
  {
    category: 'Data',
    icon: DatabaseIcon,
    items: ['PostgreSQL', 'pgvector', 'Drizzle', 'SQLite', 'Firestore'],
  },
  {
    category: 'Cloud',
    icon: CloudIcon,
    items: ['AWS', 'Google Cloud', 'Docker', 'GitHub Actions'],
  },
  {
    category: 'Interfaces',
    icon: BrowserIcon,
    items: [
      'React',
      'Next.js',
      'Svelte',
      'Tailwind CSS',
      'WebAssembly',
      'Android',
    ],
  },
];
