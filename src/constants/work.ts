export interface WorkItem {
  company: string;
  href: string;
  title: string;
  location: string;
  start: string;
  end: string | null;
  /** Leave out summary and stack when the employer's work is private. */
  summary?: string;
  stack?: string[];
}

export const work: WorkItem[] = [
  {
    company: 'BrainFog Technologies',
    href: 'https://brainfogagency.com/',
    title: 'Full Stack Developer',
    location: 'Mumbai, India',
    start: 'Sep 2026',
    end: null,
  },
  {
    company: 'Landmark Aquatec',
    href: 'https://landmarkaquatec.com/',
    title: 'Software Developer',
    location: 'Mumbai, India',
    start: 'May 2024',
    end: 'Sep 2026',
    summary:
      'I built the distributed IoT platform behind their water- and sewage-treatment products. Live readings from sensors, pumps and valves travel over MQTT and AWS IoT Core to Python services, then to dashboards for each site and customer.',
    stack: [
      'Python',
      'FastAPI',
      'AWS IoT Core',
      'MQTT',
      'Google Cloud',
      'Firestore',
      'Next.js',
    ],
  },
];
