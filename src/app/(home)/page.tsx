import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  FlaskConical,
  GitBranch,
  Heart,
  Library,
  Package,
  Rocket,
  ShieldCheck,
} from 'lucide-react';
import { githubRepoUrl } from '@/lib/shared';

const heroChapters = [
  {
    number: '01',
    title: 'Getting Started',
    href: '/docs/getting-started/introduction',
    description: 'Install Go and run your first program.',
  },
  {
    number: '02',
    title: 'Fundamentals',
    href: '/docs/fundamentals/variables',
    description: 'Types, functions, slices, maps and interfaces.',
  },
  {
    number: '03',
    title: 'Concurrency',
    href: '/docs/concurrency/introduction',
    description: 'Goroutines, channels and context.',
  },
  {
    number: '04',
    title: 'Standard Library',
    href: '/docs/standard-library/fmt',
    description: 'fmt, strings, io, net/http and more.',
  },
  {
    number: '05',
    title: 'Essential Packages',
    href: '/docs/essential-packages/gin',
    description: 'Web services, databases and CLI tools.',
  },
];

const startHere = [
  {
    title: 'Getting Started',
    href: '/docs/getting-started/introduction',
    icon: Rocket,
    description: 'Install Go, set up your editor and write your first program.',
  },
  {
    title: 'Fundamentals',
    href: '/docs/fundamentals/variables',
    icon: BookOpen,
    description:
      'Variables, types, functions, slices, maps, structs, interfaces and generics.',
  },
  {
    title: 'Concurrency',
    href: '/docs/concurrency/introduction',
    icon: GitBranch,
    description: 'Goroutines, channels, context and the mistakes everyone makes at first.',
  },
];

const goDeeper = [
  {
    title: 'Standard Library',
    href: '/docs/standard-library/fmt',
    icon: Library,
    description: "The packages you'll use most days, explained with short examples.",
  },
  {
    title: 'Essential Packages',
    href: '/docs/essential-packages/gin',
    icon: Package,
    description: 'Routers, databases, queues, logging and CLI tools for real projects.',
  },
  {
    title: 'Testing',
    href: '/docs/testing/unit-testing',
    icon: FlaskConical,
    description: 'Unit tests, integration tests, benchmarks, fuzzing and mocks.',
  },
  {
    title: 'Best Practices',
    href: '/docs/best-practices/idiomatic-go',
    icon: ShieldCheck,
    description:
      'How experienced Go developers name things, handle errors, review code and keep services fast.',
  },
];

