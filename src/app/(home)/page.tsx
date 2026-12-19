import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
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
    icon: Rocket,
    pages: '8 pages',
  },
  {
    number: '02',
    title: 'Fundamentals',
    href: '/docs/fundamentals/variables',
    icon: BookOpen,
    pages: '23 pages',
  },
  {
    number: '03',
    title: 'Concurrency',
    href: '/docs/concurrency/introduction',
    icon: GitBranch,
    pages: '15 pages',
  },
  {
    number: '04',
    title: 'Standard Library',
    href: '/docs/standard-library/fmt',
    icon: Library,
    pages: '25 pages',
  },
  {
    number: '05',
    title: 'Essential Packages',
    href: '/docs/essential-packages/gin',
    icon: Package,
    pages: '20 pages',
  },
];

const startHere = [
  {
    title: 'Getting Started',
    href: '/docs/getting-started/introduction',
    icon: Rocket,
    pages: '8 pages',
    description: 'Install Go, set up your editor and write your first program.',
  },
  {
    title: 'Fundamentals',
    href: '/docs/fundamentals/variables',
    icon: BookOpen,
    pages: '23 pages',
    description:
      'Variables, types, functions, slices, maps, structs, interfaces and generics.',
  },
  {
    title: 'Concurrency',
    href: '/docs/concurrency/introduction',
    icon: GitBranch,
    pages: '15 pages',
    description: 'Goroutines, channels, context and the mistakes everyone makes at first.',
  },
];

const goDeeper = [
  {
    title: 'Standard Library',
    href: '/docs/standard-library/fmt',
    icon: Library,
    pages: '25 pages',
    description: "The packages you'll use most days, explained with short examples.",
  },
  {
    title: 'Essential Packages',
    href: '/docs/essential-packages/gin',
    icon: Package,
    pages: '20 pages',
    description: 'Routers, databases, queues, logging and CLI tools for real projects.',
  },
  {
    title: 'Testing',
    href: '/docs/testing/unit-testing',
    icon: FlaskConical,
    pages: '7 pages',
    description: 'Unit tests, integration tests, benchmarks, fuzzing and mocks.',
  },
  {
    title: 'Best Practices',
    href: '/docs/best-practices/idiomatic-go',
    icon: ShieldCheck,
    pages: '8 pages',
    description:
      'How experienced Go developers name things, handle errors, review code and keep services fast.',
  },
];

