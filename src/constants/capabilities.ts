import {
  type Icon,
  McpIcon,
  RobotIcon,
  ShieldCheckIcon,
  WorkflowIcon,
} from '@/components/icons';

export interface Capability {
  title: string;
  icon: Icon;
  /** What I build, then the project that proves it. */
  body: string;
}

/** Every claim here can be checked in a public repo or on a project's site. */
export const capabilities: Capability[] = [
  {
    title: 'MCP servers and tools',
    icon: McpIcon,
    body: 'Upzy has its own MCP server, so Claude Code can ask what broke last night. Keys are scoped, they expire, and every tool is read-only.',
  },
  {
    title: 'Agents that ask first',
    icon: RobotIcon,
    body: 'Dharini’s agent calls tools over MCP. Before it does anything risky, it reads the action back and waits for a clear yes.',
  },
  {
    title: 'Evals and guardrails',
    icon: ShieldCheckIcon,
    body: 'Upzy’s AI is tested every week against prompt injection, leaked secrets and invented numbers. Output is checked against a schema, and spending has a daily cap.',
  },
  {
    title: 'Event-driven systems',
    icon: WorkflowIcon,
    body: 'Upzy runs on a Postgres job queue that wakes workers as events arrive. Go agents in other regions run checks and report back, with no database access.',
  },
];
