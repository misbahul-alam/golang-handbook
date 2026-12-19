export interface SectionInfo {
  id: string;
  title: string;
  description: string;
  href: string;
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
    highlights: ['Installation', 'Toolchain', 'Modules'],
  },
  {
    id: 'fundamentals',
    title: 'Fundamentals',
    description:
      'Types, functions, collections, methods, interfaces, errors, generics, and reflection.',
    href: '/docs/fundamentals/variables',
    highlights: ['Types & collections', 'Interfaces', 'Generics'],
  },
  {
    id: 'concurrency',
    title: 'Concurrency',
    description:
      'Goroutines, channels, select, sync primitives, context, and concurrency patterns.',
    href: '/docs/concurrency/introduction',
    highlights: ['Channels', 'Context', 'Patterns'],
  },
  {
    id: 'standard-library',
    title: 'Standard Library',
    description:
      'Practical guides to the packages shipped with every Go distribution — no dependencies.',
    href: '/docs/standard-library/fmt',
    highlights: ['fmt & strings', 'net/http', 'database/sql'],
  },
  {
    id: 'essential-packages',
    title: 'Essential Packages',
    description:
      'Production-tested third-party libraries for HTTP, gRPC, databases, messaging, and observability.',
    href: '/docs/essential-packages/gin',
    highlights: ['Web frameworks', 'Databases', 'Observability'],
  },
  {
    id: 'testing',
    title: 'Testing',
    description:
      'Unit, table-driven, integration, benchmark, fuzz, mocking, and coverage workflows.',
    href: '/docs/testing/unit-testing',
    highlights: ['Table-driven tests', 'Fuzzing', 'Coverage'],
  },
  {
    id: 'best-practices',
    title: 'Best Practices',
    description:
      'Idiomatic Go, naming, project layout, performance, memory, and code review.',
    href: '/docs/best-practices/idiomatic-go',
    highlights: ['Idiomatic Go', 'Performance', 'Code review'],
  },
];

export const startingPoints = [
  {
    label: 'New to Go',
    title: 'Install Go and write a first program',
    href: '/docs/getting-started/installation',
  },
  {
    label: 'Coming from another language',
    title: 'Why Go looks the way it does',
    href: '/docs/getting-started/why-go',
  },
  {
    label: 'Here for concurrency',
    title: 'Goroutines, channels, and when to use them',
    href: '/docs/concurrency/introduction',
  },
];

export const tasks = [
  {
    category: 'Getting Started',
    title: 'Set up a working Go environment',
    description: 'Install the toolchain, check your paths, and create a first module.',
    href: '/docs/getting-started/installation',
  },
  {
    category: 'Fundamentals',
    title: 'Slices without surprises',
    description: 'Length, capacity, aliasing, and the bugs that follow from them.',
    href: '/docs/fundamentals/slices',
  },
  {
    category: 'Concurrency',
    title: 'Stop work when a request is cancelled',
    description: 'Pass context through handlers, queries, and goroutines.',
    href: '/docs/concurrency/context',
  },
  {
    category: 'Standard Library',
    title: 'Serve JSON with net/http',
    description: 'Routing, handlers, encoding, and graceful shutdown.',
    href: '/docs/standard-library/net-http',
  },
  {
    category: 'Testing',
    title: 'Write a table-driven test',
    description: 'Cases, subtests, and failure output that points to the problem.',
    href: '/docs/testing/table-driven-testing',
  },
  {
    category: 'Getting Started',
    title: 'Lay out a project that will grow',
    description: 'cmd, internal, packages, and where dependencies belong.',
    href: '/docs/getting-started/project-structure',
  },
  {
    category: 'Best Practices',
    title: 'Handle an error once',
    description: 'Wrap, return, or log at the right layer — not all three.',
    href: '/docs/best-practices/error-handling',
  },
  {
    category: 'Essential Packages',
    title: 'Pick a database layer',
    description: 'pgx, database/sql, GORM, and sqlc, and the trade-offs between them.',
    href: '/docs/essential-packages/pgx',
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

export const principles = [
  {
    title: 'Standard library first',
    description:
      'Start with what ships with Go. Third-party packages appear where they earn their place, with the trade-offs spelled out.',
  },
  {
    title: 'Examples that run',
    description:
      'Most examples are small, complete programs rather than fragments, so you can copy them into a file and see what happens.',
  },
  {
    title: 'Edited in the open',
    description:
      'Every page is plain MDX in one repository. Mistakes get fixed in public, and the history stays readable.',
  },
];
