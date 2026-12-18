import {
  BookOpen,
  Cpu,
  FlaskConical,
  Library,
  Package,
  Rocket,
  ShieldCheck,
} from 'lucide-react';

export interface SectionInfo {
  id: string;
  title: string;
  description: string;
  href: string;
  icon: typeof Rocket;
  highlights: string[];
}

/**
 * Top-level chapters of the handbook. Counts are derived from the loaded source
 * at build time so the homepage always matches the real navigation tree.
 */
export const sections: SectionInfo[] = [
  {
    id: 'getting-started',
    title: 'Getting Started',
    description:
      'Install Go, understand the toolchain, and build your first module from scratch.',
    href: '/docs/getting-started/introduction',
    icon: Rocket,
    highlights: ['Installation', 'Toolchain', 'Modules'],
  },
  {
    id: 'fundamentals',
    title: 'Fundamentals',
    description:
      'Types, functions, collections, methods, interfaces, errors, generics, and reflection.',
    href: '/docs/fundamentals/variables',
    icon: BookOpen,
    highlights: ['Types & collections', 'Interfaces', 'Generics'],
  },
  {
    id: 'concurrency',
    title: 'Concurrency',
    description:
      'Goroutines, channels, select, sync primitives, context, and concurrency patterns.',
    href: '/docs/concurrency/introduction',
    icon: Cpu,
    highlights: ['Channels', 'Context', 'Patterns'],
  },
  {
    id: 'standard-library',
    title: 'Standard Library',
    description:
      'Practical guides to the packages shipped with every Go distribution — no dependencies.',
    href: '/docs/standard-library/fmt',
    icon: Library,
    highlights: ['fmt & strings', 'net/http', 'database/sql'],
  },
  {
    id: 'essential-packages',
    title: 'Essential Packages',
    description:
      'Production-tested third-party libraries for HTTP, gRPC, databases, messaging, and observability.',
    href: '/docs/essential-packages/gin',
    icon: Package,
    highlights: ['Web frameworks', 'Databases', 'Observability'],
  },
  {
    id: 'testing',
    title: 'Testing',
    description:
      'Unit, table-driven, integration, benchmark, fuzz, mocking, and coverage workflows.',
    href: '/docs/testing/unit-testing',
    icon: FlaskConical,
    highlights: ['Table-driven tests', 'Fuzzing', 'Coverage'],
  },
  {
    id: 'best-practices',
    title: 'Best Practices',
    description:
      'Idiomatic Go, naming, project layout, performance, memory, and code review.',
    href: '/docs/best-practices/idiomatic-go',
    icon: ShieldCheck,
    highlights: ['Idiomatic Go', 'Performance', 'Code review'],
  },
];

export const learningPath = [
  {
    step: 1,
    title: 'Set up your Go environment',
    description:
      'Install the Go toolchain, learn the workspace model, and create your first module.',
    href: '/docs/getting-started/installation',
  },
  {
    step: 2,
    title: 'Learn the language fundamentals',
    description:
      'Master types, control flow, functions, slices, maps, structs, interfaces, and error handling.',
    href: '/docs/fundamentals/variables',
  },
  {
    step: 3,
    title: 'Write concurrent programs',
    description:
      'Understand goroutines, channels, select, and synchronization primitives before using them in production.',
    href: '/docs/concurrency/introduction',
  },
  {
    step: 4,
    title: 'Explore the standard library',
    description:
      'Reach for battle-tested standard library packages before adding third-party dependencies.',
    href: '/docs/standard-library/fmt',
  },
  {
    step: 5,
    title: 'Test and ship production services',
    description:
      'Adopt testing workflows, essential packages, and the idioms that keep Go codebases maintainable.',
    href: '/docs/essential-packages/gin',
  },
];
