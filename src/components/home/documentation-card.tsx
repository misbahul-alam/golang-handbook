import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import type { SectionInfo } from './sections';

export function DocumentationCard({
  section,
  count,
  index,
}: {
  section: SectionInfo;
  count?: number;
  index: number;
}) {
  return (
    <li className="border-b border-fd-border last:border-b-0">
      <Link
        href={section.href}
        className="group grid grid-cols-[2.5rem_1fr_auto] gap-x-4 py-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-fd-ring sm:grid-cols-[3.5rem_1fr_auto] sm:gap-x-6"
      >
        <span className="font-serif text-3xl leading-none text-fd-primary/60 transition-colors group-hover:text-fd-primary sm:text-4xl">
          {String(index + 1).padStart(2, '0')}
        </span>

        <div>
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <h3 className="font-serif text-2xl font-medium leading-tight tracking-[-0.01em] decoration-1 underline-offset-4 group-hover:underline sm:text-[1.65rem]">
              {section.title}
            </h3>
            {count !== undefined && (
              <span className="font-mono text-[11px] text-fd-muted-foreground">
                {count} {count === 1 ? 'page' : 'pages'}
              </span>
            )}
          </div>
          <p className="mt-1.5 max-w-2xl text-[15px] leading-7 text-fd-muted-foreground">
            {section.description}
          </p>
          <p className="mt-2 font-mono text-[11px] text-fd-muted-foreground/80">
            {section.highlights.join(' / ')}
          </p>
        </div>

        <ArrowUpRight
          className="mt-2 size-4 text-fd-muted-foreground/50 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fd-primary"
          aria-hidden="true"
        />
      </Link>
    </li>
  );
}