export default function HomePage() {
  return (
    <div className="flex-1">
      <section className="border-b">
        <div className="mx-auto grid max-w-(--fd-layout-width) items-center gap-14 px-4 py-16 sm:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:py-28">
          <div className="text-center lg:text-left">
            <span className="inline-flex items-center gap-1.5 rounded-full border bg-fd-card px-3 py-1 text-xs font-medium text-fd-muted-foreground">
              <Heart className="size-3.5 text-fd-primary" aria-hidden="true" />
              Free and open source
            </span>

            <h1 className="mt-6 text-4xl font-bold tracking-tight text-balance sm:text-5xl lg:text-6xl">
              Learn Go one page at a time
            </h1>

            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-fd-muted-foreground sm:text-lg lg:mx-0">
              Start with your first program and work up to packages, concurrency and tests. The
              pages are short and focused, with Go examples and plain explanations of why things
              work the way they do.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
              <Link
                href="/docs/getting-started/introduction"
                className="inline-flex items-center gap-2 rounded-lg bg-fd-primary px-5 py-2.5 text-sm font-medium text-fd-primary-foreground transition-opacity hover:opacity-90"
              >
                Start with the basics
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
              <Link
                href="/docs"
                className="inline-flex items-center gap-2 rounded-lg border bg-fd-card px-5 py-2.5 text-sm font-medium transition-colors hover:bg-fd-accent hover:text-fd-accent-foreground"
              >
                Browse chapters
              </Link>
            </div>

            <p className="mt-4 text-xs text-fd-muted-foreground">
              The source is on{' '}
              <Link
                href={githubRepoUrl}
                target="_blank"
                rel="noreferrer"
                className="font-medium text-fd-foreground underline underline-offset-4 hover:text-fd-primary"
              >
                GitHub
              </Link>
              . Fix a typo, improve an explanation or add a page.
            </p>
          </div>

          <div className="mx-auto w-full max-w-md lg:max-w-none">
            <div className="overflow-hidden rounded-2xl border bg-fd-card">
              <div className="border-b bg-fd-muted/30 px-5 py-4">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex size-8 items-center justify-center rounded-lg bg-fd-primary/10 text-fd-primary">
                      <BookOpen className="size-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold">A path through Go</p>
                      <p className="text-xs text-fd-muted-foreground">
                        Start with the basics, then go deeper.
                      </p>
                    </div>
                  </div>
                  <span className="shrink-0 rounded-full border bg-fd-card px-2.5 py-0.5 text-[11px] text-fd-muted-foreground">
                    5 chapters
                  </span>
                </div>
              </div>

              <ol className="px-3 py-2">
                {heroChapters.map((item, index) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="group flex items-start gap-3 rounded-lg px-2 py-2.5 transition-colors hover:bg-fd-accent/40"
                    >
                      <span className="flex flex-col items-center">
                        <span
                          className={`flex size-7 shrink-0 items-center justify-center rounded-full border text-[11px] font-medium ${
                            index === 0
                              ? 'border-fd-primary bg-fd-primary text-fd-primary-foreground'
                              : 'bg-fd-card text-fd-muted-foreground'
                          }`}
                        >
                          {item.number}
                        </span>
                        {index < heroChapters.length - 1 && (
                          <span className="mt-1 h-6 w-px bg-fd-border" aria-hidden="true" />
                        )}
                      </span>
                      <span className="flex-1 pt-0.5">
                        <span className="block text-sm font-medium">{item.title}</span>
                        <span className="mt-0.5 block text-xs text-fd-muted-foreground">
                          {item.description}
                        </span>
                      </span>
                      <ArrowRight
                        className="mt-1.5 size-4 shrink-0 text-fd-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-fd-primary"
                        aria-hidden="true"
                      />
                    </Link>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-(--fd-layout-width) px-4 py-16 sm:py-20">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Start here if you&apos;re new to Go
          </h2>
          <p className="mt-2 text-fd-muted-foreground">
            These three chapters cover the basics in order. Read them front to back and you&apos;ll
            be able to write small programs and understand code other people wrote.
          </p>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {startHere.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group flex flex-col rounded-xl border bg-fd-card p-5 transition-colors hover:border-fd-primary/50 hover:bg-fd-accent/30"
            >
              <span className="inline-flex size-10 items-center justify-center rounded-lg bg-fd-primary/10 text-fd-primary">
                <item.icon className="size-5" aria-hidden="true" />
              </span>
              <h3 className="mt-4 flex items-center justify-between gap-2 text-base font-semibold">
                {item.title}
                <ArrowUpRight
                  className="size-4 text-fd-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fd-primary"
                  aria-hidden="true"
                />
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-fd-muted-foreground">
                {item.description}
              </p>
            </Link>
          ))}
        </div>

        <div className="mt-14 max-w-2xl">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Then read what you need</h2>
          <p className="mt-2 text-fd-muted-foreground">
            You don&apos;t have to read this part cover to cover. Pick a chapter when a project calls
            for it or dip in to learn something new.
          </p>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {goDeeper.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group flex flex-col rounded-xl border bg-fd-card p-5 transition-colors hover:border-fd-primary/50 hover:bg-fd-accent/30"
            >
              <span className="inline-flex size-10 items-center justify-center rounded-lg bg-fd-primary/10 text-fd-primary">
                <item.icon className="size-5" aria-hidden="true" />
              </span>
              <h3 className="mt-4 flex items-center justify-between gap-2 text-base font-semibold">
                {item.title}
                <ArrowUpRight
                  className="size-4 shrink-0 text-fd-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fd-primary"
                  aria-hidden="true"
                />
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-fd-muted-foreground">
                {item.description}
              </p>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-(--fd-layout-width) px-4 py-16 sm:py-20">
        <div className="flex flex-col items-center rounded-2xl border bg-fd-card px-6 py-12 text-center">
          <h2 className="max-w-xl text-2xl font-bold tracking-tight sm:text-3xl">
            Try your first program
          </h2>
          <p className="mt-3 max-w-xl text-fd-muted-foreground">
            Install Go, run hello world and see how the toolchain feels. It takes about five
            minutes.
          </p>
          <Link
            href="/docs/getting-started/installation"
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-fd-primary px-5 py-2.5 text-sm font-medium text-fd-primary-foreground transition-opacity hover:opacity-90"
          >
            Install Go
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
