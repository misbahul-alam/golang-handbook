import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import type { SectionInfo } from './sections';

export function DocumentationCard({
  section,
  count,
}: {
  section: SectionInfo;
  count?: number;
}) {
  const Icon = section.icon;

  return (
    <Link
      href={section.href}
      className="group relative flex flex-col gap-3 rounded-xl border bg-fd-card p-5 transition-all hover:-translate-y-0.5 hover:border-fd-primary/40 hover:shadow-lg hover:shadow-fd-primary/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fd-ring"
    >
      <div className="flex items-start justify-between gap-3">
        <span className="inline-flex size-10 items-center justify-center rounded-lg bg-fd-primary/10 text-fd-primary">
          <Icon className="size-5" aria-hidden="true" />
        </span>
        <ArrowUpRight
          className="size-4 text-fd-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fd-primary"
          aria-hidden="true"
        />
      </div>

      <div>
        <h3 className="flex items-baseline gap-2 text-base font-semibold">
          {section.title}
          {count !== undefined && (
            <span className="text-xs font-normal text-fd-muted-foreground">
              {count} {count === 1 ? 'guide' : 'guides'}
            </span>
          )}
        </h3>
        <p className="mt-1.5 text-sm leading-relaxed text-fd-muted-foreground">
          {section.description}
        </p>
      </div>

      <ul className="mt-auto flex flex-wrap gap-1.5 pt-1">
        {section.highlights.map((item) => (
          <li
            key={item}
            className="rounded-full border bg-fd-muted/50 px-2 py-0.5 text-[11px] font-medium text-fd-muted-foreground"
          >
            {item}
          </li>
        ))}
      </ul>
    </Link>
  );
}