export default function HomePage() {
  return (
    <div className="flex-1">
      <section className="relative overflow-hidden border-b">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-60"
          style={{
            backgroundImage:
              'radial-gradient(circle, var(--color-fd-border) 1px, transparent 1px)',
            backgroundSize: '24px 24px',
            maskImage: 'radial-gradient(ellipse at center, black, transparent 78%)',
            WebkitMaskImage: 'radial-gradient(ellipse at center, black, transparent 78%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 top-1/4 size-80 rounded-full bg-fd-primary/10 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-10 size-96 rounded-full bg-fd-primary/10 blur-3xl"
        />

        <div className="relative mx-auto grid max-w-(--fd-layout-width) items-center gap-14 px-4 py-16 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:py-28">
          <div className="text-center lg:text-left">
            <span className="inline-flex items-center gap-1.5 rounded-full border bg-fd-card px-3 py-1 text-xs font-medium text-fd-muted-foreground">
              <Heart className="size-3.5 text-fd-primary" aria-hidden="true" />
              Free and open source
            </span>

            <h1 className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              Learn Go without wading through a{' '}
              <span className="text-fd-primary">textbook</span>
            </h1>

            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-fd-muted-foreground sm:text-lg lg:mx-0">
              Start with your first program, then move on to packages, concurrency and tests. Every
              page is short, uses real Go code and explains why things work the way they do.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
              <Link
                href="/docs/getting-started/introduction"
                className="inline-flex items-center gap-2 rounded-lg bg-fd-primary px-5 py-2.5 text-sm font-medium text-fd-primary-foreground transition-opacity hover:opacity-90"
              >
                Start from the top
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
              <Link
                href="/docs"
                className="inline-flex items-center gap-2 rounded-lg border bg-fd-card px-5 py-2.5 text-sm font-medium transition-colors hover:bg-fd-accent hover:text-fd-accent-foreground"
              >
                See all chapters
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
              </Link>{' '}
              if you want to fix a typo or add a page.
            </p>

            <dl className="mx-auto mt-10 grid max-w-md grid-cols-3 gap-6 border-t pt-6 text-left lg:mx-0">
              <div>
                <dt className="text-xs text-fd-muted-foreground">Pages</dt>
                <dd className="mt-1 text-2xl font-semibold tracking-tight">107</dd>
              </div>
              <div>
                <dt className="text-xs text-fd-muted-foreground">Chapters</dt>
                <dd className="mt-1 text-2xl font-semibold tracking-tight">7</dd>
              </div>
              <div>
                <dt className="text-xs text-fd-muted-foreground">Code examples</dt>
                <dd className="mt-1 text-2xl font-semibold tracking-tight">741</dd>
              </div>
            </dl>
          </div>

          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div
              aria-hidden="true"
              className="absolute -inset-3 rounded-3xl bg-fd-primary/10 blur-2xl"
            />
            <div
              aria-hidden="true"
              className="absolute -right-4 -top-4 hidden h-full w-full rotate-2 rounded-2xl border bg-fd-card/60 sm:block"
            />

            <div className="relative rounded-2xl border bg-fd-card p-2 shadow-xl shadow-black/5">
              <div className="rounded-xl border bg-fd-background/70 p-4">
                <div className="flex items-center justify-between border-b pb-3">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex size-7 items-center justify-center rounded-md bg-fd-primary/10 text-fd-primary">
                      <BookOpen className="size-4" aria-hidden="true" />
                    </span>
                    <span className="text-sm font-semibold">Where to start</span>
                  </div>
                  <span className="rounded-full border px-2 py-0.5 text-[11px] font-medium text-fd-muted-foreground">
                    7 chapters
                  </span>
                </div>

                <ul className="mt-3 space-y-1.5">
                  {heroChapters.map((item, index) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className={`group flex items-center gap-3 rounded-lg border px-3 py-2.5 transition-colors ${
                          index === 0
                            ? 'border-fd-primary/40 bg-fd-primary/5'
                            : 'border-transparent hover:border-fd-border hover:bg-fd-accent/40'
                        }`}
                      >
                        <span
                          className={`inline-flex size-8 shrink-0 items-center justify-center rounded-md ${
                            index === 0
                              ? 'bg-fd-primary text-fd-primary-foreground'
                              : 'bg-fd-muted text-fd-muted-foreground'
                          }`}
                        >
                          <item.icon className="size-4" aria-hidden="true" />
                        </span>
                        <span className="flex-1">
                          <span className="block text-sm font-medium">{item.title}</span>
                          <span className="block text-xs text-fd-muted-foreground">
                            {item.pages}
                          </span>
                        </span>
                        <span className="font-mono text-[11px] text-fd-muted-foreground">
                          {item.number}
                        </span>
                        <ArrowRight
                          className="size-3.5 text-fd-muted-foreground opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100"
                          aria-hidden="true"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="absolute -bottom-5 -left-3 hidden items-center gap-2.5 rounded-xl border bg-fd-card px-3.5 py-2.5 shadow-lg shadow-black/5 sm:flex">
              <span className="inline-flex size-8 items-center justify-center rounded-full bg-fd-primary/10 text-fd-primary">
                <CheckCircle2 className="size-4" aria-hidden="true" />
              </span>
              <span>
                <span className="block text-xs font-semibold">Code with context</span>
                <span className="block text-[11px] text-fd-muted-foreground">
                  Short examples, clear reasoning
                </span>
              </span>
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
              <span className="mt-4 text-xs font-medium text-fd-muted-foreground">
                {item.pages}
              </span>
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
              <span className="mt-4 text-xs font-medium text-fd-muted-foreground">
                {item.pages}
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="border-t bg-fd-muted/30">
        <div className="mx-auto max-w-3xl px-4 py-16 text-center sm:py-20">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Written to be read</h2>
          <p className="mt-4 leading-relaxed text-fd-muted-foreground">
            There are no videos to watch and no sign-up. Just pages you can read at your own pace,
            with short examples you can follow one line at a time. If something is confusing, that's
            a bug in the writing and you're welcome to open an issue.
          </p>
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
