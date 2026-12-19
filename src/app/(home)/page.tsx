import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { Hero } from '@/components/home/hero';
import { DocumentationCard } from '@/components/home/documentation-card';
import { LearningPath, TaskList } from '@/components/home/learning-path';
import { principles, sections } from '@/components/home/sections';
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
    <div className="home-page flex flex-1 flex-col">
      <Hero totalGuides={totalGuides} />

      {/* Contents */}
      <section id="contents" className="border-b border-fd-border">
        <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-[260px_1fr] lg:gap-16">
          <div className="lg:sticky lg:top-24 lg:self-start">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-fd-muted-foreground">
              Contents
            </p>
            <h2 className="mt-4 font-serif text-4xl font-medium leading-tight tracking-[-0.01em]">
              The chapters
            </h2>
            <p className="mt-4 text-[15px] leading-7 text-fd-muted-foreground">
              Seven chapters, arranged like a short book. Read straight through, or open the chapter
              that matches the problem in front of you.
            </p>
            <p className="mt-4 font-serif text-[15px] italic leading-7 text-fd-muted-foreground">
              Each page ends with links to what comes next, so you can wander without getting lost.
            </p>
          </div>

          <ol className="border-t border-fd-border">
            {sections.map((section, index) => (
              <DocumentationCard
                key={section.id}
                section={section}
                index={index}
                count={countSectionPages(section.id)}
              />
            ))}
          </ol>
        </div>
      </section>

      {/* Start from a task */}
      <section className="border-b border-fd-border bg-fd-muted/30">
        <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 md:py-24">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-xl">
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-fd-muted-foreground">
                Shortcuts
              </p>
              <h2 className="mt-4 font-serif text-4xl font-medium leading-tight tracking-[-0.01em]">
                Start from a problem
              </h2>
              <p className="mt-3 text-[15px] leading-7 text-fd-muted-foreground">
                Not sure which chapter covers it? These are the pages people reach for most often.
              </p>
            </div>
            <p className="font-serif text-[15px] italic text-fd-muted-foreground">
              Short answers for whatever is in your way today.
            </p>
          </div>

          <TaskList />
        </div>
      </section>

      {/* Learning path */}
      <section className="border-b border-fd-border">
        <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-16 sm:px-6 md:grid-cols-[0.8fr_1.2fr] md:gap-16 md:py-24">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-fd-muted-foreground">
              Learning path
            </p>
            <h2 className="mt-4 font-serif text-4xl font-medium leading-tight tracking-[-0.01em]">
              A sensible order to learn it
            </h2>
            <p className="mt-4 text-[15px] leading-7 text-fd-muted-foreground">
              You do not have to read everything to get useful work done. These five stops give you
              enough context to write, test, and ship a small service.
            </p>
            <p className="mt-5 font-serif text-[15px] italic leading-7 text-fd-muted-foreground">
              No certificate at the end. Just fewer surprises.
            </p>
          </div>

          <LearningPath />
        </div>
      </section>

      {/* About and contribute */}
      <section>
        <div className="mx-auto grid w-full max-w-6xl gap-12 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-fd-muted-foreground">
              About this handbook
            </p>
            <h2 className="mt-4 font-serif text-3xl font-medium leading-tight tracking-[-0.01em] sm:text-4xl">
              How it is put together
            </h2>

            <dl className="mt-8 border-t border-fd-border">
              {principles.map((principle) => (
                <div key={principle.title} className="border-b border-fd-border py-5">
                  <dt className="font-medium">{principle.title}</dt>
                  <dd className="mt-1 text-sm leading-6 text-fd-muted-foreground">
                    {principle.description}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="lg:border-l lg:border-fd-border lg:pl-16">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-fd-muted-foreground">
              Contributing
            </p>
            <h2 className="mt-4 font-serif text-3xl font-medium leading-tight tracking-[-0.01em] sm:text-4xl">
              Found a confusing paragraph?
            </h2>
            <p className="mt-4 max-w-lg text-[15px] leading-7 text-fd-muted-foreground">
              Every page is plain MDX and lives in the repository. Corrections, missing topics, and
              clearer examples are all welcome — a small pull request goes a long way.
            </p>

            <div className="mt-8 flex flex-col items-start gap-4 text-sm">
              <Link
                href={githubRepoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-10 items-center gap-2 rounded-md bg-fd-primary px-4 font-medium text-fd-primary-foreground transition-colors hover:bg-fd-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fd-ring"
              >
                View source on GitHub
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </Link>
              <Link
                href={contributingUrl}
                target="_blank"
                rel="noreferrer"
                className="underline decoration-fd-border underline-offset-4 transition-colors hover:decoration-fd-primary"
              >
                Read the contributing guide
              </Link>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-fd-border">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-4 py-8 font-mono text-[11px] text-fd-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>GoLang Handbook — an open-source Go reference.</p>
          <div className="flex flex-wrap gap-5">
            <Link href="/docs" className="underline-offset-4 hover:underline">
              Documentation
            </Link>
            <Link href={githubRepoUrl} target="_blank" rel="noreferrer" className="underline-offset-4 hover:underline">
              GitHub
            </Link>
            <Link href={contributingUrl} target="_blank" rel="noreferrer" className="underline-offset-4 hover:underline">
              Contributing
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
