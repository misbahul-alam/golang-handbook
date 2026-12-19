import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { SearchButton } from '@/components/shared/search-button';
import { startingPoints } from './sections';

export function Hero({ totalGuides }: { totalGuides: number }) {
  return (
    <section className="border-b border-fd-border">
      <div className="mx-auto grid w-full max-w-6xl gap-14 px-4 pb-16 pt-14 sm:px-6 md:pb-24 md:pt-20 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-20">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-fd-muted-foreground">
            Open-source Go documentation
          </p>

          <h1 className="mt-5 font-serif text-6xl font-medium leading-[0.98] tracking-[-0.025em] sm:text-7xl md:text-[5.2rem]">
            GoLang
            <span className="block italic text-fd-primary">Handbook</span>
          </h1>

          <p className="mt-7 max-w-xl text-lg leading-8 text-fd-muted-foreground">
            Most Go material tells you what the language does. This handbook tries to tell you what
            to reach for, what to avoid, and why — with complete examples and few detours.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
            <Link
              href="/docs/getting-started/introduction"
              className="inline-flex h-10 items-center gap-2 rounded-md bg-fd-primary px-4 font-medium text-fd-primary-foreground transition-colors hover:bg-fd-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fd-ring"
            >
              Start reading
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <Link
              href="#contents"
              className="underline decoration-fd-border underline-offset-4 transition-colors hover:decoration-fd-primary"
            >
              Table of contents
            </Link>
            <Link
              href="/docs"
              className="underline decoration-fd-border underline-offset-4 transition-colors hover:decoration-fd-primary"
            >
              All topics
            </Link>
          </div>

          <div className="mt-8 max-w-sm">
            <SearchButton />
          </div>
        </div>

        <aside className="border-t border-fd-border pt-6 lg:border-l lg:border-t-0 lg:pl-7 lg:pt-1">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-fd-muted-foreground">
            Where to begin
          </p>

          <ul className="mt-5 space-y-5">
            {startingPoints.map((point) => (
              <li key={point.href}>
                <Link href={point.href} className="group block">
                  <span className="block font-mono text-[10px] uppercase tracking-wider text-fd-muted-foreground/80">
                    {point.label}
                  </span>
                  <span className="mt-1 block font-serif text-lg leading-snug underline-offset-4 group-hover:underline">
                    {point.title}
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          <p className="mt-8 border-t border-fd-border pt-4 font-mono text-[11px] leading-5 text-fd-muted-foreground">
            {totalGuides} guides across 7 chapters
          </p>
        </aside>
      </div>
    </section>
  );
}
