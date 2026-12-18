import Link from 'next/link';
import { ArrowRight, CodeXml } from 'lucide-react';
import { Hero } from '@/components/home/hero';
import { DocumentationCard } from '@/components/home/documentation-card';
import { LearningPath } from '@/components/home/learning-path';
import { sections } from '@/components/home/sections';
import { source } from '@/lib/source';
import { contributingUrl, githubRepoUrl } from '@/lib/shared';

function countSectionPages(sectionId: string): number {
  const prefix = `/docs/${sectionId}/`;
  return source.getPages().filter((page) => page.url.startsWith(prefix)).length;
}

export default function HomePage() {
  const pages = source.getPages();
  const totalGuides = pages.filter((page) => page.url !== '/docs').length;

  return (
    <div className="flex flex-1 flex-col">
      <Hero />

      {/* Chapters */}
      <section className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 md:py-20">
        <div className="flex flex-col gap-2">
          <p className="text-xs font-semibold uppercase tracking-widest text-fd-primary">
            Explore the handbook
          </p>
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Everything you need to write idiomatic Go
          </h2>
          <p className="max-w-2xl text-sm leading-relaxed text-fd-muted-foreground sm:text-base">
            {totalGuides}+ focused guides covering the language, its standard library, and the
            packages teams rely on in production — each with runnable, commented examples.
          </p>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {sections.map((section) => (
            <DocumentationCard
              key={section.id}
              section={section}
              count={countSectionPages(section.id)}
            />
          ))}
        </div>
      </section>

      {/* Learning path */}
      <section className="border-y bg-fd-muted/30">
        <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 md:py-20">
          <div className="flex flex-col gap-2">
            <p className="text-xs font-semibold uppercase tracking-widest text-fd-primary">
              Learning path
            </p>
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              From first program to production service
            </h2>
            <p className="max-w-2xl text-sm leading-relaxed text-fd-muted-foreground sm:text-base">
              New to Go? Follow this recommended order. Already experienced? Jump straight to the
              chapter you need.
            </p>
          </div>

          <div className="mt-8">
            <LearningPath />
          </div>
        </div>
      </section>

      {/* Contribute */}
      <section className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 md:py-20">
        <div className="hero-glow flex flex-col items-start gap-6 rounded-2xl border p-6 sm:p-10 md:flex-row md:items-center md:justify-between">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Open source, built with the community
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-fd-muted-foreground sm:text-base">
              Every page is written in MDX and lives in the repository. Found an error, a missing
              topic, or a clearer way to explain something? Contributions are welcome.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href={githubRepoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-10 items-center gap-2 rounded-lg bg-fd-primary px-4 text-sm font-medium text-fd-primary-foreground transition-opacity hover:opacity-90"
            >
              <CodeXml className="size-4" aria-hidden="true" />
              View on GitHub
            </Link>
            <Link
              href={contributingUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-10 items-center gap-2 rounded-lg border bg-fd-background px-4 text-sm font-medium transition-colors hover:bg-fd-accent hover:text-fd-accent-foreground"
            >
              Contribution guidelines
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
